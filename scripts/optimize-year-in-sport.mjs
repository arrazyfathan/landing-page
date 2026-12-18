#!/usr/bin/env node
/**
 * Zero-dependency RGBA PNG alpha-trimmer & WebP optimizer for Strava Year in Sport 2026 assets.
 * Uses built-in node:zlib to compute exact pixel alpha bounds, macOS `sips` to crop/resize,
 * and `cwebp` to encode crisp alpha-preserved WebP sticker & card assets.
 *
 * Usage:
 *   node scripts/optimize-year-in-sport.mjs
 *   node scripts/optimize-year-in-sport.mjs --src "/path/to/year-in-sport"
 */

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const OUT_DIR = join(ROOT, 'assets', 'year-in-sport');

const DEFAULT_SRC = '/Users/macintosh/Personal/New Branding/year-in-sport';
const srcArg = process.argv.find((a) => a.startsWith('--src='));
const SRC_DIR = srcArg ? srcArg.slice('--src='.length) : DEFAULT_SRC;

const ASSETS = [
  { id: '01-overview',        stickerSrc: '1797503798074.png', cardSrc: '1797503798074.png' },
  { id: '02-top-7',           stickerSrc: '1797503767425.png', cardSrc: '1797503767425.png' },
  { id: '03-top-sports',      stickerSrc: '1797503784901.png', cardSrc: '1797503790883.png' },
  { id: '04-days-active',     stickerSrc: '1797503764089.png', cardSrc: '1797503764089.png' },
  { id: '05-hours-active',    stickerSrc: '1797503757290.png', cardSrc: '1797503757290.png' },
  { id: '06-longest-ride',    stickerSrc: '1797503742750.png', cardSrc: '1797503742750.png' },
  { id: '07-10-mile-pr',      stickerSrc: '1797503736738.png', cardSrc: '1797503736738.png' },
  { id: '08-biggest-climb',   stickerSrc: '1797503734800.png', cardSrc: '1797503734800.png' },
  { id: '09-most-elevation',  stickerSrc: '1797503732901.png', cardSrc: '1797503732901.png' },
  { id: '10-segment-crowns',  stickerSrc: '1797503730543.png', cardSrc: '1797503730543.png' },
  { id: '11-the-archivist',   stickerSrc: '1797503725668.png', cardSrc: '1797503725668.png' },
  { id: '12-lifetime-totals', stickerSrc: '1797503723281.png', cardSrc: '1797503723281.png' },
];

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

/**
 * Compute exact non-transparent bounding box of an 8-bit RGBA PNG.
 */
function getPngAlphaBounds(filePath, alphaThreshold = 8) {
  const buf = readFileSync(filePath);
  // Check PNG signature
  if (buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(4) !== 0x0d0a1a0a) {
    throw new Error(`Not a valid PNG: ${filePath}`);
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatChunks = [];

  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;

    if (type === 'IHDR') {
      width = buf.readUInt32BE(dataStart);
      height = buf.readUInt32BE(dataStart + 4);
      bitDepth = buf[dataStart + 8];
      colorType = buf[dataStart + 9];
    } else if (type === 'IDAT') {
      idatChunks.push(buf.subarray(dataStart, dataEnd));
    } else if (type === 'IEND') {
      break;
    }

    offset = dataEnd + 4; // skip CRC
  }

  if (bitDepth !== 8 || colorType !== 6) {
    throw new Error(`Expected 8-bit RGBA PNG (got depth=${bitDepth}, colorType=${colorType}) for ${filePath}`);
  }

  const raw = inflateSync(Buffer.concat(idatChunks));
  const bpp = 4;
  const stride = width * bpp;

  let prevRow = new Uint8Array(stride);
  let currRow = new Uint8Array(stride);

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  let pos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[pos++];
    for (let i = 0; i < stride; i++) {
      const x = raw[pos++];
      const a = i >= bpp ? currRow[i - bpp] : 0;
      const b = prevRow[i];
      const c = i >= bpp ? prevRow[i - bpp] : 0;

      let val = x;
      if (filter === 1) val = (x + a) & 0xff;
      else if (filter === 2) val = (x + b) & 0xff;
      else if (filter === 3) val = (x + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) val = (x + paethPredictor(a, b, c)) & 0xff;
      currRow[i] = val;
    }

    for (let px = 0; px < width; px++) {
      const alpha = currRow[px * 4 + 3];
      if (alpha > alphaThreshold) {
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }

    const tmp = prevRow;
    prevRow = currRow;
    currRow = tmp;
  }

  if (maxX < minX || maxY < minY) {
    return { x: 0, y: 0, w: width, h: height, origW: width, origH: height };
  }

  const pad = 16;
  const x = Math.max(0, minX - pad);
  const y = Math.max(0, minY - pad);
  const x2 = Math.min(width - 1, maxX + pad);
  const y2 = Math.min(height - 1, maxY + pad);

  return { x, y, w: x2 - x + 1, h: y2 - y + 1, origW: width, origH: height };
}

function getSipsDimensions(filePath) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', filePath], {
    encoding: 'utf8',
  });
  const w = Number((out.match(/pixelWidth:\s*(\d+)/) || [])[1] || 0);
  const h = Number((out.match(/pixelHeight:\s*(\d+)/) || [])[1] || 0);
  return { w, h };
}

function processVariant(srcFile, tmpDir, outPath, maxDim, quality) {
  const bounds = getPngAlphaBounds(srcFile);
  const croppedPng = join(tmpDir, `crop-${Math.random().toString(36).slice(2)}.png`);
  const resizedPng = join(tmpDir, `resize-${Math.random().toString(36).slice(2)}.png`);

  execFileSync('sips', [
    '--cropOffset', String(bounds.y), String(bounds.x),
    '--cropToHeightWidth', String(bounds.h), String(bounds.w),
    srcFile,
    '--out', croppedPng,
  ], { stdio: 'ignore' });

  const longest = Math.max(bounds.w, bounds.h);
  const targetPng = longest > maxDim ? resizedPng : croppedPng;
  if (longest > maxDim) {
    execFileSync('sips', ['-Z', String(maxDim), croppedPng, '--out', resizedPng], {
      stdio: 'ignore',
    });
  }

  const dims = getSipsDimensions(targetPng);

  execFileSync('cwebp', [
    '-quiet',
    '-q', String(quality),
    '-alpha_q', '100',
    '-m', '6',
    targetPng,
    '-o', outPath,
  ]);

  return dims;
}

function main() {
  if (!existsSync(SRC_DIR)) {
    console.error(`Source folder not found: ${SRC_DIR}`);
    process.exit(1);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const tmpDir = mkdtempSync(join(tmpdir(), 'yis-opt-'));

  const manifest = {};
  try {
    for (const item of ASSETS) {
      const stickerSrcPath = join(SRC_DIR, item.stickerSrc);
      const cardSrcPath = join(SRC_DIR, item.cardSrc);

      const stickerOut = join(OUT_DIR, `${item.id}-sticker.webp`);
      const cardOut = join(OUT_DIR, `${item.id}-card.webp`);

      const stickerDims = processVariant(stickerSrcPath, tmpDir, stickerOut, 440, 90);
      const cardDims = processVariant(cardSrcPath, tmpDir, cardOut, 960, 92);

      manifest[item.id] = {
        sticker: `/assets/year-in-sport/${item.id}-sticker.webp`,
        stickerW: stickerDims.w,
        stickerH: stickerDims.h,
        card: `/assets/year-in-sport/${item.id}-card.webp`,
        cardW: cardDims.w,
        cardH: cardDims.h,
      };

      console.log(
        `✓ ${item.id}: sticker ${stickerDims.w}x${stickerDims.h}, card ${cardDims.w}x${cardDims.h}`
      );
    }

    writeFileSync(join(OUT_DIR, '_dims.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(`\nDone! Generated ${ASSETS.length * 2} WebP assets in ${OUT_DIR}`);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
