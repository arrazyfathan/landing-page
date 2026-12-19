import {
  isSoundEnabled,
  setSoundEnabled,
  playClick,
  playHover,
  playPop,
  playSuccess,
  sfxCrackle,
  sfxCrinkle,
  sfxZip,
  sfxPop,
  sfxSlap,
  sfxTick,
  sfxRip,
  sfxRattle,
  sfxPatter,
  sfxLift,
  sfxShine,
} from './sound.js?v=8';
import { initAnalytics, trackEvent } from './analytics.js?v=1';
import { STICKER_ART as YIS_STICKER_ART, MINI_ART as YIS_MINI_ART } from './year-in-sport-art.js?v=5';
import {
  APPS_STICKER_ART,
  APPS_MINI_ART,
  APPS_MINI_LAYOUT,
  APPS_PACK_LOGO_SVG,
} from './apps-pack-art.js?v=6';

const root = document.documentElement;
const stage = document.getElementById('stage');
const matSvg = document.getElementById('mat');
const rig = document.getElementById('rig');
const pkShadow = rig.querySelector('.pk-shadow');
const shTop = pkShadow.querySelector('.sh-top');
const pkBack = rig.querySelector('.pk-back');
const pkFront = document.getElementById('pk-front');
const pkTop = document.getElementById('pk-top');
const topFront = pkTop.querySelector('.top-front');
const topBackWrap = pkTop.querySelector('.top-backwrap');
const topBack = pkTop.querySelector('.top-back');
const topFrontCurl = topFront.querySelector('.card > .curl');
const topBackCurl = topBackWrap.querySelector('.card > .curl');
const bagShake = document.getElementById('bag-shake');
const hitBtn = document.getElementById('hit');
const repackBtn = document.getElementById('repack');
const repackTopBtn = document.getElementById('repack-top');

const matControl = document.getElementById('mat-control');
const matBtn = document.getElementById('mat-btn');
const matPopover = document.getElementById('mat-popover');
const matPopName = document.getElementById('mat-pop-name');
const matSwatches = Array.from(document.querySelectorAll('.mat-sw'));
const themeMeta = document.querySelector('meta[name="theme-color"]');

const soundBtn = document.getElementById('sound');
const soundTxt = document.getElementById('sound-txt');
const seenCountEl = document.getElementById('seen-count');
const tidyBtn = document.getElementById('tidy-btn');
const scrimEl = document.getElementById('scrim');

const homeLinkEl = document.getElementById('home');
const homeLabelEl = document.getElementById('home-label');
const backPackBtn = document.getElementById('back-pack');
const bpKickerEl = document.getElementById('bp-kicker');
const bpPillEl = document.getElementById('bp-pill');
const bpLogoSlotEl = document.getElementById('bp-logo-slot');
const bpBurstSvgEl = document.getElementById('bp-burst-svg');
const bpBurstCountEl = document.getElementById('bp-burst-count');
const bpBandCopyEl = document.getElementById('bp-band-copy');
const bpStickersEl = document.getElementById('bp-stickers');
const packKickerEl = document.getElementById('pack-kicker');
const packPillEl = document.getElementById('pack-pill');
const packLogoSlotEl = document.getElementById('pack-logo-slot');
const packBurstCountEl = document.getElementById('pack-burst-count');
const packBandCopyEl = document.getElementById('pack-band-copy');
const packRearNoteEl = document.getElementById('pack-rear-note');
const tagFootByEl = document.getElementById('tag-foot-by');

const infoEl = document.getElementById('info');
const tagWrapEl = document.getElementById('tagwrap');
const tagPlaceEl = document.getElementById('tag-place');
const tagBigEl = document.getElementById('tag-big');
const tagChipEl = document.getElementById('tag-chip');
const tagRarityEl = document.getElementById('tag-rarity');
const tagNoEl = document.getElementById('tag-no');
const infoTitleEl = document.getElementById('info-title');
const tagLineEl = document.getElementById('tag-line');
const tagStoryEl = document.getElementById('tag-story');
const tagStatsEl = document.getElementById('tag-stats');
const tagChartWrap = document.getElementById('tag-chart-wrap');
const tagChartTitle = document.getElementById('tag-chart-title');
const tagChartReadout = document.getElementById('tag-chart-readout');
const tagChartBody = document.getElementById('tag-chart-body');
const tagGoEl = document.getElementById('tag-go');
const tagLinkEl = document.getElementById('tag-link');
const tagLinkTxtEl = document.getElementById('tag-link-txt');
const prevCardBtn = document.getElementById('prev-card');
const nextCardBtn = document.getElementById('next-card');
const downBtn = document.getElementById('down');
const toastEl = document.getElementById('toast');

const MAT_PALETTES = {
  green:    { label: 'Classic Green',  hex: '#095848' },
  black:    { label: 'Obsidian Black', hex: '#121315' },
  gray:     { label: 'Graphite Gray',  hex: '#5A5A5A' },
  maroon:   { label: 'Crimson Maroon', hex: '#4A0404' },
  blue:     { label: 'Cobalt Blue',    hex: '#002F9E' },
  orange:   { label: 'Signal Orange',  hex: '#FF3F0A' },
  pink:     { label: 'Rose Pink',      hex: '#AD4679' },
  sand:     { label: 'Kraft Sand',     hex: '#D8CCB6' },
  espresso: { label: 'Espresso',       hex: '#362117' },
};

const ASPECT = 1.46;
const PACK_ROT = -5;
const OPEN_AT = 0.90;
const PEEL_AT = 0.85;

const YIS_MINI_LAYOUT = [
  { key: 'coffee',     wide: [26, 38, -11],  narrow: [35, 30, -11] },
  { key: 'streakWord', wide: [49, 39, -5],   narrow: [65, 29, -5] },
  { key: 'sparkle',    wide: [72, 41, 9],    narrow: [34, 49, 9] },
  { key: 'soloTag',    wide: [26, 66, 6],    narrow: [66, 49, 6] },
  { key: 'kudos',      wide: [51, 66, -10],  narrow: [35, 69, -10] },
  { key: 'climb',      wide: [74, 65, 8],    narrow: [66, 69, 8] },
  { key: 'coffeeSeal', wide: [50, 15, -5],   narrow: [50, 14, -5] },
  { key: 'strava',     wide: [73, 12, 11],   narrow: [76, 13, 11] },
  { key: 'yisLogo',    wide: [28, 12, -4],   narrow: [28, 13, -4] },
];

const PACK_REGISTRY = {
  apps: {
    id: 'apps',
    pageTitle: 'Apps & Products Pack — Ar Razy Fathan Rabbani',
    srTitle: 'Apps and Products by Ar Razy',
    dataUrl: '/assets/packs/apps.json?v=3',
    posKey: 'arrazy-pack-apps-pos-v2',
    seenKey: 'arrazy-pack-apps-seen-v2',
    kicker: 'AR RAZY · MOBILE',
    pill: 'VOL. 01',
    pieceCount: '11',
    band: 'Android · iOS · Flutter · KMP',
    rearNote: 'Built to ship.',
    footBy: 'APPS & PRODUCTS · AR RAZY',
    matWatermark: 'CUTTING MAT  ·  A3  ·  45 × 30 CM  ·  APPS & PRODUCTS',
    logoSvg: APPS_PACK_LOGO_SVG,
    art: APPS_STICKER_ART,
    miniArt: APPS_MINI_ART,
    miniLayout: APPS_MINI_LAYOUT,
    toastComplete: 'All 11 Apps & Products stickers inspected!',
    defaultBackHref: '/',
    defaultBackLabel: 'home',
  },
  cycling: {
    id: 'cycling',
    pageTitle: 'Year in Sport 2026 — Ar Razy Fathan Rabbani',
    srTitle: 'Year in Sport 2026 by Ar Razy',
    dataUrl: '/assets/year-in-sport/data.json?v=3',
    posKey: 'arrazy-yis-pos-v3',
    seenKey: 'arrazy-yis-seen-v3',
    kicker: 'STRAVA · AR RAZY',
    pill: 'NO. 26',
    pieceCount: '12',
    band: '3,554 km · Solo Raya 2026',
    rearNote: 'Thanks for riding.',
    footBy: 'YEAR IN SPORT · 2026',
    matWatermark: 'CUTTING MAT  ·  A3  ·  45 × 30 CM  ·  YEAR IN SPORT 2026',
    logoSvg: YIS_MINI_ART.yisLogo ? YIS_MINI_ART.yisLogo.front : '',
    art: YIS_STICKER_ART,
    miniArt: YIS_MINI_ART,
    miniLayout: YIS_MINI_LAYOUT,
    toastComplete: 'All 12 Year in Sport 2026 stickers inspected!',
    defaultBackHref: '/cycling/',
    defaultBackLabel: 'cycling',
  },
};

let activePackId = stage.dataset.defaultPack === 'apps' ? 'apps' : 'cycling';
const packDataCache = {};

function getPack() {
  return PACK_REGISTRY[activePackId] || PACK_REGISTRY.cycling;
}

// Normalized [u, v, sizeFrac, rot] packed positions safely inside the sealed cellophane pouch
const PACKED_SLOTS = [
  [0.29, 0.51, 0.32, -11],
  [0.68, 0.51, 0.33, 8],
  [0.50, 0.54, 0.32, -4],
  [0.28, 0.65, 0.32, 7],
  [0.71, 0.64, 0.32, -8],
  [0.49, 0.67, 0.33, 4],
  [0.31, 0.79, 0.32, -6],
  [0.68, 0.78, 0.32, 10],
  [0.49, 0.83, 0.31, -3],
  [0.35, 0.58, 0.30, 5],
  [0.64, 0.57, 0.30, -7],
  [0.50, 0.73, 0.34, 3],
];

let items = [];
let pieces = [];          // all 19 pieces (12 main + 7 mini/word) inside #rig
let stickerEls = [];      // only the 12 main interactive stickers
let customPos = {};
let seenIds = new Set();

let state = 'packed';     // 'packed' | 'tearing' | 'opened'
let isTidy = false;
let focusedEl = null;
let focusedIdx = -1;
let topZ = 30;
let trackedDrag = false;
let toastTimer = null;

// Live pack geometry (computed in layout())
let W = window.innerWidth;
let H = window.innerHeight;
let narrow = false;
let pw = 360;
let ph = 526;
let px = W / 2;
let py = H * 0.48;
let hh = 166;
let ty0 = 178;

const lidObj = {
  front: topFront,
  wrap: topBackWrap,
  back: topBack,
  curlF: topFrontCurl,
  curlB: topBackCurl,
};

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function rnd(a, b) {
  return a + Math.random() * (b - a);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function mix(k, dt) {
  return 1 - Math.pow(1 - k, dt / 16.67);
}

function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function easeIn(t) {
  return t * t;
}

function buzz(ms) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch (_) {}
}

function tween(from, to, dur, onStep, onDone, ease = easeOut) {
  if (prefersReducedMotion() || dur <= 0) {
    onStep(to);
    if (onDone) onDone();
    return () => {};
  }
  const t0 = performance.now();
  let stopped = false;
  function frame(now) {
    if (stopped) return;
    const k = clamp((now - t0) / dur, 0, 1);
    onStep(from + (to - from) * ease(k), k);
    if (k < 1) requestAnimationFrame(frame);
    else if (onDone) onDone();
  }
  requestAnimationFrame(frame);
  return () => { stopped = true; };
}

function showToast(msg) {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = msg;
  toastEl.hidden = false;
  requestAnimationFrame(() => toastEl.classList.add('is-open'));
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-open');
    setTimeout(() => { toastEl.hidden = true; }, 220);
  }, 2400);
}

/* ==========================================================================
   1. Dynamic Crisp SVG Cutting Mat & 32-Point Starburst
   ========================================================================== */
const BACK_PACK_SLOTS = [
  [26, 22, 33, -10],
  [54, 24, 33, 5],
  [76, 25, 34, 11],
  [28, 46, 33, 8],
  [52, 48, 34, -5],
  [75, 48, 34, -9],
  [30, 70, 33, -6],
  [54, 72, 33, 6],
  [74, 71, 34, 9],
  [42, 36, 31, -3],
  [65, 38, 32, 7],
  [62, 60, 32, -8],
];

const BACK_PACK_MINI_SLOTS = [
  [78, 16, 20, 12],
  [78, 60, 22, -10],
  [52, 82, 24, 4],
];

function renderBackPackStickers(other) {
  if (!bpStickersEl || !other) return;
  const artEntries = Object.values(other.art || {});
  const htmlParts = [];

  artEntries.slice(0, BACK_PACK_SLOTS.length).forEach((entry, i) => {
    if (!entry || !entry.front) return;
    const [u, v, wPct, rot] = BACK_PACK_SLOTS[i];
    htmlParts.push(
      `<span class="bp-stk" style="left:${u}%;top:${v}%;width:${wPct}%;--r:${rot}deg;">${entry.front}</span>`
    );
  });

  const miniKeys = other.id === 'apps'
    ? ['kotlin', 'flutter', 'shippedSeal']
    : ['strava', 'kudos', 'coffeeSeal'];
  miniKeys.forEach((key, i) => {
    const mini = other.miniArt && other.miniArt[key];
    if (!mini || !mini.front) return;
    const [u, v, wPct, rot] = BACK_PACK_MINI_SLOTS[i];
    htmlParts.push(
      `<span class="bp-stk" style="left:${u}%;top:${v}%;width:${wPct}%;--r:${rot}deg;">${mini.front}</span>`
    );
  });

  bpStickersEl.innerHTML = htmlParts.join('');
}

function getOtherPackId() {
  return activePackId === 'apps' ? 'cycling' : 'apps';
}

function applyPackChrome() {
  const pack = getPack();
  const other = PACK_REGISTRY[getOtherPackId()];

  stage.dataset.packTheme = pack.id;
  document.title = pack.pageTitle;
  if (packLogoSlotEl && pack.srTitle) packLogoSlotEl.setAttribute('aria-label', pack.srTitle);
  if (packKickerEl) packKickerEl.textContent = pack.kicker;
  if (packPillEl) packPillEl.textContent = pack.pill;
  if (packLogoSlotEl && pack.logoSvg) packLogoSlotEl.innerHTML = pack.logoSvg;
  if (packBurstCountEl && pack.pieceCount) packBurstCountEl.textContent = pack.pieceCount;
  if (packBandCopyEl) packBandCopyEl.textContent = pack.band;
  if (packRearNoteEl) packRearNoteEl.textContent = pack.rearNote;
  if (tagFootByEl) tagFootByEl.textContent = pack.footBy;

  // Sync the physical stacked second pack (#back-pack) to always display the OTHER pack!
  if (backPackBtn && other) {
    backPackBtn.dataset.packTheme = other.id;
    backPackBtn.setAttribute('aria-label', `Switch to ${other.id === 'apps' ? 'Apps & Products' : 'Year in Sport 2026'} sticker pack`);
    backPackBtn.title = `Switch to ${other.id === 'apps' ? 'Apps & Products' : 'Year in Sport 2026'}`;
    if (bpKickerEl) bpKickerEl.textContent = other.kicker;
    if (bpPillEl) bpPillEl.textContent = other.pill;
    if (bpLogoSlotEl && other.logoSvg) bpLogoSlotEl.innerHTML = other.logoSvg;
    if (bpBurstCountEl && other.pieceCount) bpBurstCountEl.textContent = other.pieceCount;
    if (bpBandCopyEl) bpBandCopyEl.textContent = other.band;
    renderBackPackStickers(other);
  }

  const params = new URLSearchParams(window.location.search);
  const from = params.get('from');
  if (homeLinkEl && homeLabelEl) {
    if (from === 'home') {
      homeLinkEl.href = '/';
      homeLabelEl.textContent = 'home';
      homeLinkEl.setAttribute('aria-label', 'Back to Home page');
    } else if (from === 'cycling') {
      homeLinkEl.href = '/cycling/';
      homeLabelEl.textContent = 'cycling';
      homeLinkEl.setAttribute('aria-label', 'Back to Cycling page');
    } else {
      homeLinkEl.href = pack.defaultBackHref;
      homeLabelEl.textContent = pack.defaultBackLabel;
      homeLinkEl.setAttribute('aria-label', `Back to ${pack.defaultBackLabel} page`);
    }
  }
}

function drawStarburst() {
  applyPackChrome();
  const pts = [];
  const spikes = 32;
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i * Math.PI) / spikes;
    const r = i % 2 === 0 ? 48 : 40;
    pts.push(`${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`);
  }
  const markup = `<polygon points="${pts.join(' ')}" fill="#ff4b2b" stroke="#17150f" stroke-width="2.4" stroke-linejoin="round"/>`;
  const svg = pkTop.querySelector('.burst-svg');
  if (svg) svg.innerHTML = markup;
  if (bpBurstSvgEl) bpBurstSvgEl.innerHTML = markup;
}

function drawMat() {
  if (!matSvg) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isNarrow = w <= 700;
  const U = isNarrow ? 22 : 28;
  const M = isNarrow ? 14 : 32;
  const Mb = isNarrow ? 42 : 36;

  const cols = Math.max(8, Math.floor((w - M * 2) / U));
  const rows = Math.max(8, Math.floor((h - M - Mb) / U));
  const gw = cols * U;
  const gh = rows * U;
  const x0 = Math.round((w - gw) / 2);
  const y0 = Math.round((h - Mb - M - gh) / 2) + M;
  const x1 = x0 + gw;
  const y1 = y0 + gh;

  const minor = [];
  const major = [];
  const ticks = [];
  const nums = [];

  for (let i = 0; i <= cols; i++) {
    const x = x0 + i * U + 0.5;
    if (i > 0 && i < cols) (i % 5 === 0 ? major : minor).push(`M${x} ${y0}V${y1}`);
    const tk = i % 5 === 0 ? 8 : 4;
    ticks.push(`M${x} ${y0 - tk}V${y0} M${x} ${y1}V${y1 + tk}`);
    if (i < cols) {
      const hx = x0 + (i + 0.5) * U + 0.5;
      ticks.push(`M${hx} ${y0 - 3}V${y0} M${hx} ${y1}V${y1 + 3}`);
    }
    if (!isNarrow || i % 2 === 0) {
      nums.push(`<text x="${x}" y="${y0 - 11}" text-anchor="middle">${i}</text>`);
    }
  }

  for (let j = 0; j <= rows; j++) {
    const y = y0 + j * U + 0.5;
    if (j > 0 && j < rows) (j % 5 === 0 ? major : minor).push(`M${x0} ${y}H${x1}`);
    const tk = j % 5 === 0 ? 8 : 4;
    ticks.push(`M${x0 - tk} ${y}H${x0} M${x1} ${y}H${x1 + tk}`);
    if (j < rows) {
      const hy = y0 + (j + 0.5) * U + 0.5;
      ticks.push(`M${x0 - 3} ${hy}H${x0} M${x1} ${hy}H${x1 + 3}`);
    }
    if (j > 0 && (!isNarrow || j % 2 === 0)) {
      nums.push(`<text x="${x0 - 11}" y="${y + 3}" text-anchor="end">${j}</text>`);
    }
  }

  const diagLen = Math.hypot(gw, gh);
  const rays = [30, 45, 60].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    const rx = x0 + Math.cos(rad) * diagLen;
    const ry = y1 - Math.sin(rad) * diagLen;
    const lx = x0 + Math.cos(rad) * (U * 9.2);
    const ly = y1 - Math.sin(rad) * (U * 9.2) - 4;
    return `
      <line x1="${x0}" y1="${y1}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="currentColor" stroke-opacity="0.28" stroke-width="1"/>
      <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" transform="rotate(${-deg} ${lx.toFixed(1)} ${ly.toFixed(1)})" fill="currentColor" fill-opacity="0.58" font-size="8.5" font-weight="700">${deg}°</text>
    `;
  }).join('');

  let seed = 202607;
  const nextRnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const scuffs = [];
  for (let k = 0; k < 12; k++) {
    const sx = x0 + nextRnd() * gw;
    const sy = y0 + nextRnd() * gh;
    const ang = nextRnd() * Math.PI;
    const len = 55 + nextRnd() * 195;
    const op = (0.05 + nextRnd() * 0.07).toFixed(3);
    scuffs.push(
      `<line x1="${sx.toFixed(1)}" y1="${sy.toFixed(1)}" x2="${(sx + Math.cos(ang) * len).toFixed(1)}" y2="${(sy + Math.sin(ang) * len).toFixed(1)}" stroke="#fff" stroke-width="0.85" stroke-linecap="round" stroke-opacity="${op}"/>`
    );
  }

  matSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  matSvg.innerHTML = `
    <defs>
      <clipPath id="mat-in"><rect x="${x0}" y="${y0}" width="${gw}" height="${gh}" rx="2"/></clipPath>
    </defs>
    <path d="${minor.join(' ')}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1" shape-rendering="crispEdges"/>
    <path d="${major.join(' ')}" stroke="currentColor" stroke-opacity="0.36" stroke-width="1" shape-rendering="crispEdges"/>
    <g clip-path="url(#mat-in)">
      ${rays}
      ${scuffs.join('')}
    </g>
    <rect x="${x0 + 0.5}" y="${y0 + 0.5}" width="${gw - 1}" height="${gh - 1}" rx="2" fill="none" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.5"/>
    <path d="${ticks.join(' ')}" stroke="currentColor" stroke-opacity="0.6" stroke-width="1" shape-rendering="crispEdges"/>
    <g fill="currentColor" fill-opacity="0.72" font-family="var(--mono)" font-size="8.5" font-weight="700">
      ${nums.join('')}
    </g>
    ${isNarrow ? '' : `<text x="${w / 2}" y="${h - 16}" text-anchor="middle" fill="currentColor" fill-opacity="0.50" font-family="var(--mono)" font-size="9.5" font-weight="700" letter-spacing="2.4">${getPack().matWatermark}</text>`}
  `;
}

/* ==========================================================================
   2. Exact 2D Mathematical Half-Plane Folding Engine (halfPlane + fold + turned)
   ========================================================================== */
function halfPlane(m, n, side, lo, hi) {
  const poly = [
    { x: lo, y: lo },
    { x: hi, y: lo },
    { x: hi, y: hi },
    { x: lo, y: hi },
  ];
  const out = [];
  const evalPt = (p) => ((p.x - m.x) * n.x + (p.y - m.y) * n.y) * side;

  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = evalPt(a);
    const db = evalPt(b);
    if (da >= 0) out.push(a);
    if ((da >= 0) !== (db >= 0)) {
      const t = da / (da - db);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  if (!out.length) return 'polygon(0px 0px)';
  return `polygon(${out.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(', ')})`;
}

/** Matrix scaling along normal n by (1 - k) around fold line (m, n): k=2 is exact 2D reflection, k=0 is flat */
function turned(m, n, k = 2) {
  const nx = n.x;
  const ny = n.y;
  const d = m.x * nx + m.y * ny;
  const a = 1 - k * nx * nx;
  const b = -k * nx * ny;
  const c = -k * nx * ny;
  const dd = 1 - k * ny * ny;
  const tx = k * d * nx;
  const ty = k * d * ny;
  return `matrix(${a.toFixed(5)}, ${b.toFixed(5)}, ${c.toFixed(5)}, ${dd.toFixed(5)}, ${tx.toFixed(2)}, ${ty.toFixed(2)})`;
}

function fold(P, m, n, lo, hi) {
  const frontClip = halfPlane(m, n, +1, lo, hi);
  const backClip = halfPlane(m, n, -1, lo, hi);

  P.front.style.clipPath = frontClip;
  P.back.style.clipPath = backClip;

  P.wrap.style.display = 'block';
  P.wrap.style.transform = turned(m, n, 2);

  const ang = Math.atan2(n.y, n.x);
  if (P.curlB) {
    P.curlB.style.display = 'block';
    P.curlB.style.transform = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px) rotate(${ang.toFixed(4)}rad)`;
  }
  if (P.curlF) {
    P.curlF.style.display = 'block';
    P.curlF.style.transform = `translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px) rotate(${(ang + Math.PI).toFixed(4)}rad)`;
  }
  return frontClip;
}

function clearFold(P) {
  P.front.style.clipPath = '';
  P.back.style.clipPath = '';
  P.wrap.style.display = 'none';
  P.wrap.style.transform = '';
  if (P.curlB) P.curlB.style.display = 'none';
  if (P.curlF) P.curlF.style.display = 'none';
}

function reachOf(el, n) {
  const s = el._s || 130;
  if (el._isFree) return s * 0.56;
  if (el._isMini) {
    if (el._miniKey === 'soloTag' || el._miniKey === 'stackTag') {
      return s * (Math.abs(n.x) * 0.48 + Math.abs(n.y) * 0.30);
    }
    if (el._miniKey === 'yisLogo' || el._miniKey === 'appsLogo') {
      return s * (Math.abs(n.x) * 0.49 + Math.abs(n.y) * 0.35);
    }
    return s * 0.50;
  }
  // Exact rounded-square sticker radius from pack.js
  return s * (0.22 * (Math.abs(n.x) + Math.abs(n.y)) + 0.28);
}

/* Silent Dynamic Hover Corner Peel (exact peek() rAF loop from pack.js) */
function attachCornerPeel(el) {
  const P = {
    front: el.querySelector('.tiltbox'),
    wrap: el.querySelector('.backwrap'),
    back: el.querySelector('.back'),
    curlB: el.querySelector('.curl'),
  };
  el._peel = P;

  let active = false;
  let rafId = 0;
  let lastT = 0;
  let adv = 0;
  let target = 0;
  let nx = -0.707;
  let ny = -0.707;
  let tnx = -0.707;
  let tny = -0.707;

  function step(now) {
    rafId = 0;
    const dt = lastT ? Math.min(48, now - lastT) : 16.67;
    lastT = now;

    if (
      state !== 'opened' ||
      el._busy ||
      el.classList.contains('is-focus') ||
      el.classList.contains('lifted') ||
      el.classList.contains('peel') ||
      prefersReducedMotion()
    ) {
      adv = 0;
      target = 0;
      if (!el._busy) clearFold(P);
      return;
    }

    const ka = mix(0.22, dt);
    const kn = mix(0.25, dt);
    adv += (target - adv) * ka;
    nx += (tnx - nx) * kn;
    ny += (tny - ny) * kn;
    const len = Math.hypot(nx, ny) || 1;
    nx /= len;
    ny /= len;

    if (!active && adv < 0.35) {
      adv = 0;
      clearFold(P);
      return;
    }

    const s = el._s || 130;
    const n = { x: nx, y: ny };
    const reach = reachOf(el, n);
    const m = {
      x: s / 2 + n.x * (adv - reach),
      y: s / 2 + n.y * (adv - reach),
    };
    fold(P, m, n, -s * 2, s * 3);
    rafId = requestAnimationFrame(step);
  }

  function ensureLoop() {
    if (!rafId) {
      lastT = 0;
      rafId = requestAnimationFrame(step);
    }
  }

  el.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (
      state !== 'opened' ||
      el._busy ||
      el.classList.contains('is-focus') ||
      el.classList.contains('lifted') ||
      el.classList.contains('peel') ||
      prefersReducedMotion()
    ) return;

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const vx = cx - e.clientX;
    const vy = cy - e.clientY;
    const dist = Math.hypot(vx, vy);
    if (dist < 4) return;

    const rad = (-(el._t || 0) * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    const lx = (vx * c - vy * s) / dist;
    const ly = (vx * s + vy * c) / dist;

    tnx = lx;
    tny = ly;
    if (!active) {
      nx = lx;
      ny = ly;
      active = true;
    }
    const sz = el._s || 130;
    target = sz * (el._peekFrac || (el._round ? 0.14 : 0.10));
    ensureLoop();

    // Drive live holographic foil angle & glare when hovering rare/holo/gold stickers on the mat
    const rarity = el.dataset && el.dataset.rarity;
    if (rarity && rarity !== 'standard') {
      const mx = clamp(((e.clientX - rect.left) / (rect.width || 1)) * 100, 0, 100);
      const my = clamp(((e.clientY - rect.top) / (rect.height || 1)) * 100, 0, 100);
      el.style.setProperty('--mx', `${mx.toFixed(1)}%`);
      el.style.setProperty('--my', `${my.toFixed(1)}%`);
      el.style.setProperty('--ho', '1');
    }
  });

  el.addEventListener('pointerleave', () => {
    active = false;
    target = 0;
    ensureLoop();
    if (el.dataset && el.dataset.rarity && el.dataset.rarity !== 'standard' && !el.classList.contains('is-focus')) {
      el.style.setProperty('--ho', '0');
    }
  });

  el._resetPeel = () => {
    active = false;
    adv = 0;
    target = 0;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    clearFold(P);
  };
}

/* ==========================================================================
   3. Layout, Jagged 23-Point Tear Seam & Sticker Placement
   ========================================================================== */
function computeTearClip(ripX = -1) {
  const sealY = hh - 5;
  const n = 22;
  const jagPts = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * pw;
    const jag = i === 0 || i === n ? 0 : (i % 2 === 1 ? -1 : 1) * pw * 0.0105;
    jagPts.push({ x, y: ty0 + jag });
  }

  // Sealed resting state: cellophane tucks smoothly underneath the stapled cardboard header (ZERO gap!)
  if (ripX < 0) {
    const above = `polygon(-30% -20%, 130% -20%, 130% ${(hh + 1).toFixed(1)}px, -30% ${(hh + 1).toFixed(1)}px)`;
    const below = `polygon(-10% ${sealY.toFixed(1)}px, 110% ${sealY.toFixed(1)}px, 110% 110%, -10% 110%)`;
    rig.style.setProperty('--above', above);
    rig.style.setProperty('--below', below);
    return;
  }

  // Upper torn cardboard + stapled cellophane stub (--above)
  const abovePts = jagPts.slice().reverse().map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(', ');
  const above = `polygon(-30% -20%, 130% -20%, 130% ${ty0.toFixed(1)}px, ${abovePts}, -30% ${ty0.toFixed(1)}px)`;

  // Lower cellophane pouch (--below): progressive tooth-by-tooth rip up to ripX, sealed seamlessly beyond ripX!
  let below;
  if (ripX >= pw) {
    const fullPts = jagPts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(', ');
    below = `polygon(-10% ${ty0.toFixed(1)}px, ${fullPts}, 110% ${ty0.toFixed(1)}px, 110% 110%, -10% 110%)`;
  } else {
    const torn = [];
    for (const p of jagPts) {
      if (p.x <= ripX) torn.push(`${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`);
    }
    const rx = clamp(ripX, 0, pw);
    const joinX = Math.min(pw, rx + 7);
    const seg = torn.length ? `${torn.join(', ')}, ` : '';
    below = `polygon(-10% ${ty0.toFixed(1)}px, ${seg}${rx.toFixed(1)}px ${ty0.toFixed(1)}px, ${joinX.toFixed(1)}px ${sealY.toFixed(1)}px, 110% ${sealY.toFixed(1)}px, 110% 110%, -10% 110%)`;
  }

  rig.style.setProperty('--above', above);
  rig.style.setProperty('--below', below);
}

function getTidyPos(idx) {
  if (narrow) {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    return { x: 20 + col * 30, y: 24 + row * 17.5, t: 0 };
  }
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  return { x: 16 + col * 22.6, y: 27 + row * 25.5, t: 0 };
}

function getStickerOpenSpot(el, idx) {
  const item = el._item;
  if (isTidy) return getTidyPos(idx);
  if (!narrow && customPos[item.id]) {
    return {
      x: customPos[item.id].x,
      y: customPos[item.id].y,
      t: typeof customPos[item.id].t === 'number' ? customPos[item.id].t : item.rot,
    };
  }
  const base = narrow ? item.posTablet : item.posDesktop;
  return {
    x: base.x,
    y: narrow ? Math.max(22, Math.min(82, base.y + 3)) : base.y,
    t: item.rot,
  };
}

function getMiniOpenSpot(el) {
  const m = el._miniLayout;
  const key = `mini:${m.key}`;
  if (!narrow && customPos[key]) {
    return customPos[key];
  }
  const [x, y, t] = narrow ? m.narrow : m.wide;
  return { x, y, t };
}

function stickerBaseSize(isFree) {
  if (narrow) {
    return clamp(Math.min(W * 0.255, H * 0.132), 78, 116) * (isFree ? 1.08 : 1);
  }
  return clamp(Math.min(W * 0.104, H * 0.168), 108, 148) * (isFree ? 1.09 : 1);
}

function layout() {
  W = window.innerWidth;
  H = window.innerHeight;
  narrow = W <= 700;

  pw = Math.min(392, W * 0.72, (H * 0.68) / ASPECT);
  ph = pw * ASPECT;
  hh = pw * 0.455;
  ty0 = hh + pw * 0.024;

  rig.style.setProperty('--pw', `${pw.toFixed(1)}px`);
  rig.style.setProperty('--ph', `${ph.toFixed(1)}px`);
  rig.style.setProperty('--hh', `${hh.toFixed(1)}px`);
  rig.style.setProperty('--ty0', `${ty0.toFixed(1)}px`);
  if (backPackBtn) {
    backPackBtn.style.setProperty('--pw', `${pw.toFixed(1)}px`);
    backPackBtn.style.setProperty('--ph', `${ph.toFixed(1)}px`);
    backPackBtn.style.setProperty('--hh', `${hh.toFixed(1)}px`);
    backPackBtn.style.setProperty('--px', `${(W / 2).toFixed(1)}px`);
    backPackBtn.style.setProperty('--py', `${(H * 0.48).toFixed(1)}px`);
  }
  computeTearClip(state === 'opened' ? pw + 20 : state === 'tearing' ? pullState.m.x : -1);

  if (state === 'packed' || state === 'tearing') {
    px = W / 2;
    py = H * 0.48;
    rig.style.setProperty('--px', `${px.toFixed(1)}px`);
    rig.style.setProperty('--py', `${py.toFixed(1)}px`);
    rig.style.setProperty('--pr', `${PACK_ROT}deg`);
    rig.style.setProperty('--pk-s', '1');
    rig.style.setProperty('--tpx', `${px.toFixed(1)}px`);
    rig.style.setProperty('--tpy', `${py.toFixed(1)}px`);
    rig.style.setProperty('--tpr', `${PACK_ROT}deg`);
    rig.style.setProperty('--tps', '1');

    const rad = (PACK_ROT * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    stickerEls.forEach((el, idx) => {
      const [u, v, sf, rot] = PACKED_SLOTS[idx % PACKED_SLOTS.length];
      const lx = (u - 0.5) * pw;
      const ly = (v - 0.5) * ph;
      const sx = px + lx * cos - ly * sin;
      const sy = py + lx * sin + ly * cos;
      const s = pw * sf;
      el._s = s;
      el._t = rot + PACK_ROT;
      el.style.left = `${sx.toFixed(1)}px`;
      el.style.top = `${sy.toFixed(1)}px`;
      el.style.rotate = '';
      el.style.setProperty('--s', `${s.toFixed(1)}px`);
      el.style.setProperty('--t', `${el._t.toFixed(1)}deg`);
      el.style.zIndex = String(10 + idx);
    });

    pieces.filter((p) => p._isMini).forEach((el, idx) => {
      const u = 0.27 + ((idx * 0.17) % 0.46);
      const v = 0.54 + ((idx * 0.11) % 0.29);
      const lx = (u - 0.5) * pw;
      const ly = (v - 0.5) * ph;
      const sx = px + lx * cos - ly * sin;
      const sy = py + lx * sin + ly * cos;
      const s = pw * (el._isWord ? 0.24 : 0.14);
      el._s = s;
      el._t = ((idx % 2 === 0 ? -1 : 1) * (8 + idx * 3)) + PACK_ROT;
      el.style.left = `${sx.toFixed(1)}px`;
      el.style.top = `${sy.toFixed(1)}px`;
      el.style.rotate = '';
      el.style.opacity = '1';
      el.style.setProperty('--s', `${s.toFixed(1)}px`);
      el.style.setProperty('--t', `${el._t.toFixed(1)}deg`);
      el.style.zIndex = String(24 + idx);
    });
  } else {
    const topScale = narrow ? 0.62 : 0.72;
    const topX = narrow ? Math.max(pw * topScale * 0.52 + 12, W * 0.28) : 28 + pw * topScale * 0.52;
    const topY = narrow ? 10 + (ph * topScale) / 2 : 20 + (ph * topScale) / 2;
    rig.style.setProperty('--tpx', `${topX.toFixed(1)}px`);
    rig.style.setProperty('--tpy', `${topY.toFixed(1)}px`);
    rig.style.setProperty('--tpr', narrow ? '-2deg' : '-3deg');
    rig.style.setProperty('--tps', String(topScale));

    const bagScale = narrow ? 0.52 : 0.72;
    const bagX = narrow ? W - pw * 0.12 : W - pw * 0.19;
    const bagY = narrow ? H - ph * 0.02 : H - ph * 0.04;
    rig.style.setProperty('--px', `${bagX.toFixed(1)}px`);
    rig.style.setProperty('--py', `${bagY.toFixed(1)}px`);
    rig.style.setProperty('--pr', '14deg');
    rig.style.setProperty('--pk-s', String(bagScale));

    stickerEls.forEach((el, idx) => {
      if (el === focusedEl || el._busy) return;
      const spot = getStickerOpenSpot(el, idx);
      const s = stickerBaseSize(el._isFree);
      el._s = s;
      el._t = spot.t;
      el.style.left = `${((spot.x / 100) * W).toFixed(1)}px`;
      el.style.top = `${((spot.y / 100) * H).toFixed(1)}px`;
      el.style.setProperty('--s', `${s.toFixed(1)}px`);
      el.style.setProperty('--t', `${spot.t}deg`);
      if (!el.style.zIndex || Number(el.style.zIndex) < 10) {
        el.style.zIndex = String(10 + idx);
      }
    });

    pieces.filter((p) => p._isMini).forEach((el, idx) => {
      if (el._busy) return;
      const spot = getMiniOpenSpot(el);
      const scale = narrow ? 0.72 : 1;
      const s = el._baseSize * scale;
      el._s = s;
      el._t = spot.t;
      el.style.left = `${((spot.x / 100) * W).toFixed(1)}px`;
      el.style.top = `${((spot.y / 100) * H).toFixed(1)}px`;
      el.style.setProperty('--s', `${s.toFixed(1)}px`);
      el.style.setProperty('--t', `${spot.t}deg`);
      el.style.opacity = isTidy || narrow ? '0' : '1';
      el.style.pointerEvents = isTidy || narrow ? 'none' : 'auto';
      if (!el.style.zIndex || Number(el.style.zIndex) < 8) {
        el.style.zIndex = String(8 + idx);
      }
    });

    if (focusedEl) {
      placeFocus(focusedEl);
    }
  }
}

/* ==========================================================================
   4. Web Animations FLIP Helper (fly() with hop, spin & slap settle)
   ========================================================================== */
function snap(el) {
  const r = el.getBoundingClientRect();
  return {
    cx: r.left + r.width / 2,
    cy: r.top + r.height / 2,
    w: r.width || 1,
    t: el._t || 0,
  };
}

function landSlap(el) {
  if (prefersReducedMotion()) return;
  el.classList.remove('slap');
  void el.offsetWidth;
  el.classList.add('slap');
  el.addEventListener('animationend', () => el.classList.remove('slap'), { once: true });
}

function nudgeMini(el) {
  if (prefersReducedMotion()) return;
  el.classList.remove('nudge');
  void el.offsetWidth;
  el.classList.add('nudge');
  el.addEventListener('animationend', () => el.classList.remove('nudge'), { once: true });
}

function fly(el, from, { duration = 640, delay = 0, easing = 'cubic-bezier(0.2, 0.85, 0.25, 1)', spin = 0, hop = 0, onLand = null } = {}) {
  if (prefersReducedMotion()) {
    if (onLand) onLand();
    return { finished: Promise.resolve() };
  }
  const to = snap(el);
  const dx = from.cx - to.cx;
  const dy = from.cy - to.cy;
  const k = clamp(from.w / (to.w || 1), 0.25, 3);
  const rotEnd = to.t;
  const rotStart = from.t;

  const frames = hop
    ? [
        { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rotStart}deg) scale(${k.toFixed(3)})` },
        {
          offset: 0.45,
          transform: `translate(${(dx * 0.45).toFixed(1)}px, ${(dy * 0.45 - hop).toFixed(1)}px) rotate(${(rotStart + (rotEnd - rotStart) * 0.5 + spin).toFixed(1)}deg) scale(${(((k + 1) / 2) * 1.15).toFixed(3)})`,
        },
        { transform: `translate(0px, 0px) rotate(${rotEnd}deg) scale(1)` },
      ]
    : [
        { transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${rotStart}deg) scale(${k.toFixed(3)})` },
        { transform: `translate(0px, 0px) rotate(${rotEnd}deg) scale(1)` },
      ];

  const anim = el.animate(frames, { duration, delay, easing, fill: 'backwards' });
  if (onLand) {
    anim.finished.then(onLand).catch(() => {});
  }
  return anim;
}

/* ==========================================================================
   5. Exact Vertical Cardboard Tear Fold, Sealed Pouch Shake Physics & Reseal
   ========================================================================== */
const pullState = {
  x: 0,
  y: 0,
  len: 0,
  prog: 0,
  lastTick: 0,
  lastCrackleLen: 0,
  m: { x: 0, y: 0 },
  n: { x: 1, y: 0 },
};

function tabAt() {
  return { x: -pw * 0.02, y: ty0 };
}

function pullBy(dx, dy) {
  const rad = (-PACK_ROT * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  let x = dx * c - dy * s;
  let y = (dx * s + dy * c) * 0.6;
  if (x < 0) x = 0;
  if (x < Math.abs(y) * 1.1) x = Math.abs(y) * 1.1;
  return { x, y };
}

function drawPull(x, y, { silent = false } = {}) {
  const g = tabAt();
  const len = Math.hypot(x, y);
  const n = len > 0.5 ? { x: x / len, y: y / len } : { x: 1, y: 0 };
  const m = { x: g.x + x, y: g.y + y };
  const prog = clamp(x / Math.max(1, pw - g.x), 0, 1.2);

  pullState.x = x;
  pullState.y = y;
  pullState.len = len;
  pullState.prog = prog;
  pullState.m = m;
  pullState.n = n;

  const frontClip = fold(lidObj, m, n, -ph * 2, ph * 3);
  if (shTop) shTop.style.clipPath = frontClip;

  // Progressively unzip the cellophane plastic seam right behind the tear fold!
  if (len > 1) {
    stage.classList.add('tearing');
    computeTearClip(m.x);
  } else {
    stage.classList.remove('tearing');
    computeTearClip(-1);
  }

  // Physical bag tension: subtle elastic pull & tilt as each perforation tooth pops
  const tugX = Math.min(x, pw) * 0.018;
  const tugY = y * 0.015;
  pkFront.style.translate = `${tugX.toFixed(1)}px ${tugY.toFixed(1)}px`;
  pkBack.style.translate = `${tugX.toFixed(1)}px ${tugY.toFixed(1)}px`;

  rig.style.setProperty('--rt', (clamp(prog, 0, 1) * 1.6).toFixed(2));
  rig.style.translate = `${(x * 0.04).toFixed(1)}px ${(y * 0.04).toFixed(1)}px`;

  if (!silent) {
    const tooth = Math.floor(clamp(m.x / pw, 0, 1) * 15);
    if (tooth > pullState.lastTick) {
      pullState.lastTick = tooth;
      sfxTick();
      buzz(3);
    }
    if (len - pullState.lastCrackleLen >= 6) {
      pullState.lastCrackleLen = len;
      sfxCrackle(0.75);
    }
  }
}

function openPack({ auto = false } = {}) {
  if (state === 'opened') return;
  const beforeTop = snap(pkTop);
  const beforeBag = snap(pkFront);
  const beforePieces = pieces.map((el) => ({ el, from: snap(el) }));
  const tearM = { ...pullState.m };
  const tearN = { ...pullState.n };

  state = 'opened';
  stage.classList.remove('packed', 'tearing');
  stage.classList.add('opened');
  if (backPackBtn) {
    backPackBtn.setAttribute('aria-hidden', 'true');
    backPackBtn.tabIndex = -1;
  }
  rig.classList.remove('sway', 'tracking');
  rig.style.setProperty('--rx', '0');
  rig.style.setProperty('--ry', '0');
  rig.style.setProperty('--rt', '0');
  rig.style.translate = '';
  pkFront.style.translate = '';
  pkBack.style.translate = '';
  if (shTop) shTop.style.clipPath = '';
  pieces.forEach((el) => { el.style.translate = ''; });

  layout();

  // 1. Torn header un-flips smoothly (k: 2 -> 0) over 640ms while flying to top-left
  if (!prefersReducedMotion() && tearM.x > 0) {
    tween(
      2,
      0,
      640,
      (k) => {
        if (k > 1) {
          topFront.style.visibility = 'hidden';
          topBackWrap.style.display = 'block';
          topBack.style.clipPath = '';
          topBackWrap.style.transform = turned(tearM, tearN, k);
        } else {
          topBackWrap.style.display = 'none';
          topFront.style.visibility = '';
          topFront.style.clipPath = '';
          topFront.style.transform = turned(tearM, tearN, k);
        }
      },
      () => {
        topFront.style.visibility = '';
        topFront.style.transform = '';
        clearFold(lidObj);
      },
      easeInOut
    );
  } else {
    clearFold(lidObj);
  }

  fly(pkTop, beforeTop, {
    duration: 760,
    easing: 'cubic-bezier(0.25, 1.1, 0.3, 1)',
  });

  // 2. Empty cellophane bag slides to bottom-right
  [pkBack, pkFront, pkShadow].forEach((el) => {
    fly(el, beforeBag, {
      duration: 760,
      delay: 240,
      easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
    });
  });

  // 3. Stickers spill out top-of-pile first with ascending pentatonic sfxPatter() on landing!
  const order = [...beforePieces].reverse();
  const gap = Math.min(50, 740 / Math.max(1, order.length - 1));
  order.forEach(({ el, from }, i) => {
    fly(el, from, {
      duration: 640 + rnd(0, 150),
      delay: 90 + i * gap,
      easing: 'cubic-bezier(0.2, 0.85, 0.25, 1)',
      spin: rnd(-46, 46),
      hop: rnd(22, 68),
      onLand: () => {
        landSlap(el);
        sfxPatter(i, order.length, Boolean(el._isMini));
      },
    });
  });

  if (window.location.hash !== '#open') {
    try {
      history.replaceState(null, '', `${window.location.pathname}${window.location.search}#open`);
    } catch (_) {}
  }
  trackEvent(auto ? 'yis-auto-open' : 'yis-open-pack');
}

function finishTear({ auto = false } = {}) {
  if (!auto) sfxRip(0.3);
  const startLen = pullState.len;
  const g = tabAt();
  const far = pw - g.x + 14;
  const n = pullState.n;
  const dur = clamp(150 + (1 - clamp(pullState.prog, 0, 1)) * 130, 150, 280);

  tween(
    startLen,
    far,
    dur,
    (l) => drawPull(l * n.x, l * n.y, { silent: true }),
    () => openPack({ auto }),
    easeIn
  );
}

function tearByItself({ auto = false } = {}) {
  if (state !== 'packed') return;
  if (prefersReducedMotion()) {
    openPack({ auto });
    return;
  }
  state = 'tearing';
  rig.classList.remove('sway');
  pullState.lastTick = 0;
  pullState.lastCrackleLen = 0;
  const reach = (pw - tabAt().x) * OPEN_AT;

  tween(
    0,
    1,
    620,
    (e) => {
      const x = e * reach;
      const y = -Math.sin(e * Math.PI) * pw * 0.07;
      drawPull(x, y, { silent: auto });
    },
    () => finishTear({ auto }),
    easeInOut
  );
}

function repack() {
  if (state !== 'opened' || focusedEl) return;
  closeMatPopover(true);
  sfxCrinkle(6);

  const beforeTop = snap(pkTop);
  const beforeBag = snap(pkFront);
  const beforePieces = pieces.map((el) => {
    if (el._resetPeel) el._resetPeel();
    return { el, from: snap(el) };
  });

  state = 'packed';
  stage.classList.remove('opened', 'bag-up', 'top-up');
  stage.classList.add('packed');
  if (backPackBtn) {
    backPackBtn.setAttribute('aria-hidden', 'false');
    backPackBtn.tabIndex = 0;
  }
  layout();

  [pkBack, pkFront, pkShadow].forEach((el) => {
    fly(el, beforeBag, { duration: 520, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  });

  const gap = Math.min(32, 480 / Math.max(1, beforePieces.length - 1));
  beforePieces.forEach(({ el, from }, i) => {
    fly(el, from, {
      duration: 520,
      delay: 150 + i * gap,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      spin: rnd(-28, 28),
      hop: 28,
    });
  });

  fly(pkTop, beforeTop, {
    duration: 560,
    delay: 150 + beforePieces.length * gap + 70,
    easing: 'cubic-bezier(0.25, 1.1, 0.3, 1)',
    onLand: () => {
      sfxSlap(0.8, 1);
      if (state === 'packed') rig.classList.add('sway');
    },
  });

  try {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  } catch (_) {}
  trackEvent('yis-reseal');
}

/* Spring-Damper Sealed Pouch Shake Physics (exact shakeStep from pack.js) */
const shake = {
  grab: false,
  raf: 0,
  last: 0,
  rat: 0,
  p: { x: 0, y: 0 },
  v: { x: 0, y: 0 },
  to: { x: 0, y: 0 },
};

function shakeStep(now) {
  shake.raf = 0;
  if (state !== 'packed') {
    rig.style.translate = '';
    pieces.forEach((el) => { el.style.translate = ''; });
    return;
  }

  const dt = shake.last ? Math.min(34, now - shake.last) / 16.67 : 1;
  shake.last = now;

  // 1. Pouch body spring-damper (stiffness 0.2, damping 0.36)
  const ax = (shake.to.x - shake.p.x) * 0.2 - shake.v.x * 0.36;
  const ay = (shake.to.y - shake.p.y) * 0.2 - shake.v.y * 0.36;
  shake.v.x += ax * dt;
  shake.v.y += ay * dt;
  shake.p.x += shake.v.x * dt;
  shake.p.y += shake.v.y * dt;
  rig.style.translate = `${shake.p.x.toFixed(1)}px ${shake.p.y.toFixed(1)}px`;

  // 2. Inertial stickers inside reacting to -ax/-ay and bouncing off +/- 5% pw walls
  const lim = pw * 0.05;
  let knock = 0;
  let maxMotion = Math.abs(shake.p.x) + Math.abs(shake.p.y) + Math.abs(shake.v.x) + Math.abs(shake.v.y);

  for (const el of pieces) {
    const q = el._q;
    q.vx += (-ax * q.m * 1.5 - q.x * 0.1 - q.vx * 0.14) * dt;
    q.vy += (-ay * q.m * 1.5 - q.y * 0.1 - q.vy * 0.14) * dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;

    if (Math.abs(q.x) > lim) {
      knock = Math.max(knock, Math.abs(q.vx));
      q.x = Math.sign(q.x) * lim;
      q.vx *= -0.35;
    }
    if (Math.abs(q.y) > lim) {
      knock = Math.max(knock, Math.abs(q.vy));
      q.y = Math.sign(q.y) * lim;
      q.vy *= -0.35;
    }
    el.style.translate = `${q.x.toFixed(1)}px ${q.y.toFixed(1)}px`;
    maxMotion = Math.max(maxMotion, Math.abs(q.x) + Math.abs(q.y) + Math.abs(q.vx) + Math.abs(q.vy));
  }

  if (knock > 1.6 && now - shake.rat > 60) {
    shake.rat = now;
    sfxRattle(clamp(knock / 9, 0, 1));
    buzz(4);
  }

  if (!shake.grab && maxMotion < 0.3) {
    shake.p.x = shake.p.y = shake.v.x = shake.v.y = 0;
    rig.style.translate = '';
    pieces.forEach((el) => {
      el._q.x = el._q.y = el._q.vx = el._q.vy = 0;
      el.style.translate = '';
    });
    if (state === 'packed') rig.classList.add('sway');
    return;
  }

  shake.raf = requestAnimationFrame(shakeStep);
}

function setupTearAndShake() {
  // Sealed pouch body grab-to-shake
  if (bagShake) {
    let spid = null;
    let sx = 0;
    let sy = 0;

    bagShake.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || state !== 'packed') return;
      spid = e.pointerId;
      sx = e.clientX;
      sy = e.clientY;
      shake.grab = true;
      shake.last = 0;
      rig.classList.remove('sway');
      sfxCrinkle(3);
      bagShake.setPointerCapture(spid);
      if (!shake.raf) shake.raf = requestAnimationFrame(shakeStep);
    });

    bagShake.addEventListener('pointermove', (e) => {
      if (spid === null || e.pointerId !== spid) return;
      shake.to.x = clamp((e.clientX - sx) * 0.7, -0.45 * pw, 0.45 * pw);
      shake.to.y = clamp((e.clientY - sy) * 0.7, -0.3 * pw, 0.3 * pw);
    });

    const endShake = (e) => {
      if (spid === null || e.pointerId !== spid) return;
      try { bagShake.releasePointerCapture(spid); } catch (_) {}
      spid = null;
      shake.grab = false;
      shake.to.x = 0;
      shake.to.y = 0;
    };

    bagShake.addEventListener('pointerup', endShake);
    bagShake.addEventListener('pointercancel', endShake);
  }

  // Pull tab hover crinkle & vertical tear drag
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let moved = 0;
  let lastX = 0;
  let lastTime = 0;
  let velocity = 0;

  hitBtn.addEventListener('pointerenter', () => {
    if (state === 'packed') sfxCrinkle(2);
  });

  hitBtn.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || state !== 'packed') return;
    dragging = true;
    state = 'tearing';
    rig.classList.remove('sway');
    sfxCrinkle(3);
    startX = e.clientX;
    startY = e.clientY;
    lastX = e.clientX;
    lastTime = performance.now();
    moved = 0;
    velocity = 0;
    pullState.lastTick = 0;
    pullState.lastCrackleLen = 0;
    hitBtn.setPointerCapture(e.pointerId);
  });

  hitBtn.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastTime);
    velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastTime = now;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    moved = Math.max(moved, Math.hypot(dx, dy));

    const { x, y } = pullBy(dx, dy);
    drawPull(x, y);

    if (pullState.prog >= OPEN_AT) {
      dragging = false;
      try { hitBtn.releasePointerCapture(e.pointerId); } catch (_) {}
      finishTear({ auto: false });
    }
  });

  const finishPull = (e) => {
    if (!dragging) return;
    dragging = false;
    try { hitBtn.releasePointerCapture(e.pointerId); } catch (_) {}

    if (moved < 10) {
      state = 'packed';
      tearByItself({ auto: false });
      return;
    }

    const age = performance.now() - lastTime;
    if (pullState.prog >= 0.3 && velocity > 0.7 && age < 90) {
      finishTear({ auto: false });
      return;
    }

    // Spring tear back closed
    const sx0 = pullState.x;
    const sy0 = pullState.y;
    sfxCrinkle(3);
    tween(
      1,
      0,
      240,
      (k) => drawPull(sx0 * k, sy0 * k, { silent: true }),
      () => {
        clearFold(lidObj);
        if (shTop) shTop.style.clipPath = '';
        stage.classList.remove('tearing');
        pkFront.style.translate = '';
        pkBack.style.translate = '';
        computeTearClip(-1);
        rig.style.setProperty('--rt', '0');
        rig.style.translate = '';
        state = 'packed';
        rig.classList.add('sway');
      },
      easeInOut
    );
  };

  hitBtn.addEventListener('pointerup', finishPull);
  hitBtn.addEventListener('pointercancel', finishPull);
  hitBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      tearByItself({ auto: false });
    }
  });

  // Sealed pouch subtle 3D mouse tilt & cellophane gloss shift
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || state !== 'packed' || shake.grab || prefersReducedMotion()) return;
    const nx = (e.clientX / W - 0.5) * 2;
    const ny = (e.clientY / H - 0.5) * 2;
    rig.classList.add('tracking');
    rig.style.setProperty('--rx', (-ny * 6.5).toFixed(2));
    rig.style.setProperty('--ry', (nx * 8.5).toFixed(2));
    rig.style.setProperty('--gx', `${(40 + nx * 32).toFixed(1)}%`);
  });

  stage.addEventListener('pointerleave', () => {
    if (state !== 'packed') return;
    rig.classList.remove('tracking');
    rig.style.setProperty('--rx', '0');
    rig.style.setProperty('--ry', '0');
    rig.style.setProperty('--gx', '40%');
  });

  // Empty cellophane bag & torn header hover lift + crinkle + click to reseal
  repackBtn.addEventListener('pointerenter', () => {
    stage.classList.add('bag-up');
    sfxCrinkle(2);
  });
  repackBtn.addEventListener('pointerleave', () => stage.classList.remove('bag-up'));
  repackBtn.addEventListener('click', repack);

  repackTopBtn.addEventListener('pointerenter', () => {
    stage.classList.add('top-up');
    sfxCrinkle(2);
  });
  repackTopBtn.addEventListener('pointerleave', () => stage.classList.remove('top-up'));
  repackTopBtn.addEventListener('click', repack);
}

/* ==========================================================================
   6. Click-to-Focus 2-Panel Perforated Collector Card + FLIP + Foil Sweep
   ========================================================================== */
function placeFocus(el) {
  W = window.innerWidth;
  H = window.innerHeight;
  narrow = W <= 700;
  const isMobile = narrow;
  let S, slot, main, cw, ch, cx, cy, sx, sy;

  if (isMobile) {
    S = clamp(Math.min(W * 0.36, H * 0.19), 116, 156);
    slot = Math.round(S * 1.28);
    cw = Math.min(430, W - 28);
    ch = Math.min(H - 86, slot + 400);
    cx = (W - cw) / 2;
    cy = Math.max(48, (H - ch) / 2);
    sx = cx + cw / 2;
    sy = cy + slot / 2;
  } else {
    S = clamp(Math.min(W * 0.21, H * 0.38), 204, 276);
    slot = Math.round(S * 1.32);
    main = Math.round(clamp(W * 0.36, 370, 480));
    cw = Math.min(W - 48, slot + main);
    ch = Math.round(clamp(Math.max(S * 1.56, 480), 470, Math.min(580, H - 64)));
    cx = (W - cw) / 2;
    cy = (H - ch) / 2;
    sx = cx + slot / 2;
    sy = cy + ch / 2;
  }

  tagWrapEl.style.setProperty('--card-x', `${cx.toFixed(1)}px`);
  tagWrapEl.style.setProperty('--card-y', `${cy.toFixed(1)}px`);
  tagWrapEl.style.setProperty('--card-w', `${cw.toFixed(1)}px`);
  tagWrapEl.style.setProperty('--card-h', `${ch.toFixed(1)}px`);
  tagWrapEl.style.setProperty('--slot', `${slot}px`);
  tagWrapEl.style.setProperty('--ss', `${S.toFixed(1)}px`);

  el._s = S;
  el._t = -4;
  el.style.left = `${sx.toFixed(1)}px`;
  el.style.top = `${sy.toFixed(1)}px`;
  el.style.setProperty('--s', `${S.toFixed(1)}px`);
  el.style.setProperty('--t', '-4deg');
}

function sweepLight(el, delayMs = 460) {
  if (prefersReducedMotion()) {
    el.style.setProperty('--rv', '1');
    el.style.setProperty('--fl', '0');
    return;
  }
  el.style.setProperty('--rv', '0');
  el.style.setProperty('--fl', '0');
  setTimeout(() => {
    if (focusedEl !== el) return;
    sfxShine();
    const t0 = performance.now();
    const dur = 780;
    const tick = (now) => {
      if (focusedEl !== el) return;
      const k = clamp((now - t0) / dur, 0, 1);
      const v = easeInOut(k);
      el.style.setProperty('--rv', v.toFixed(3));
      el.style.setProperty('--fl', (Math.sin(k * Math.PI) * 0.9).toFixed(3));
      if (k < 1) requestAnimationFrame(tick);
      else el.style.setProperty('--fl', '0');
    };
    requestAnimationFrame(tick);
  }, delayMs);
}

function renderCardChart(chart) {
  if (!tagChartWrap || !tagChartBody || !chart) {
    if (tagChartWrap) tagChartWrap.hidden = true;
    return;
  }
  tagChartWrap.hidden = false;
  tagChartTitle.textContent = chart.type === 'rings' ? '12-MONTH DAYS ACTIVE' : '12-MONTH HOURS ACTIVE';
  tagChartBody.textContent = '';

  let peak = chart.months[0];
  chart.months.forEach((m) => { if (m.val > peak.val) peak = m; });

  const setReadout = (entry) => {
    const star = entry.val === peak.val ? ' ★ Peak' : '';
    tagChartReadout.textContent = chart.type === 'rings'
      ? `${entry.m} · ${entry.val}/${entry.max}d${star}`
      : `${entry.m} · ${entry.val} hrs${star}`;
  };

  if (chart.type === 'rings') {
    const grid = document.createElement('div');
    grid.className = 'mini-rings-grid';
    const r = 15;
    const c = 2 * Math.PI * r;

    chart.months.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-ring-btn' + (entry === peak ? ' is-active' : '');
      btn.setAttribute('aria-label', `${entry.m}: ${entry.val} active days`);

      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 40 40');
      svg.setAttribute('class', 'mini-ring-svg');

      const track = document.createElementNS(svgNS, 'circle');
      track.setAttribute('cx', '20');
      track.setAttribute('cy', '20');
      track.setAttribute('r', String(r));
      track.setAttribute('class', 'mini-ring-track');

      const arc = document.createElementNS(svgNS, 'circle');
      arc.setAttribute('cx', '20');
      arc.setAttribute('cy', '20');
      arc.setAttribute('r', String(r));
      arc.setAttribute('class', 'mini-ring-arc');
      arc.setAttribute('stroke-dasharray', c.toFixed(1));
      arc.setAttribute('stroke-dashoffset', c.toFixed(1));

      svg.appendChild(track);
      svg.appendChild(arc);

      const lbl = document.createElement('span');
      lbl.className = 'mini-ring-lbl';
      lbl.innerHTML = `<b>${entry.val}</b><small>${entry.m[0]}</small>`;

      btn.appendChild(svg);
      btn.appendChild(lbl);

      const pick = () => {
        grid.querySelectorAll('.mini-ring-btn').forEach((n) => n.classList.remove('is-active'));
        btn.classList.add('is-active');
        setReadout(entry);
      };
      btn.addEventListener('pointerenter', () => { playHover(0.92 + idx * 0.03); pick(); });
      btn.addEventListener('click', () => { playPop(1.0 + idx * 0.02); pick(); });
      grid.appendChild(btn);

      const targetOffset = c * (1 - entry.val / entry.max);
      requestAnimationFrame(() => {
        setTimeout(() => arc.setAttribute('stroke-dashoffset', targetOffset.toFixed(1)), prefersReducedMotion() ? 0 : 60 + idx * 24);
      });
    });
    tagChartBody.appendChild(grid);
  } else {
    const grid = document.createElement('div');
    grid.className = 'mini-bars-grid';

    chart.months.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mini-bar-btn' + (entry === peak ? ' is-active' : '');
      btn.setAttribute('aria-label', `${entry.m}: ${entry.val} hours`);

      const m = document.createElement('span');
      m.className = 'mini-bar-m';
      m.textContent = entry.m;

      const tr = document.createElement('span');
      tr.className = 'mini-bar-track';
      const fl = document.createElement('span');
      fl.className = 'mini-bar-fill';
      tr.appendChild(fl);

      const v = document.createElement('span');
      v.className = 'mini-bar-v';
      v.textContent = `${entry.val}h`;

      btn.appendChild(m);
      btn.appendChild(tr);
      btn.appendChild(v);

      const pick = () => {
        grid.querySelectorAll('.mini-bar-btn').forEach((n) => n.classList.remove('is-active'));
        btn.classList.add('is-active');
        setReadout(entry);
      };
      btn.addEventListener('pointerenter', () => { playHover(0.92 + idx * 0.03); pick(); });
      btn.addEventListener('click', () => { playPop(1.0 + idx * 0.02); pick(); });
      grid.appendChild(btn);

      const pct = Math.max(10, Math.round((entry.val / chart.max) * 100));
      requestAnimationFrame(() => {
        setTimeout(() => { fl.style.width = `${pct}%`; }, prefersReducedMotion() ? 0 : 60 + idx * 24);
      });
    });
    tagChartBody.appendChild(grid);
  }

  setReadout(peak);
}

function populateCardInfo(item, idx) {
  const art = getPack().art[item.id] || {};
  const ac = art.accent || '#FC4C02';
  tagWrapEl.style.setProperty('--ac', ac);
  tagPlaceEl.className = art.shape === 'free' ? 'place free-place' : 'place';

  tagBigEl.textContent = item.rarity === 'gold' ? '★' : String(idx + 1).padStart(2, '0');
  tagChipEl.textContent = item.category;

  if (item.rarity && item.rarity !== 'standard') {
    tagRarityEl.hidden = false;
    tagRarityEl.textContent = item.rarity === 'gold' ? 'GOLD FOIL' : item.rarity === 'holo' ? 'TOP 7%' : 'RARE';
  } else {
    tagRarityEl.hidden = true;
  }

  tagNoEl.textContent = item.serial;
  infoTitleEl.textContent = item.title;
  tagLineEl.textContent = item.tagline;
  tagStoryEl.textContent = item.story;

  tagStatsEl.textContent = '';
  (item.stats || []).forEach((s) => {
    const box = document.createElement('div');
    box.className = 'stat-chip';
    box.innerHTML = `<span class="stat-chip-lbl">${s.label}</span><span class="stat-chip-val">${s.value}</span>${s.delta ? `<span class="stat-chip-delta">${s.delta}</span>` : ''}`;
    tagStatsEl.appendChild(box);
  });

  renderCardChart(item.interactiveChart || null);

  if (item.link) {
    tagGoEl.hidden = false;
    tagLinkEl.href = item.link.href;
    tagLinkTxtEl.textContent = item.link.label;
    if (item.link.external) {
      tagLinkEl.target = '_blank';
      tagLinkEl.rel = 'noopener noreferrer';
    } else {
      tagLinkEl.removeAttribute('target');
      tagLinkEl.removeAttribute('rel');
    }
  } else {
    tagGoEl.hidden = true;
  }

  if (!seenIds.has(item.id)) {
    seenIds.add(item.id);
    saveSeen();
    updateSeenUI(true);
  }
}

function focusSticker(el, idx, { instant = false } = {}) {
  if (state !== 'opened') return;
  closeMatPopover(true);
  if (el._resetPeel) el._resetPeel();

  const from = snap(el);

  if (focusedEl && focusedEl !== el) {
    const prev = focusedEl;
    const prevIdx = focusedIdx;
    const prevFrom = snap(prev);
    prev.classList.remove('is-focus', 'track');
    prev.style.removeProperty('--tx');
    prev.style.removeProperty('--ty');
    prev.style.removeProperty('--ho');
    const spot = getStickerOpenSpot(prev, prevIdx);
    const s = stickerBaseSize(prev._isFree);
    prev._s = s;
    prev._t = spot.t;
    prev.style.left = `${((spot.x / 100) * W).toFixed(1)}px`;
    prev.style.top = `${((spot.y / 100) * H).toFixed(1)}px`;
    prev.style.setProperty('--s', `${s.toFixed(1)}px`);
    prev.style.setProperty('--t', `${spot.t}deg`);
    prev.style.zIndex = String(10 + prevIdx);
    fly(prev, prevFrom, { duration: 360, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }

  focusedEl = el;
  focusedIdx = idx;

  populateCardInfo(el._item, idx);
  stage.classList.add('focusing');
  el.classList.add('is-focus');
  el.style.setProperty('--ho', '0.35');
  el.style.setProperty('--mx', '50%');
  el.style.setProperty('--my', '50%');

  infoEl.hidden = false;
  placeFocus(el);

  requestAnimationFrame(() => {
    infoEl.classList.add('on');
  });

  if (!instant) {
    sfxLift();
    buzz(8);
    const anim = fly(el, from, {
      duration: 520,
      easing: 'cubic-bezier(0.3, 1.2, 0.4, 1)',
    });
    anim.finished.then(() => {
      if (focusedEl !== el) return;
      sfxSlap(0.62, 0.45);
      tagWrapEl.classList.remove('hit');
      void tagWrapEl.offsetWidth;
      tagWrapEl.classList.add('hit');
    }).catch(() => {});
  }

  sweepLight(el, instant ? 80 : 460);
  trackEvent('yis-inspect-card', { id: el._item.id });
}

function unfocusSticker() {
  if (!focusedEl) return;
  const el = focusedEl;
  const idx = focusedIdx;
  if (el._resetPeel) el._resetPeel();
  const from = snap(el);

  focusedEl = null;
  focusedIdx = -1;

  stage.classList.remove('focusing');
  infoEl.classList.remove('on');
  el.classList.remove('is-focus', 'track', 'peel');
  el.style.removeProperty('--tx');
  el.style.removeProperty('--ty');
  el.style.removeProperty('--ho');
  tagWrapEl.style.setProperty('--kx', '0');
  tagWrapEl.style.setProperty('--ky', '0');

  const spot = getStickerOpenSpot(el, idx);
  const s = stickerBaseSize(el._isFree);
  el._s = s;
  el._t = spot.t;
  el.style.left = `${((spot.x / 100) * W).toFixed(1)}px`;
  el.style.top = `${((spot.y / 100) * H).toFixed(1)}px`;
  el.style.setProperty('--s', `${s.toFixed(1)}px`);
  el.style.setProperty('--t', `${spot.t}deg`);
  topZ += 1;
  el.style.zIndex = String(topZ);

  fly(el, from, {
    duration: 380,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    onLand: () => {
      landSlap(el);
      sfxSlap(1, 1);
    },
  });

  setTimeout(() => {
    if (!focusedEl) infoEl.hidden = true;
  }, 220);
}

function stepFocusedCard(delta) {
  if (focusedIdx < 0 || !stickerEls.length) return;
  const nextIdx = (focusedIdx + delta + stickerEls.length) % stickerEls.length;
  focusSticker(stickerEls[nextIdx], nextIdx, { instant: false });
}

// Interactive 3D lean on focused sticker + subtle 3D card tilt
window.addEventListener('pointermove', (e) => {
  if (!focusedEl || focusedEl._busy || e.pointerType !== 'mouse' || prefersReducedMotion()) return;
  const overInteractive = e.target && e.target.closest && e.target.closest('a, button');

  const cardRect = tagWrapEl.getBoundingClientRect();
  const cnx = clamp(((e.clientX - cardRect.left) / (cardRect.width || 1) - 0.5) * 2, -1, 1);
  const cny = clamp(((e.clientY - cardRect.top) / (cardRect.height || 1) - 0.5) * 2, -1, 1);

  if (overInteractive) {
    tagWrapEl.style.setProperty('--kx', '0');
    tagWrapEl.style.setProperty('--ky', '0');
  } else {
    tagWrapEl.style.setProperty('--kx', (-cny * 1.5).toFixed(2));
    tagWrapEl.style.setProperty('--ky', (cnx * 2.0).toFixed(2));
    tagWrapEl.style.setProperty('--gx2', `${Math.round(((cnx + 1) / 2) * 100)}%`);
    tagWrapEl.style.setProperty('--gy2', `${Math.round(((cny + 1) / 2) * 100)}%`);
  }

  const sRect = focusedEl.getBoundingClientRect();
  const snx = clamp(((e.clientX - sRect.left) / (sRect.width || 1) - 0.5) * 2, -1.2, 1.2);
  const sny = clamp(((e.clientY - sRect.top) / (sRect.height || 1) - 0.5) * 2, -1.2, 1.2);
  focusedEl.classList.add('track');
  focusedEl.style.setProperty('--tx', (-sny * 15).toFixed(2));
  focusedEl.style.setProperty('--ty', (snx * 17).toFixed(2));
  focusedEl.style.setProperty('--mx', `${Math.round(clamp((snx + 1) * 50, 0, 100))}%`);
  focusedEl.style.setProperty('--my', `${Math.round(clamp((sny + 1) * 50, 0, 100))}%`);
  focusedEl.style.setProperty('--ho', '1');
});

scrimEl.addEventListener('click', unfocusSticker);
downBtn.addEventListener('click', unfocusSticker);
prevCardBtn.addEventListener('click', () => stepFocusedCard(-1));
nextCardBtn.addEventListener('click', () => stepFocusedCard(1));

/* ==========================================================================
   7. Exact Peel-Off-to-Drag Physics (for ALL 12 Stickers + ALL 7 Minis!)
      + Peel-Off-Card Interaction on Focused Sticker
   ========================================================================== */
function savePieceSpot(el, xPx, yPx, rotDeg) {
  if (narrow) return;
  const xPct = Number(((xPx / W) * 100).toFixed(2));
  const yPct = Number(((yPx / H) * 100).toFixed(2));
  const key = el._isMini ? `mini:${el._miniKey}` : el._item.id;
  customPos[key] = { x: xPct, y: yPct, t: Number(rotDeg.toFixed(1)) };
  savePositions();
}

function startPeelOffCard(el, downEvent) {
  const pid = downEvent.pointerId;
  const p0 = { x: downEvent.clientX, y: downEvent.clientY };
  const P = el._peel;
  const s = el._s || 220;
  let moved = false;
  let adv = 0;
  let lastZip = 0;
  let n = { x: 1, y: 0 };
  let reach = reachOf(el, n);

  el._busy = true;
  el.setPointerCapture(pid);

  const draw = () => {
    if (adv <= 0.4) {
      clearFold(P);
      return;
    }
    const m = {
      x: s / 2 + n.x * (adv - reach),
      y: s / 2 + n.y * (adv - reach),
    };
    fold(P, m, n, -s * 2, s * 3);
  };

  const cleanup = () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerup', onUp);
    el.removeEventListener('pointercancel', onUp);
    try { el.releasePointerCapture(pid); } catch (_) {}
  };

  const onMove = (e) => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - p0.x;
    const dy = e.clientY - p0.y;
    const dist = Math.hypot(dx, dy);

    if (!moved && dist >= 6) {
      moved = true;
      el.classList.add('peel');
    }
    if (!moved) return;

    const turn = (-(el._t || 0) * Math.PI) / 180;
    const ux = dx / dist;
    const uy = dy / dist;
    n = {
      x: ux * Math.cos(turn) - uy * Math.sin(turn),
      y: ux * Math.sin(turn) + uy * Math.cos(turn),
    };
    reach = reachOf(el, n);
    adv = (dist - 6) * 0.9;
    draw();

    if (adv - lastZip >= 6) {
      lastZip = adv;
      sfxZip(adv / (reach * 2));
    }

    if (adv >= reach * 2 * PEEL_AT) {
      cleanup();
      el._busy = false;
      sfxPop();
      buzz(10);
      unfocusSticker();
    }
  };

  const onUp = (e) => {
    if (e.pointerId !== pid) return;
    cleanup();
    if (!moved) {
      el._busy = false;
      unfocusSticker();
      return;
    }
    const startAdv = adv;
    tween(
      startAdv,
      0,
      200,
      (v) => { adv = v; draw(); },
      () => {
        el.classList.remove('peel');
        el._busy = false;
        clearFold(P);
        sfxSlap(1.5, 0.45);
      },
      easeOut
    );
  };

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);
}

function attachPeelDrag(el, idx) {
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || state !== 'opened') return;
    if (el._busy) return;

    // If tapping/dragging the focused sticker on the 2-panel card, run peelOffCard!
    if (el === focusedEl) {
      e.preventDefault();
      startPeelOffCard(el, e);
      return;
    }

    e.preventDefault();
    const pid = e.pointerId;
    const p0 = { x: e.clientX, y: e.clientY };
    const ptr = { x: e.clientX, y: e.clientY };
    const pos = {
      x: parseFloat(el.style.left) || W / 2,
      y: parseFloat(el.style.top) || H / 2,
    };
    const off = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    let lastMoveTime = performance.now();
    let lastMoveX = e.clientX;
    let lastMoveY = e.clientY;

    const P = el._peel;
    const s = el._s || 130;
    let moved = false;
    let free = false;
    let adv = 0;
    let lastZip = 0;
    let n = { x: 1, y: 0 };
    let reach = reachOf(el, n);
    let swing = 0;
    let carryRaf = 0;
    let carryLast = 0;

    el._busy = true;
    el.classList.add('pressed');
    el.setPointerCapture(pid);

    const draw = () => {
      if (adv <= 0.4) {
        clearFold(P);
        return;
      }
      const m = {
        x: s / 2 + n.x * (adv - reach),
        y: s / 2 + n.y * (adv - reach),
      };
      fold(P, m, n, -s * 2, s * 3);
    };

    const carry = (now) => {
      carryRaf = 0;
      if (!free) return;
      const dt = carryLast ? Math.min(48, now - carryLast) : 16.67;
      carryLast = now;

      const tx = clamp(ptr.x + off.x, 36, W - 36);
      const ty = clamp(ptr.y + off.y, 48, H - 48);
      const kp = mix(0.30, dt);
      pos.x += (tx - pos.x) * kp;
      pos.y += (ty - pos.y) * kp;
      el.style.left = `${pos.x.toFixed(1)}px`;
      el.style.top = `${pos.y.toFixed(1)}px`;

      // Dynamic hand-carry swing & 30% curled corner while lifted
      const targetSwing = clamp((tx - pos.x) * 0.3, -15, 15);
      swing += (targetSwing - swing) * mix(0.25, dt);
      el.style.rotate = `${swing.toFixed(1)}deg`;

      adv += (reach * 0.30 - adv) * mix(0.22, dt);
      draw();

      carryRaf = requestAnimationFrame(carry);
    };

    const comeOff = () => {
      free = true;
      el.classList.remove('peel');
      el.classList.add('lifted');
      off.x = pos.x - ptr.x;
      off.y = pos.y - ptr.y;
      if (isTidy) {
        isTidy = false;
        tidyBtn.setAttribute('aria-pressed', 'false');
        tidyBtn.textContent = 'Tidy';
      }
      sfxPop();
      buzz(10);
      if (!trackedDrag) {
        trackedDrag = true;
        trackEvent('yis-drag-sticker');
      }
      carryLast = 0;
      carryRaf = requestAnimationFrame(carry);
    };

    const down = (speed) => {
      el.classList.remove('lifted', 'peel');
      const freshAngle = rnd(-9, 9);
      el._t = freshAngle;
      el.style.rotate = '';
      el.style.setProperty('--t', `${freshAngle.toFixed(1)}deg`);

      const curAdv = adv;
      tween(
        curAdv,
        0,
        120,
        (v) => { adv = v; draw(); },
        () => {
          clearFold(P);
          el._busy = false;
        },
        easeOut
      );

      landSlap(el);
      sfxSlap(rnd(0.9, 1.2), clamp(0.75 + speed * 0.3, 0.75, 1.5));
      savePieceSpot(el, pos.x, pos.y, freshAngle);
    };

    const cleanup = () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      try { el.releasePointerCapture(pid); } catch (_) {}
    };

    const onMove = (ev) => {
      if (ev.pointerId !== pid) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastMoveTime);
      vel.x = (ev.clientX - lastMoveX) / dt;
      vel.y = (ev.clientY - lastMoveY) / dt;
      lastMoveX = ev.clientX;
      lastMoveY = ev.clientY;
      lastMoveTime = now;

      ptr.x = ev.clientX;
      ptr.y = ev.clientY;

      if (free) return;

      const dx = ev.clientX - p0.x;
      const dy = ev.clientY - p0.y;
      const dist = Math.hypot(dx, dy);

      if (!moved && dist >= 5) {
        moved = true;
        el.classList.remove('pressed');
        if (el._resetPeel) el._resetPeel();
        topZ += 1;
        el.style.zIndex = String(topZ);
        el.classList.add('peel');
      }
      if (!moved) return;

      const turn = (-(el._t || 0) * Math.PI) / 180;
      const ux = dx / dist;
      const uy = dy / dist;
      n = {
        x: ux * Math.cos(turn) - uy * Math.sin(turn),
        y: ux * Math.sin(turn) + uy * Math.cos(turn),
      };
      reach = reachOf(el, n);
      adv = (dist - 5) * 0.9;
      draw();

      if (adv - lastZip >= 5) {
        lastZip = adv;
        sfxZip(adv / (reach * 2));
      }

      if (adv >= reach * 2 * PEEL_AT) {
        comeOff();
      }
    };

    const onUp = (ev) => {
      if (ev.pointerId !== pid) return;
      cleanup();
      el.classList.remove('pressed');

      if (carryRaf) {
        cancelAnimationFrame(carryRaf);
        carryRaf = 0;
      }

      // Clean click/tap (< 5px): open 2-panel card for main stickers, playful nudge for minis!
      if (!moved) {
        el._busy = false;
        if (el._isMini) {
          nudgeMini(el);
          sfxSlap(1.5, 0.35);
        } else {
          focusSticker(el, idx);
        }
        return;
      }

      // Released before popping free (< 85% peeled): snap back flat with crisp slap!
      if (!free) {
        const startAdv = adv;
        tween(
          startAdv,
          0,
          220,
          (v) => { adv = v; draw(); },
          () => {
            el.classList.remove('peel');
            el._busy = false;
            clearFold(P);
            sfxSlap(1.5, 0.45);
          },
          easeOut
        );
        return;
      }

      // Released while lifted: throw with momentum if flicked fast, else slap down!
      const idle = performance.now() - lastMoveTime;
      const speed = idle > 80 ? 0 : Math.hypot(vel.x, vel.y);
      free = false;

      if (speed >= 0.45 && !prefersReducedMotion()) {
        const far = Math.min(speed * 190, 420);
        const ux = vel.x / speed;
        const uy = vel.y / speed;
        const startX = pos.x;
        const startY = pos.y;
        const endX = clamp(startX + ux * far, 44, W - 44);
        const endY = clamp(startY + uy * far, 56, H - 56);
        const startSwing = swing;
        const spin = clamp(vel.x * 14, -22, 22);
        const dur = 260 + far * 0.5;

        tween(
          0,
          1,
          dur,
          (k) => {
            pos.x = startX + (endX - startX) * k;
            pos.y = startY + (endY - startY) * k;
            el.style.left = `${pos.x.toFixed(1)}px`;
            el.style.top = `${pos.y.toFixed(1)}px`;
            el.style.rotate = `${(startSwing + (spin - startSwing) * k).toFixed(1)}deg`;
            adv += (0 - adv) * 0.2;
            draw();
          },
          () => down(speed),
          easeOut
        );
      } else {
        down(speed);
      }
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
  });

  // Keyboard accessibility for main collector stickers
  if (!el._isMini) {
    el.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && state === 'opened') {
        e.preventDefault();
        if (el === focusedEl) unfocusSticker();
        else focusSticker(el, idx);
      }
    });
  }
}

/* ==========================================================================
   8. Build Sticker DOM Elements (Zero Glow Custom SVGs)
   ========================================================================== */
function buildStickers() {
  pieces.forEach((p) => p.remove());
  pieces = [];
  stickerEls = [];

  const insertBeforeNode = pkFront;
  const pack = getPack();

  // 12 Main Custom SVG Collector Stickers
  items.forEach((item, idx) => {
    const art = pack.art[item.id];
    if (!art) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = art.shape === 'free' ? 'sticker free' : 'sticker';
    btn.dataset.id = item.id;
    btn.dataset.rarity = item.rarity || 'standard';
    btn.setAttribute('aria-label', `${item.title}. ${item.tagline}`);
    btn._item = item;
    btn._isFree = art.shape === 'free';
    btn._round = art.shape === 'free';
    btn._peekFrac = art.shape === 'free' ? 0.14 : 0.10;
    btn._q = { x: 0, y: 0, vx: 0, vy: 0, m: rnd(0.7, 1.35) };

    if (art.shape === 'free' && art.back) {
      const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(art.back)}")`;
      btn.style.setProperty('--shape', maskUrl);
    }

    const badgeHtml = art.badge
      ? `<span class="badge ${art.badge.cls}">${art.badge.text}</span>`
      : '';

    const backContent = art.shape === 'free' && art.back
      ? `${art.back}<i class="curl"></i>`
      : `<i class="curl"></i>`;

    btn.innerHTML = `
      <span class="tiltbox">
        <span class="face">
          <span class="pic">${art.front}</span>
          <span class="foil"></span>
          <span class="holo"></span>
          <span class="sheen"></span>
          <span class="glare"></span>
          <span class="glint"></span>
        </span>
        ${badgeHtml}
      </span>
      <span class="backwrap">
        <span class="back">
          <span class="bk">${backContent}</span>
        </span>
      </span>
    `;

    attachCornerPeel(btn);
    attachPeelDrag(btn, idx);
    rig.insertBefore(btn, insertBeforeNode);
    stickerEls.push(btn);
    pieces.push(btn);
  });

  // 9 Ambient Custom SVG Mini & Word Stickers (also 100% peel-off draggable!)
  pack.miniLayout.forEach((ml, idx) => {
    const art = pack.miniArt[ml.key];
    if (!art) return;

    const span = document.createElement('span');
    span.className = art.word ? 'mini word' : 'mini';
    span._isMini = true;
    span._isWord = Boolean(art.word);
    span._miniKey = ml.key;
    span._round = true;
    span._baseSize = art.size;
    span._miniLayout = ml;
    span._peekFrac = 0.15;
    span._q = { x: 0, y: 0, vx: 0, vy: 0, m: rnd(0.7, 1.35) };

    if (art.back) {
      const maskUrl = `url("data:image/svg+xml,${encodeURIComponent(art.back)}")`;
      span.style.setProperty('--shape', maskUrl);
    }

    span.innerHTML = `
      <span class="tiltbox">${art.front}</span>
      <span class="backwrap">
        <span class="back">
          <span class="bk">${art.back}<i class="curl"></i></span>
        </span>
      </span>
    `;

    attachCornerPeel(span);
    attachPeelDrag(span, idx);
    rig.insertBefore(span, insertBeforeNode);
    pieces.push(span);
  });
}

/* ==========================================================================
   9. 9-Color Mat Swatcher, Sound Toggle, Tidy Toggle & Storage
   ========================================================================== */
function loadSavedState() {
  const pack = getPack();
  customPos = {};
  seenIds = new Set();
  try {
    const rawPos = sessionStorage.getItem(pack.posKey);
    if (rawPos) customPos = JSON.parse(rawPos) || {};
    const rawSeen = sessionStorage.getItem(pack.seenKey);
    if (rawSeen) (JSON.parse(rawSeen) || []).forEach((id) => seenIds.add(id));
  } catch (_) {}
}

function savePositions() {
  try { sessionStorage.setItem(getPack().posKey, JSON.stringify(customPos)); } catch (_) {}
}

function saveSeen() {
  try { sessionStorage.setItem(getPack().seenKey, JSON.stringify(Array.from(seenIds))); } catch (_) {}
}

function updateSeenUI(celebrate = false) {
  const total = items.length || 12;
  const count = seenIds.size;
  if (seenCountEl) seenCountEl.textContent = `${count} / ${total}`;
  if (celebrate && count === total) {
    playSuccess();
    showToast(getPack().toastComplete);
    trackEvent('yis-complete-12', { pack: activePackId });
  }
}

async function loadPackItems(packId) {
  if (packDataCache[packId]) return packDataCache[packId];
  const cfg = PACK_REGISTRY[packId];
  const res = await fetch(cfg.dataUrl, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const list = Array.isArray(data.items) ? data.items : [];
  packDataCache[packId] = list;
  return list;
}

let switchingPack = false;
async function switchPack(nextPackId) {
  if (!PACK_REGISTRY[nextPackId] || nextPackId === activePackId || switchingPack) return;
  switchingPack = true;
  if (focusedEl) unfocusSticker();
  closeMatPopover(true);

  try {
    const nextItems = await loadPackItems(nextPackId);
    activePackId = nextPackId;
    items = nextItems;
    isTidy = false;
    if (tidyBtn) {
      tidyBtn.setAttribute('aria-pressed', 'false');
      tidyBtn.textContent = 'Tidy';
    }

    loadSavedState();
    applyPackChrome();
    drawMat();
    buildStickers();
    layout();
    updateSeenUI(false);

    try {
      const url = new URL(window.location.href);
      if (url.pathname.includes('/packs')) {
        url.searchParams.set('pack', nextPackId);
        history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } catch (_) {}

    sfxCrinkle(3);
    if (state === 'opened' && !prefersReducedMotion()) {
      const cx = W / 2;
      const cy = H * 0.46;
      pieces.forEach((el, i) => {
        const from = { cx, cy, w: 60, h: 60, t: rnd(-28, 28) };
        fly(el, from, {
          duration: 520 + rnd(0, 120),
          delay: i * 16,
          easing: 'cubic-bezier(0.22, 0.9, 0.28, 1)',
          spin: rnd(-22, 22),
          hop: rnd(14, 38),
          onLand: i === pieces.length - 1 ? () => sfxSlap(1.05, 0.7) : null,
        });
      });
    } else if (state === 'packed' && !prefersReducedMotion()) {
      // Physical card-deck shuffle swap: front pack swings in from behind, previous pack tucks cleanly behind!
      rig.animate(
        [
          { transform: 'translate(78px, 14px) rotate(10deg) scale(0.93)', opacity: 0.85 },
          { transform: 'translate(-12px, -4px) rotate(-1.5deg) scale(1.02)', opacity: 1, offset: 0.6 },
          { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 1 },
        ],
        { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
      );
      if (backPackBtn) {
        backPackBtn.animate(
          [
            { transform: 'translate(-18px, -6px) rotate(-5deg) scale(1.01)' },
            { transform: 'translate(64px, 14px) rotate(9deg) scale(0.94)' },
          ],
          { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }
        );
      }
      sfxSlap(0.92, 0.55);
    }

    trackEvent('yis-switch-pack', { pack: nextPackId });
  } catch (err) {
    console.error('Failed to switch pack:', err);
  } finally {
    switchingPack = false;
  }
}

if (backPackBtn) {
  backPackBtn.addEventListener('pointerenter', () => {
    if (state === 'packed' && !focusedEl) sfxCrinkle(2);
  });
  backPackBtn.addEventListener('click', (e) => {
    if (state !== 'packed') return;
    e.stopPropagation();
    switchPack(getOtherPackId());
  });
}

let matPopoverOpen = false;
let matCloseTimer = null;

function getCurrentMat() {
  const m = root.getAttribute('data-mat');
  return MAT_PALETTES[m] ? m : 'green';
}

function syncMatUI() {
  const m = getCurrentMat();
  matSwatches.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.matColor === m)));
  if (matPopName) matPopName.textContent = MAT_PALETTES[m].label;
  if (themeMeta) themeMeta.setAttribute('content', MAT_PALETTES[m].hex);
}

function openMatPopover() {
  clearTimeout(matCloseTimer);
  matPopoverOpen = true;
  matPopover.hidden = false;
  matBtn.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => { if (matPopoverOpen) matPopover.classList.add('is-open'); });
}

function closeMatPopover(immediate = false) {
  if (!matPopoverOpen && matPopover.hidden) return;
  clearTimeout(matCloseTimer);
  matPopoverOpen = false;
  matPopover.classList.remove('is-open');
  matBtn.setAttribute('aria-expanded', 'false');
  if (immediate) matPopover.hidden = true;
  else matCloseTimer = setTimeout(() => { if (!matPopoverOpen) matPopover.hidden = true; }, 180);
}

matBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  playClick();
  if (matPopoverOpen) closeMatPopover();
  else openMatPopover();
});

matSwatches.forEach((btn, idx) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const color = btn.dataset.matColor;
    if (!MAT_PALETTES[color]) return;
    playPop(0.98 + idx * 0.035);
    root.setAttribute('data-mat', color);
    try { sessionStorage.setItem('arrazy-mat', color); } catch (_) {}
    syncMatUI();
    trackEvent('yis-mat-color', { mat: color });
  });
  btn.addEventListener('pointerenter', () => {
    if (matPopName) matPopName.textContent = btn.dataset.matLabel;
  });
  btn.addEventListener('pointerleave', () => {
    if (matPopName) matPopName.textContent = MAT_PALETTES[getCurrentMat()].label;
  });
});

document.addEventListener('pointerdown', (e) => {
  if (matPopoverOpen && !matControl.contains(e.target)) closeMatPopover();
});

tidyBtn.addEventListener('click', () => {
  if (state !== 'opened' || focusedEl) return;
  const before = stickerEls.map((el) => ({ el, from: snap(el) }));
  isTidy = !isTidy;
  tidyBtn.setAttribute('aria-pressed', String(isTidy));
  tidyBtn.textContent = isTidy ? 'Scatter' : 'Tidy';
  sfxCrinkle(3);
  layout();
  before.forEach(({ el, from }, i) => {
    fly(el, from, {
      duration: 460,
      delay: i * 16,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
      onLand: i === before.length - 1 ? () => sfxSlap(1.05, 0.7) : null,
    });
  });
});

function syncSoundUI() {
  const on = isSoundEnabled();
  soundBtn.setAttribute('aria-pressed', String(on));
  soundTxt.textContent = on ? 'Sound on' : 'Sound off';
}

soundBtn.addEventListener('click', () => {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  syncSoundUI();
  if (next) sfxSlap(1.2, 1);
  trackEvent(next ? 'sound-on' : 'sound-off');
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (focusedEl) {
      e.preventDefault();
      unfocusSticker();
    } else if (matPopoverOpen) {
      e.preventDefault();
      closeMatPopover();
      matBtn.focus();
    }
    return;
  }
  if (focusedEl) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepFocusedCard(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepFocusedCard(1); }
  }
});

let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawMat();
    layout();
  }, 80);
});

/* ==========================================================================
   10. Boot
   ========================================================================== */
async function init() {
  initAnalytics();

  const params = new URLSearchParams(window.location.search);
  const queryPack = params.get('pack');
  if (queryPack && PACK_REGISTRY[queryPack]) {
    activePackId = queryPack;
  }

  loadSavedState();
  syncMatUI();
  syncSoundUI();
  drawStarburst();
  drawMat();
  setupTearAndShake();

  try {
    items = await loadPackItems(activePackId);
  } catch (err) {
    console.error('Failed to load sticker pack data:', err);
    return;
  }

  buildStickers();
  layout();
  updateSeenUI(false);

  // Auto-tear when arriving via #open
  if (window.location.hash === '#open') {
    setTimeout(() => {
      tearByItself({ auto: true });
    }, 240);
  }
}

init();
