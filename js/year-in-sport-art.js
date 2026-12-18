/**
 * Custom zero-glow die-cut SVG artwork for Ar Razy's Strava Year in Sport 2026 pack.
 * Every free-shape sticker uses an explicit crisp solid #fff vinyl contour + #17150f ink outline
 * (zero blurry white drop-shadow glow) and a matching #f3efe6 silhouette back for 2D fold peeling.
 */

const DAYS_DATA = [
  { m: 'J', v: 17, max: 31 }, { m: 'F', v: 12, max: 28 }, { m: 'M', v: 8,  max: 31 },
  { m: 'A', v: 10, max: 30 }, { m: 'M', v: 17, max: 31 }, { m: 'J', v: 24, max: 30 },
  { m: 'J', v: 25, max: 31 }, { m: 'A', v: 23, max: 31 }, { m: 'S', v: 20, max: 30 },
  { m: 'O', v: 22, max: 31 }, { m: 'N', v: 21, max: 30 }, { m: 'D', v: 15, max: 31 },
];

/** Exact Strava road bike icon geometry in 100x64 coordinate space */
function buildStravaBikeSvg({ color = '#FC4C02', transform = '' } = {}) {
  return `<g transform="${transform}" fill="none" stroke="${color}" stroke-width="6.8" stroke-linecap="butt" stroke-linejoin="round">
    <circle cx="22.5" cy="44.5" r="14.5"/>
    <circle cx="73.5" cy="44.5" r="14.5"/>
    <path d="M20.5 9.5 H37.5"/>
    <path d="M28.5 9.5 L45 44.5 H22.5 L34 21 H62.5 L45 44.5"/>
    <path d="M73.5 44.5 L58.5 9.5 H74.5 A6.5 6.5 0 0 1 74.5 22.5 H71.5"/>
  </g>`;
}

const HOURS_DATA = [18, 11, 6, 8, 17, 30, 30, 29, 22, 22, 24, 18];

function buildMiniRingsSvg() {
  const r = 13;
  const c = 2 * Math.PI * r;
  return DAYS_DATA.map((d, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = 62 + col * 58;
    const cy = 80 + row * 38;
    const dash = ((d.v / d.max) * c).toFixed(1);
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E5E1D8" stroke-width="5"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FC4C02" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="${dash} ${c.toFixed(1)}"
        transform="rotate(-90 ${cx} ${cy})"/>`;
  }).join('');
}

function buildMiniBarsSvg() {
  return HOURS_DATA.map((v, i) => {
    const y = 74 + i * 12.2;
    const w = Math.max(18, Math.round((v / 30) * 142));
    return `<rect x="46" y="${y.toFixed(1)}" width="${w}" height="7.5" rx="3.75" fill="#FC4C02"/>`;
  }).join('');
}

function buildDiamondSignSvg({ mainNum, unit, topLabel, bottomLabel, isPr = false, accentGrad = ['#FF6B2B', '#E03B00'] }) {
  const uid = topLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  // Outer crisp white vinyl silhouette (rounded diamond + top/bottom pills)
  const outerPath = `
    <rect x="62" y="14" width="136" height="36" rx="18" fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round"/>
    <rect x="66" y="210" width="128" height="36" rx="18" fill="#fff" stroke="#fff" stroke-width="20" stroke-linejoin="round"/>
    <rect x="46" y="46" width="168" height="168" rx="26" transform="rotate(45 130 130)" fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round"/>`;

  const innerArt = isPr
    ? `
      <g transform="translate(130 124)">
        <path d="M-24-30 L-10-4 L10-4 L24-30 M-14-30 L-4-10 M14-30 L4-10" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="0" cy="14" r="26" fill="#fff"/>
        <text x="0" y="24" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="28" font-weight="900" fill="#EA4400">PR</text>
      </g>`
    : `
      <text x="130" y="140" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="60" font-weight="900" letter-spacing="-2" fill="#fff">${mainNum}</text>
      <text x="130" y="164" text-anchor="middle" font-family="Geist Mono,monospace" font-size="18" font-weight="700" fill="#FFE6D5">${unit}</text>`;

  const front = `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="dm-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${accentGrad[0]}"/>
        <stop offset="100%" stop-color="${accentGrad[1]}"/>
      </linearGradient>
    </defs>
    ${outerPath}
    <!-- Main Orange Diamond -->
    <g transform="rotate(45 130 130)">
      <rect x="48" y="48" width="164" height="164" rx="24" fill="url(#dm-${uid})" stroke="#17150F" stroke-width="5"/>
      <rect x="57" y="57" width="146" height="146" rx="18" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="3"/>
    </g>
    <!-- Crisp diagonal gloss highlight -->
    <path d="M130 24 L218 112 L180 144 L92 56 Z" fill="rgba(255,255,255,0.16)"/>
    <!-- Strava chevron top -->
    <path d="M123 76 L130 62 L137 76 M127 76 L130 70 L133 76" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    ${innerArt}
    <!-- Top Label Pill -->
    <rect x="60" y="14" width="140" height="34" rx="17" fill="#17150F"/>
    <text x="130" y="36" text-anchor="middle" font-family="Geist Mono,monospace" font-size="12.5" font-weight="700" letter-spacing="0.8" fill="#FBF7EE">${topLabel}</text>
    <!-- Bottom Stat Pill -->
    <rect x="66" y="210" width="128" height="36" rx="18" fill="#FFFFFF" stroke="#17150F" stroke-width="4"/>
    <text x="130" y="234" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="20" font-weight="800" fill="#17150F">${bottomLabel}</text>
  </svg>`;

  const back = `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g fill="#f3efe6" stroke="#f3efe6" stroke-linejoin="round">
      <rect x="62" y="14" width="136" height="36" rx="18" stroke-width="20"/>
      <rect x="66" y="210" width="128" height="36" rx="18" stroke-width="20"/>
      <rect x="46" y="46" width="168" height="168" rx="26" transform="rotate(45 130 130)" stroke-width="22"/>
    </g>
  </svg>`;

  return { front, back };
}

const dLongest = buildDiamondSignSvg({ mainNum: '51', unit: 'km', topLabel: 'LONGEST RIDE', bottomLabel: '51.0 km' });
const dPr = buildDiamondSignSvg({ mainNum: 'PR', unit: '', topLabel: '10 MILE PR', bottomLabel: '35:33', isPr: true, accentGrad: ['#FF5D1F', '#D43500'] });
const dClimb = buildDiamondSignSvg({ mainNum: '140', unit: 'm', topLabel: 'BIGGEST CLIMB', bottomLabel: '140 m', accentGrad: ['#FF7B29', '#E04600'] });
const dElev = buildDiamondSignSvg({ mainNum: '393', unit: 'm', topLabel: 'MOST ELEVATION', bottomLabel: '393 m', accentGrad: ['#FF551A', '#C82F00'] });

export const STICKER_ART = {
  /* 01 — 2026 Overview (Square Vinyl Sticker) */
  '01-overview': {
    shape: 'square',
    accent: '#FF6B35',
    front: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="240" height="240" fill="#FC4C02"/>
      <path d="M138 0 H240 V34 H156 Q138 34 138 16 Z" fill="#17150F"/>
      <text x="190" y="23" text-anchor="middle" font-family="Geist Mono,monospace" font-size="13" font-weight="700" fill="#FBF7EE">2026</text>
      <!-- Bike emblem -->
      <circle cx="44" cy="36" r="19" fill="#17150F"/>
      ${buildStravaBikeSvg({ color: '#FFFFFF', transform: 'translate(29.5 27.5) scale(0.29)' })}
      <!-- Stat Cards -->
      <rect x="16" y="66" width="99" height="60" rx="14" fill="#fff" stroke="#17150F" stroke-width="3.5"/>
      <rect x="26" y="56" width="66" height="17" rx="8.5" fill="#17150F"/>
      <text x="59" y="68" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9" font-weight="700" fill="#fff">DAYS</text>
      <text x="65" y="102" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="28" font-weight="900" fill="#17150F">214</text>
      <text x="65" y="118" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="700" fill="#16A34A">▲ 130%</text>

      <rect x="125" y="66" width="99" height="60" rx="14" fill="#fff" stroke="#17150F" stroke-width="3.5"/>
      <rect x="137" y="56" width="66" height="17" rx="8.5" fill="#17150F"/>
      <text x="170" y="68" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9" font-weight="700" fill="#fff">TIME</text>
      <text x="174" y="102" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="26" font-weight="900" fill="#17150F">242h</text>
      <text x="174" y="118" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="700" fill="#16A34A">▲ 163%</text>

      <rect x="16" y="142" width="208" height="72" rx="15" fill="#fff" stroke="#17150F" stroke-width="3.5"/>
      <rect x="54" y="131" width="132" height="18" rx="9" fill="#17150F"/>
      <text x="120" y="144" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="700" fill="#fff">TOTAL DISTANCE</text>
      <text x="120" y="185" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="36" font-weight="900" letter-spacing="-1" fill="#17150F">3,554 km</text>
      <text x="120" y="203" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.5" font-weight="700" fill="#16A34A">▲ 528% vs 2025</text>
    </svg>`,
  },

  /* 02 — Top 7% Ride Distance (Free Die-Cut Hexagon + Forked Ribbon — RARE) */
  '02-top-7': {
    shape: 'free',
    accent: '#FF8547',
    badge: { text: 'Rare', cls: 'rare' },
    front: `<svg viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Crisp solid white die-cut backing contour (ZERO glow) -->
      <g fill="#fff" stroke="#fff" stroke-linejoin="round" stroke-linecap="round">
        <path d="M84 180 H176 V274 L130 248 L84 274 Z" stroke-width="24"/>
        <path d="M130 24 L216 70 Q228 77 228 92 V168 Q228 183 216 190 L130 236 L44 190 Q32 183 32 168 V92 Q32 77 44 70 Z" stroke-width="24"/>
        <path d="M44 46 Q44 64 26 64 Q44 64 44 82 Q44 64 62 64 Q44 64 44 46 Z" stroke-width="14"/>
        <path d="M222 86 Q222 108 200 108 Q222 108 222 130 Q222 108 244 108 Q222 108 222 86 Z" stroke-width="14"/>
      </g>
      <!-- Forked Ribbon Tail -->
      <path d="M84 182 H176 V274 L130 248 L84 274 Z" fill="#FC4C02" stroke="#17150F" stroke-width="5" stroke-linejoin="round"/>
      <!-- Outer Orange Hexagon Badge -->
      <path d="M130 24 L216 70 Q228 77 228 92 V168 Q228 183 216 190 L130 236 L44 190 Q32 183 32 168 V92 Q32 77 44 70 Z"
        fill="#FC4C02" stroke="#17150F" stroke-width="5" stroke-linejoin="round"/>
      <!-- Inner Crisp White Hexagon -->
      <path d="M130 37 L206 78 Q215 83 215 95 V165 Q215 177 206 182 L130 223 L54 182 Q45 177 45 165 V95 Q45 83 54 78 Z"
        fill="#FFFFFF" stroke="#17150F" stroke-width="4" stroke-linejoin="round"/>
      <!-- Orange Bicycle Icon -->
      ${buildStravaBikeSvg({ color: '#FC4C02', transform: 'translate(101 58) scale(0.58)' })}
      <text x="130" y="138" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="44" font-weight="900" letter-spacing="-1.5" fill="#17150F">TOP 7%</text>
      <text x="130" y="160" text-anchor="middle" font-family="Geist Mono,monospace" font-size="11.5" font-weight="700" letter-spacing="0.6" fill="#524E46">RIDE DISTANCE</text>
      <text x="130" y="187" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="24" font-weight="800" fill="#17150F">3,136 km</text>
      <!-- Lavender Sparkles -->
      <path d="M44 44 Q44 64 24 64 Q44 64 44 84 Q44 64 64 64 Q44 64 44 44 Z" fill="#E9D5FF" stroke="#17150F" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M222 84 Q222 108 198 108 Q222 108 222 132 Q222 108 246 108 Q222 108 222 84 Z" fill="#E9D5FF" stroke="#17150F" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M58 212 Q58 226 44 226 Q58 226 58 240 Q58 226 72 226 Q58 226 58 212 Z" fill="#E9D5FF" stroke="#17150F" stroke-width="2.8" stroke-linejoin="round"/>
    </svg>`,
    back: `<svg viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="#f3efe6" stroke="#f3efe6" stroke-linejoin="round" stroke-linecap="round">
        <path d="M84 180 H176 V274 L130 248 L84 274 Z" stroke-width="24"/>
        <path d="M130 24 L216 70 Q228 77 228 92 V168 Q228 183 216 190 L130 236 L44 190 Q32 183 32 168 V92 Q32 77 44 70 Z" stroke-width="24"/>
        <path d="M44 46 Q44 64 26 64 Q44 64 44 82 Q44 64 62 64 Q44 64 44 46 Z" stroke-width="14"/>
        <path d="M222 86 Q222 108 200 108 Q222 108 222 130 Q222 108 244 108 Q222 108 222 86 Z" stroke-width="14"/>
      </g>
    </svg>`,
  },

  /* 03 — Total Days Active (Square RARE Sticker) */
  '04-days-active': {
    shape: 'square',
    accent: '#C084FC',
    badge: { text: 'Rare', cls: 'rare' },
    front: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="240" height="240" fill="#FC4C02"/>
      <rect x="16" y="34" width="208" height="190" rx="22" fill="#FFFFFF" stroke="#17150F" stroke-width="3.5"/>
      <rect x="24" y="20" width="112" height="26" rx="13" fill="#17150F"/>
      <text x="80" y="37" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.5" font-weight="700" fill="#fff">DAYS ACTIVE</text>
      <rect x="148" y="14" width="76" height="36" rx="18" fill="#17150F" stroke="#fff" stroke-width="3"/>
      <text x="186" y="39" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="25" font-weight="900" fill="#fff">214</text>
      ${buildMiniRingsSvg()}
      <path d="M32 10 Q32 22 20 22 Q32 22 32 34 Q32 22 44 22 Q32 22 32 10 Z" fill="#E9D5FF" stroke="#17150F" stroke-width="2.2"/>
    </svg>`,
  },

  /* 04 — Total Hours Active (Square RARE Sticker) */
  '05-hours-active': {
    shape: 'square',
    accent: '#F472B6',
    badge: { text: 'Rare', cls: 'rare' },
    front: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="240" height="240" fill="#FC4C02"/>
      <rect x="16" y="34" width="208" height="190" rx="22" fill="#FFFFFF" stroke="#17150F" stroke-width="3.5"/>
      <rect x="24" y="20" width="112" height="26" rx="13" fill="#17150F"/>
      <text x="80" y="37" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.5" font-weight="700" fill="#fff">HOURS ACTIVE</text>
      <rect x="148" y="14" width="76" height="36" rx="18" fill="#17150F" stroke="#fff" stroke-width="3"/>
      <text x="186" y="39" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="25" font-weight="900" fill="#fff">242</text>
      <g font-family="Geist Mono,monospace" font-size="8" font-weight="700" fill="#7C776D">
        <text x="26" y="81">JAN</text><text x="26" y="118">APR</text>
        <text x="26" y="155">JUL</text><text x="26" y="191">OCT</text>
        <text x="26" y="216">DEC</text>
      </g>
      ${buildMiniBarsSvg()}
      <path d="M214 148 Q214 162 200 162 Q214 162 214 176 Q214 162 228 162 Q214 162 214 148 Z" fill="#E9D5FF" stroke="#17150F" stroke-width="2.2"/>
    </svg>`,
  },

  /* 05 — Top Sports (Square Vinyl Sticker) */
  '03-top-sports': {
    shape: 'square',
    accent: '#FB923C',
    front: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="240" height="240" fill="#FFFDF8"/>
      <rect x="52" y="16" width="136" height="30" rx="15" fill="#17150F"/>
      <text x="120" y="36" text-anchor="middle" font-family="Geist Mono,monospace" font-size="12" font-weight="700" letter-spacing="0.8" fill="#fff">TOP SPORT</text>
      <!-- Large Orange Road Bike -->
      ${buildStravaBikeSvg({ color: '#FC4C02', transform: 'translate(69 65) scale(1.02)' })}
      <text x="120" y="158" text-anchor="middle" font-family="Geist Mono,monospace" font-size="14" font-weight="800" letter-spacing="1.6" fill="#524E46">RIDE</text>
      <text x="120" y="198" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="40" font-weight="900" letter-spacing="-1.5" fill="#17150F">3,184 km</text>
      <text x="120" y="220" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10" font-weight="600" fill="#7C776D">RUN 286 · WALK 83.6</text>
    </svg>`,
  },

  /* 06..09 — The 4 Free Die-Cut Strava Diamond PR Signs */
  '06-longest-ride':   { shape: 'free', accent: '#FF7A38', front: dLongest.front, back: dLongest.back },
  '07-10-mile-pr':     { shape: 'free', accent: '#F97316', front: dPr.front,      back: dPr.back },
  '08-biggest-climb':  { shape: 'free', accent: '#F59E0B', front: dClimb.front,   back: dClimb.back },
  '09-most-elevation': { shape: 'free', accent: '#EF4444', front: dElev.front,    back: dElev.back },

  /* 10 — 6 Segment Achievements (Crown + Laurel Wreath Square) */
  '10-segment-crowns': {
    shape: 'square',
    accent: '#FB923C',
    front: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="lamp-glow" cx="76%" cy="28%" r="55%">
          <stop offset="0%" stop-color="#E4E4E7"/>
          <stop offset="32%" stop-color="#52525B"/>
          <stop offset="100%" stop-color="#18181B"/>
        </radialGradient>
      </defs>
      <rect width="240" height="240" fill="#FC4C02"/>
      <!-- Monochrome Night Scene Box -->
      <rect x="20" y="34" width="200" height="162" rx="18" fill="url(#lamp-glow)" stroke="#17150F" stroke-width="3.5"/>
      <!-- Subtle urban night lines -->
      <circle cx="174" cy="68" r="14" fill="#FFFFFF" opacity="0.88"/>
      <path d="M22 152 L218 152 L218 194 Q218 196 200 196 L38 196 Q20 196 20 178 Z" fill="#27272A" opacity="0.65"/>
      <!-- Bold White Strava Crown -->
      <path d="M84 44 L94 18 L110 34 L120 14 L130 34 L146 18 L156 44 Z"
        fill="#FFFFFF" stroke="#17150F" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Stylized White Laurel Wreath -->
      <g fill="#FFFFFF" stroke="#17150F" stroke-width="3.5" stroke-linejoin="round">
        <path d="M36 122 C44 166 84 184 120 184 C156 184 196 166 204 122 C188 144 164 162 120 162 C76 162 52 144 36 122 Z"/>
        <ellipse cx="48" cy="142" rx="11" ry="6" transform="rotate(-32 48 142)"/>
        <ellipse cx="70" cy="162" rx="12" ry="6" transform="rotate(-18 70 162)"/>
        <ellipse cx="192" cy="142" rx="11" ry="6" transform="rotate(32 192 142)"/>
        <ellipse cx="170" cy="162" rx="12" ry="6" transform="rotate(18 170 162)"/>
      </g>
      <!-- Center Number 6 Pill -->
      <rect x="74" y="176" width="92" height="44" rx="22" fill="#FFFFFF" stroke="#17150F" stroke-width="4.5"/>
      <text x="120" y="207" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="30" font-weight="900" fill="#17150F">♛ 6</text>
    </svg>`,
  },

  /* 11 — The Archivist (Exact Strava Geometric Shutter Square) */
  '11-the-archivist': {
    shape: 'square',
    accent: '#D8B4FE',
    front: `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="240" height="240" fill="#FC4C02"/>
      <rect x="14" y="14" width="212" height="148" rx="22" fill="#FFFFFF" stroke="#17150F" stroke-width="3.5"/>
      <!-- Geometric Shutter Aperture Square -->
      <g transform="translate(66 30)">
        <rect x="0" y="0" width="108" height="108" rx="12" fill="#FFFFFF" stroke="#17150F" stroke-width="3.5"/>
        <clipPath id="arch-clip"><rect x="2" y="2" width="104" height="104" rx="10"/></clipPath>
        <g clip-path="url(#arch-clip)">
          <polygon points="0,0 60,0 0,60" fill="#E9D5FF"/>
          <polygon points="108,108 48,108 108,48" fill="#E9D5FF"/>
          <line x1="0" y1="60" x2="60" y2="0" stroke="#17150F" stroke-width="3.5"/>
          <line x1="48" y1="108" x2="108" y2="48" stroke="#17150F" stroke-width="3.5"/>
          <line x1="48" y1="0" x2="108" y2="60" stroke="#17150F" stroke-width="3.5"/>
          <line x1="0" y1="48" x2="60" y2="108" stroke="#17150F" stroke-width="3.5"/>
        </g>
        <circle cx="54" cy="54" r="19" fill="#FC4C02" stroke="#17150F" stroke-width="3.5"/>
      </g>
      <!-- Pill Title -->
      <rect x="22" y="142" width="166" height="44" rx="22" fill="#FFFFFF" stroke="#17150F" stroke-width="4"/>
      <text x="105" y="171" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="24" font-weight="900" fill="#17150F">The Archivist</text>
      <text x="120" y="216" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.5" font-weight="700" letter-spacing="0.8" fill="#17150F">EVERY MEMORY MATTERS</text>
    </svg>`,
  },

  /* 12 — Bonus Gold Foil Lifetime Totals (Free Die-Cut Gold Heraldic Shield) */
  '12-lifetime-totals': {
    shape: 'free',
    accent: '#FACC15',
    badge: { text: 'Bonus', cls: 'gold' },
    front: `<svg viewBox="0 0 260 295" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="gold-sh" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF08A"/>
          <stop offset="45%" stop-color="#FFD21F"/>
          <stop offset="100%" stop-color="#EAB308"/>
        </linearGradient>
      </defs>
      <!-- Crisp Solid White Vinyl Outer Contour -->
      <g fill="#fff" stroke="#fff" stroke-linejoin="round">
        <path d="M36 28 H224 Q236 28 236 42 V188 Q236 238 130 276 Q24 238 24 188 V42 Q24 28 36 28 Z" stroke-width="24"/>
        <path d="M30 62 Q30 82 10 82 Q30 82 30 102 Q30 82 50 82 Q30 82 30 62 Z" stroke-width="14"/>
        <path d="M236 106 Q236 126 216 126 Q236 126 236 146 Q236 126 256 126 Q236 126 236 106 Z" stroke-width="14"/>
      </g>
      <!-- Gold Shield Body -->
      <path d="M36 28 H224 Q236 28 236 42 V188 Q236 238 130 276 Q24 238 24 188 V42 Q24 28 36 28 Z"
        fill="url(#gold-sh)" stroke="#17150F" stroke-width="5.5" stroke-linejoin="round"/>
      <!-- Diagonal metallic highlight -->
      <path d="M34 94 L106 28 H148 L34 134 Z" fill="rgba(255,255,255,0.42)"/>
      <!-- Top Black Pill -->
      <rect x="64" y="42" width="132" height="26" rx="13" fill="#17150F"/>
      <text x="130" y="59" text-anchor="middle" font-family="Geist Mono,monospace" font-size="11" font-weight="700" letter-spacing="0.8" fill="#FFD84D">LIFETIME GOLD</text>
      <text x="130" y="92" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="19" font-weight="800" fill="#17150F">Ar Razy · Since 2024</text>
      <!-- Two Gold Stat Boxes -->
      <rect x="44" y="106" width="172" height="58" rx="14" fill="#FFF2A6" stroke="#17150F" stroke-width="3.8"/>
      <text x="130" y="126" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="700" fill="#524E46">LIFETIME DISTANCE</text>
      <text x="130" y="155" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="31" font-weight="900" fill="#17150F">5,175 km</text>

      <rect x="44" y="174" width="81" height="48" rx="12" fill="#FFF2A6" stroke="#17150F" stroke-width="3.5"/>
      <text x="84" y="191" text-anchor="middle" font-family="Geist Mono,monospace" font-size="8.5" font-weight="700" fill="#524E46">ACTIVITIES</text>
      <text x="84" y="213" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="21" font-weight="900" fill="#17150F">389</text>

      <rect x="135" y="174" width="81" height="48" rx="12" fill="#FFF2A6" stroke="#17150F" stroke-width="3.5"/>
      <text x="175" y="191" text-anchor="middle" font-family="Geist Mono,monospace" font-size="8.5" font-weight="700" fill="#524E46">ELEVATION</text>
      <text x="175" y="213" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="19" font-weight="900" fill="#17150F">42.6 km</text>

      <text x="130" y="246" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.5" font-weight="800" letter-spacing="0.6" fill="#17150F">542 KUDOS GIVEN</text>
      <!-- Crisp White Sparkles -->
      <path d="M30 62 Q30 82 10 82 Q30 82 30 102 Q30 82 50 82 Q30 82 30 62 Z" fill="#FFFFFF" stroke="#17150F" stroke-width="3"/>
      <path d="M236 106 Q236 126 216 126 Q236 126 236 146 Q236 126 256 126 Q236 126 236 106 Z" fill="#FFFFFF" stroke="#17150F" stroke-width="3"/>
    </svg>`,
    back: `<svg viewBox="0 0 260 295" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="#f3efe6" stroke="#f3efe6" stroke-linejoin="round">
        <path d="M36 28 H224 Q236 28 236 42 V188 Q236 238 130 276 Q24 238 24 188 V42 Q24 28 36 28 Z" stroke-width="24"/>
        <path d="M30 62 Q30 82 10 82 Q30 82 30 102 Q30 82 50 82 Q30 82 30 62 Z" stroke-width="14"/>
        <path d="M236 106 Q236 126 216 126 Q236 126 236 146 Q236 126 256 126 Q236 126 236 106 Z" stroke-width="14"/>
      </g>
    </svg>`,
  },
};

/* Crisp Mini Icon & Word Stickers (matching art.js solid white outer stroke + #17150F ink stroke) */
export const MINI_ART = {
  sparkle: {
    size: 50,
    front: `<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 4 Q18 18 4 18 Q18 18 18 32 Q18 18 32 18 Q18 18 18 4 Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
      <path d="M18 4 Q18 18 4 18 Q18 18 18 32 Q18 18 32 18 Q18 18 18 4 Z" fill="#E9D5FF" stroke="#17150F" stroke-width="1.8" stroke-linejoin="round"/>
    </svg>`,
    back: `<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 4 Q18 18 4 18 Q18 18 18 32 Q18 18 32 18 Q18 18 18 4 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="7" stroke-linejoin="round"/>
    </svg>`,
  },
  coffee: {
    size: 56,
    front: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="#fff" stroke="#fff" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M23 5 L20 13 M11 13 H29 L26.5 34 H13.5 Z"/>
      </g>
      <path d="M23 5 L20 13" fill="none" stroke="#17150F" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M11 13 H29 L26.5 34 H13.5 Z" fill="#FDE68A" stroke="#17150F" stroke-width="2" stroke-linejoin="round"/>
      <path d="M12.5 21 H27.5 L26.5 34 H13.5 Z" fill="#92400E"/>
      <rect x="9.5" y="11" width="21" height="4.5" rx="2.2" fill="#FFFFFF" stroke="#17150F" stroke-width="1.8"/>
      <rect x="15" y="23" width="4" height="4" rx="1" fill="#FDE68A" opacity="0.85"/>
      <rect x="21" y="25" width="4" height="4" rx="1" fill="#FDE68A" opacity="0.85"/>
    </svg>`,
    back: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M23 5 L20 13 M11 13 H29 L26.5 34 H13.5 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round"/>
    </svg>`,
  },
  kudos: {
    size: 52,
    front: `<svg viewBox="-2.6 -2.6 21.2 21.2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" d="m14.625 10.9609v-1.4609l.2747-.33836c.2805-.34559.4336-.77715.4336-1.22227 0-1.0711-.8683-1.93939-1.9394-1.93939h-4.79385l.49554-4.05497c.12633-1.033752-.68034-1.94501-1.72178-1.94501-.22753 0-.43391.133439-.52727.340927l-2.49985 5.555253c-.0419.09311-.10463.17535-.18334.24038l-2.92129 2.41344c-.1533.12664-.24206.31511-.24206.51395v3.60265c0 .7364.59695 1.3334 1.33333 1.3334h1.46766l1.16294.7758c.2191.1462.47658.2242.73996.2242h6.17111c1.1736 0 2.125-.9514 2.125-2.125v-.395l.1118-.1306c.3312-.3868.5132-.8793.5132-1.3885z"/>
      <path fill="#FC5200" d="m14.625 10.9609v-1.4609l.2747-.33836c.2805-.34559.4336-.77715.4336-1.22227 0-1.0711-.8683-1.93939-1.9394-1.93939h-4.79385l.49554-4.05497c.12633-1.033752-.68034-1.94501-1.72178-1.94501-.22753 0-.43391.133439-.52727.340927l-2.49985 5.555253c-.0419.09311-.10463.17535-.18334.24038l-2.92129 2.41344c-.1533.12664-.24206.31511-.24206.51395v3.60265c0 .7364.59695 1.3334 1.33333 1.3334h1.46766l1.16294.7758c.2191.1462.47658.2242.73996.2242h6.17111c1.1736 0 2.125-.9514 2.125-2.125v-.395l.1118-.1306c.3312-.3868.5132-.8793.5132-1.3885z"/>
    </svg>`,
    back: `<svg viewBox="-2.6 -2.6 21.2 21.2" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path fill="#f3efe6" stroke="#f3efe6" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" d="m14.625 10.9609v-1.4609l.2747-.33836c.2805-.34559.4336-.77715.4336-1.22227 0-1.0711-.8683-1.93939-1.9394-1.93939h-4.79385l.49554-4.05497c.12633-1.033752-.68034-1.94501-1.72178-1.94501-.22753 0-.43391.133439-.52727.340927l-2.49985 5.555253c-.0419.09311-.10463.17535-.18334.24038l-2.92129 2.41344c-.1533.12664-.24206.31511-.24206.51395v3.60265c0 .7364.59695 1.3334 1.33333 1.3334h1.46766l1.16294.7758c.2191.1462.47658.2242.73996.2242h6.17111c1.1736 0 2.125-.9514 2.125-2.125v-.395l.1118-.1306c.3312-.3868.5132-.8793.5132-1.3885z"/>
    </svg>`,
  },
  strava: {
    size: 62,
    front: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-4 64 64)">
        <rect x="22" y="22" width="84" height="84" rx="16" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <rect x="22" y="22" width="84" height="84" rx="16" fill="#F25422" stroke="#141410" stroke-width="6.5" stroke-linejoin="round"/>
        <path d="M33 45 L33 37 C33 34.5 35 33 37.5 33 L49 33" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M59 35 L78 72 H67 L59 56.5 L51 72 H40 Z" fill="#FFFFFF"/>
        <path d="M72.5 96 L59 72 H67.5 L72.5 81.5 L77.5 72 H86 Z" fill="#FFFFFF" fill-opacity="0.6"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-4 64 64)">
        <rect x="22" y="22" width="84" height="84" rx="16" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  yisLogo: {
    size: 146,
    word: true,
    front: `<svg viewBox="0 0 420 290" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Crisp Solid White Die-Cut Vinyl Contour -->
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-linejoin="round" stroke-linecap="round">
        <rect x="52" y="32" width="136" height="46" rx="22" stroke-width="34"/>
        <rect x="50" y="76" width="222" height="60" rx="22" stroke-width="34"/>
        <path d="M294 34 C308 58 312 72 308 82 C317 76 322 65 324 56 C336 74 338 108 320 124 C304 137 278 134 268 118 C258 102 266 80 278 65 C286 55 292 44 294 34 Z" stroke-width="38"/>
        <path d="M40 100 Q40 116 24 116 Q40 116 40 132 Q40 116 56 116 Q40 116 40 100 Z" stroke-width="28"/>
        <path d="M26 130 Q26 142 14 142 Q26 142 26 154 Q26 142 38 142 Q26 142 26 130 Z" stroke-width="24"/>
        <rect x="34" y="132" width="356" height="92" rx="34" stroke-width="36"/>
        <rect x="280" y="210" width="106" height="40" rx="20" stroke-width="34"/>
      </g>

      <!-- Authentic STRAVA Geometric Wordmark (traced 1:1 from official mark) -->
      <g fill="#17150F" transform="translate(57 39) scale(0.425)">
        <path d="M26 1 C35.5 1 43.5 3.8 50 8.5 L41 20.5 C35.5 16.8 30.2 15 25 15 C22 15 20.5 16.1 20.5 17.6 C20.5 19.4 22.5 20.6 28 21.8 C42 24.6 51 29.5 51 39.2 C51 50.5 41 56.5 26.5 56.5 C16 56.5 6 53 0.5 47 L9.5 36.5 C15.5 40.8 21.5 42.5 26.5 42.5 C30.5 42.5 33 41.2 33 39.2 C33 37.2 30.5 36 24.5 34.7 C11 31.8 2.5 27 2.5 17.6 C2.5 6.8 12.5 1 26 1 Z"/>
        <path d="M53 2 H103 V17 H86.5 V55.5 H69.5 V17 H53 Z"/>
        <path fill-rule="evenodd" d="M108 2 H136 C150.5 2 158.5 9.5 158.5 21.2 C158.5 29.2 154.5 35 147 37.5 L158.5 55.5 H139 L129.5 39.5 H125.5 V55.5 H108 Z M125.5 16.5 V27.5 H135 C139.2 27.5 140.5 25 140.5 22 C140.5 19 139.2 16.5 135 16.5 Z"/>
        <path d="M185.5 0 L214 55.5 H195 L185.5 35.5 L175.5 55.5 H157 Z"/>
        <path d="M199.5 2 H218.5 L228 21.5 L237.5 2 H256.5 L228 57 Z"/>
        <path d="M270.5 0 L299.5 55.5 H280 L270.5 35.5 L261 55.5 H242 Z"/>
      </g>

      <!-- YEAR IN Clean Geometric Text -->
      <text x="56" y="124" font-family="Geist,system-ui,sans-serif" font-size="52" font-weight="500" letter-spacing="1.5" fill="#17150F">YEAR IN</text>

      <!-- Twin 4-Point Black Sparkles -->
      <path d="M40 99 Q40 116 23 116 Q40 116 40 133 Q40 116 57 116 Q40 116 40 99 Z" fill="#17150F"/>
      <path d="M26 130 Q26 142 14 142 Q26 142 26 154 Q26 142 38 142 Q26 142 26 130 Z" fill="#17150F"/>

      <!-- Bold Strava-Orange Flame with Crisp Ink Outline -->
      <path d="M294 34 C308 58 312 72 308 82 C317 76 322 65 324 56 C336 74 338 108 320 124 C304 137 278 134 268 118 C258 102 266 80 278 65 C286 55 292 44 294 34 Z"
        fill="#FC4C02" stroke="#17150F" stroke-width="4" stroke-linejoin="round"/>

      <!-- Chunky Italic SPORT with Hard Offset Ink Shadow -->
      <g transform="skewX(-7) translate(16 0)">
        <text x="35" y="220" font-family="Gabarito,system-ui,sans-serif" font-size="112" font-weight="900" letter-spacing="-2.5" fill="#17150F">SPORT</text>
        <text x="30" y="215" font-family="Gabarito,system-ui,sans-serif" font-size="112" font-weight="900" letter-spacing="-2.5" fill="#FC4C02" stroke="#17150F" stroke-width="7.5" paint-order="stroke fill" stroke-linejoin="round">SPORT</text>
      </g>

      <!-- Bottom-Right 2026 White Pill -->
      <rect x="280" y="210" width="106" height="40" rx="20" fill="#FFFFFF" stroke="#17150F" stroke-width="4"/>
      <text x="333" y="238" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="25" font-weight="900" letter-spacing="0.8" fill="#17150F">2026</text>
    </svg>`,
    back: `<svg viewBox="0 0 420 290" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="#f3efe6" stroke="#f3efe6" stroke-linejoin="round" stroke-linecap="round">
        <rect x="52" y="32" width="136" height="46" rx="22" stroke-width="34"/>
        <rect x="50" y="76" width="222" height="60" rx="22" stroke-width="34"/>
        <path d="M294 34 C308 58 312 72 308 82 C317 76 322 65 324 56 C336 74 338 108 320 124 C304 137 278 134 268 118 C258 102 266 80 278 65 C286 55 292 44 294 34 Z" stroke-width="38"/>
        <path d="M40 100 Q40 116 24 116 Q40 116 40 132 Q40 116 56 116 Q40 116 40 100 Z" stroke-width="28"/>
        <path d="M26 130 Q26 142 14 142 Q26 142 26 154 Q26 142 38 142 Q26 142 26 130 Z" stroke-width="24"/>
        <rect x="34" y="132" width="356" height="92" rx="34" stroke-width="36"/>
        <rect x="280" y="210" width="106" height="40" rx="20" stroke-width="34"/>
      </g>
    </svg>`,
  },
  climb: {
    size: 56,
    front: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 31 L16 11 L23 22 L28 15 L35 31 Z" fill="#fff" stroke="#fff" stroke-width="7.5" stroke-linejoin="round"/>
      <path d="M5 31 L16 11 L23 22 L28 15 L35 31 Z" fill="#34D399" stroke="#17150F" stroke-width="2" stroke-linejoin="round"/>
      <path d="M12.5 17.5 L16 11 L19.5 16.5 L16 18 Z" fill="#FFFFFF"/>
    </svg>`,
    back: `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 31 L16 11 L23 22 L28 15 L35 31 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="7.5" stroke-linejoin="round"/>
    </svg>`,
  },
  streakWord: {
    size: 112,
    word: true,
    front: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 12 C69 12 73 20 82 18 C91 16 98 24 96 33 C94 42 104 46 104 56 C104 66 96 70 98 79 C100 88 92 96 83 94 C74 92 70 104 60 104 C50 104 46 92 37 94 C28 96 20 88 22 79 C24 70 16 66 16 56 C16 46 26 42 24 33 C22 24 29 16 38 18 C47 20 51 12 60 12 Z"
        fill="#fff" stroke="#fff" stroke-width="11" stroke-linejoin="round"/>
      <path d="M60 12 C69 12 73 20 82 18 C91 16 98 24 96 33 C94 42 104 46 104 56 C104 66 96 70 98 79 C100 88 92 96 83 94 C74 92 70 104 60 104 C50 104 46 92 37 94 C28 96 20 88 22 79 C24 70 16 66 16 56 C16 46 26 42 24 33 C22 24 29 16 38 18 C47 20 51 12 60 12 Z"
        fill="#FF9EC0" stroke="#17150F" stroke-width="2.6" stroke-linejoin="round"/>
      <text x="60" y="54" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="24" font-weight="900" fill="#17150F">79W</text>
      <text x="60" y="73" text-anchor="middle" font-family="Geist Mono,monospace" font-size="11.5" font-weight="800" letter-spacing="0.8" fill="#17150F">STREAK</text>
    </svg>`,
    back: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 12 C69 12 73 20 82 18 C91 16 98 24 96 33 C94 42 104 46 104 56 C104 66 96 70 98 79 C100 88 92 96 83 94 C74 92 70 104 60 104 C50 104 46 92 37 94 C28 96 20 88 22 79 C24 70 16 66 16 56 C16 46 26 42 24 33 C22 24 29 16 38 18 C47 20 51 12 60 12 Z"
        fill="#f3efe6" stroke="#f3efe6" stroke-width="11" stroke-linejoin="round"/>
    </svg>`,
  },
  soloTag: {
    size: 122,
    word: true,
    front: `<svg viewBox="0 0 136 86" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M26 14 H122 Q126 14 126 18 V68 Q126 72 122 72 H26 L10 43 Z"
        fill="#fff" stroke="#fff" stroke-width="11" stroke-linejoin="round"/>
      <path d="M26 14 H122 Q126 14 126 18 V68 Q126 72 122 72 H26 L10 43 Z"
        fill="#2F6BFF" stroke="#17150F" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="24" cy="43" r="5" fill="#fff" stroke="#17150F" stroke-width="2.2"/>
      <text x="77" y="42" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">Solo Raya</text>
      <text x="77" y="58" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9" font-weight="700" letter-spacing="1.2" fill="#FFD84D">CLIMBS &amp; LOOPS</text>
    </svg>`,
    back: `<svg viewBox="0 0 136 86" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M26 14 H122 Q126 14 126 18 V68 Q126 72 122 72 H26 L10 43 Z"
        fill="#f3efe6" stroke="#f3efe6" stroke-width="11" stroke-linejoin="round"/>
    </svg>`,
  },
  coffeeSeal: {
    size: 106,
    word: true,
    front: `<svg viewBox="0 0 116 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="58" cy="58" r="46" fill="#fff" stroke="#fff" stroke-width="11"/>
      <circle cx="58" cy="58" r="46" fill="#FFE9BF" stroke="#17150F" stroke-width="2.6"/>
      <circle cx="58" cy="58" r="39" fill="none" stroke="#17150F" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.5"/>
      <text x="58" y="44" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="800" letter-spacing="0.8" fill="#17150F">ICED</text>
      <text x="58" y="65" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="22" font-weight="900" fill="#FC4C02">COFFEE</text>
      <text x="58" y="81" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="800" letter-spacing="0.8" fill="#17150F">AFTER RIDE</text>
    </svg>`,
    back: `<svg viewBox="0 0 116 116" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="58" cy="58" r="46" fill="#f3efe6" stroke="#f3efe6" stroke-width="11"/>
    </svg>`,
  },
};
