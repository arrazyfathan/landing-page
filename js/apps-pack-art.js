/* ==========================================================================
   Apps & Products Pack — 11 Pure App-Icon Vinyl Stickers (Zero Labels, Zero Rare/Bonus)
   + Pure Silhouette Die-Cut Platform/Language Minis + Creative Retro App-Window Logo
   ========================================================================== */

function buildPureAppIcon({ iconHref, bg = '#FFFFFF', pad = 0, clipId }) {
  const s = 240 - pad * 2;
  return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${clipId}"><rect x="0" y="0" width="240" height="240" rx="54"/></clipPath>
    </defs>
    <g clip-path="url(#${clipId})">
      <rect width="240" height="240" fill="${bg}"/>
      <image href="${iconHref}" x="${pad}" y="${pad}" width="${s}" height="${s}" preserveAspectRatio="xMidYMid ${pad === 0 ? 'slice' : 'meet'}"/>
      <!-- Subtle tactile app-icon top sheen -->
      <path d="M0 0 H240 V76 Q120 104 0 76 Z" fill="rgba(255,255,255,0.09)"/>
    </g>
  </svg>`;
}

/* Refined Editorial Studio Lockup for Apps & Products — symmetric die-cut white vinyl border */
export const APPS_PACK_LOGO_SVG = `<svg viewBox="0 0 444 216" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g transform="rotate(-2 222 108)">
    <!-- Exact Symmetric Die-Cut White Vinyl Contour (mirrors exact text & circle geometry) -->
    <g fill="#FFFFFF" stroke="#FFFFFF" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill">
      <rect x="68" y="84" width="308" height="44" rx="18"/>
      <text x="64" y="98" font-family="Gabarito,system-ui,sans-serif" font-size="90" font-weight="900" letter-spacing="-2" stroke-width="36">APPS</text>
      <text x="70" y="104" font-family="Gabarito,system-ui,sans-serif" font-size="90" font-weight="900" letter-spacing="-2" stroke-width="36">APPS</text>
      <circle cx="344" cy="68" r="35" stroke-width="36"/>
      <circle cx="347" cy="71" r="36" stroke-width="36"/>
      <text x="222" y="172" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="82" font-weight="900" letter-spacing="-2" stroke-width="36">PRODUCTS</text>
      <text x="228" y="178" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="82" font-weight="900" letter-spacing="-2" stroke-width="36">PRODUCTS</text>
    </g>

    <!-- Bold APPS Extruded Display Type -->
    <text x="70" y="104" font-family="Gabarito,system-ui,sans-serif" font-size="90" font-weight="900" letter-spacing="-2" fill="#17150F">APPS</text>
    <text x="64" y="98" font-family="Gabarito,system-ui,sans-serif" font-size="90" font-weight="900" letter-spacing="-2" fill="#FFD43B" stroke="#17150F" stroke-width="7.5" paint-order="stroke fill" stroke-linejoin="round">APPS</text>

    <!-- Symmetrically Aligned 2x2 App-Dock Emblem Circle -->
    <g transform="translate(307 31)">
      <circle cx="40" cy="40" r="36" fill="#17150F"/>
      <circle cx="37" cy="37" r="35" fill="#1D4ED8" stroke="#17150F" stroke-width="5"/>
      <rect x="19" y="19" width="14" height="14" rx="4" fill="#FFD43B" stroke="#17150F" stroke-width="2.5"/>
      <rect x="40" y="19" width="14" height="14" rx="4" fill="#FFFDF7" stroke="#17150F" stroke-width="2.5"/>
      <rect x="19" y="40" width="14" height="14" rx="4" fill="#FFFDF7" stroke="#17150F" stroke-width="2.5"/>
      <circle cx="47" cy="47" r="7" fill="#3ED682" stroke="#17150F" stroke-width="2.5"/>
    </g>

    <!-- Chunky PRODUCTS Display Type with Hard Offset Ink Shadow -->
    <text x="228" y="178" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="82" font-weight="900" letter-spacing="-2" fill="#17150F">PRODUCTS</text>
    <text x="222" y="172" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="82" font-weight="900" letter-spacing="-2" fill="#FFFDF7" stroke="#17150F" stroke-width="7.5" paint-order="stroke fill" stroke-linejoin="round">PRODUCTS</text>
  </g>
</svg>`;

/* 11 Pure App-Icon Vinyl Stickers — ZERO text labels, ZERO Rare/Bonus badges */
export const APPS_STICKER_ART = {
  'app-jaklingko': {
    shape: 'square',
    accent: '#0EA5E9',
    front: buildPureAppIcon({ iconHref: '/assets/icons/products/jaklingko.webp', bg: '#FFFFFF', pad: 22, clipId: 'pure-jak' }),
  },
  'app-pocketrig': {
    shape: 'square',
    accent: '#6366F1',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/pocketrig.svg', bg: '#141418', pad: 0, clipId: 'pure-pocketrig' }),
  },
  'app-obscurenv': {
    shape: 'square',
    accent: '#10B981',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/obscurenv.svg', bg: '#FFFFFF', pad: 24, clipId: 'pure-obs' }),
  },
  'app-hiigeek': {
    shape: 'square',
    accent: '#F59E0B',
    front: buildPureAppIcon({ iconHref: '/assets/icons/products/hiigeek.webp', bg: '#FFFFFF', pad: 22, clipId: 'pure-hii' }),
  },
  'app-kosmo': {
    shape: 'square',
    accent: '#2563EB',
    front: buildPureAppIcon({ iconHref: '/assets/icons/products/kosmo.webp', bg: '#FFFFFF', pad: 22, clipId: 'pure-kosmo' }),
  },
  'app-gtr-click': {
    shape: 'square',
    accent: '#EF4444',
    front: buildPureAppIcon({ iconHref: '/assets/icons/products/gtr-click.webp', bg: '#FFFFFF', pad: 0, clipId: 'pure-gtr' }),
  },
  'app-tudu': {
    shape: 'square',
    accent: '#8B5CF6',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/tudu.png', bg: '#FFFFFF', pad: 0, clipId: 'pure-tudu' }),
  },
  'app-kbbi': {
    shape: 'square',
    accent: '#14B8A6',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/kbbi.svg', bg: '#303E9F', pad: 0, clipId: 'pure-kbbi' }),
  },
  'app-lerun': {
    shape: 'square',
    accent: '#FB923C',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/lerun.svg', bg: '#111111', pad: 0, clipId: 'pure-lerun' }),
  },
  'app-newsapp': {
    shape: 'square',
    accent: '#0284C7',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/newsapp.png', bg: '#FFFFFF', pad: 22, clipId: 'pure-news' }),
  },
  'app-moviequ': {
    shape: 'square',
    accent: '#EC4899',
    front: buildPureAppIcon({ iconHref: '/assets/icons/projects/moviequ.png', bg: '#FFFFFF', pad: 0, clipId: 'pure-moviequ' }),
  },
};

/* Pure Silhouette Die-Cut Programming Language & Platform Minis (ZERO rectangle boxes!) */
export const APPS_MINI_ART = {
  kotlin: {
    size: 58,
    front: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="mini-kotlin-g" x1="24" y1="104" x2="104" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#7F52FF"/>
          <stop offset="52%" stop-color="#C711E1"/>
          <stop offset="100%" stop-color="#F2485C"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-4 64 64)">
        <path d="M 24 24 L 104 24 L 64 64 L 104 104 L 24 104 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 24 24 L 104 24 L 64 64 L 104 104 L 24 104 Z" fill="url(#mini-kotlin-g)" stroke="#141410" stroke-width="6.2" stroke-linejoin="round"/>
        <line x1="35" y1="36" x2="35" y2="66" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-4 64 64)">
        <path d="M 24 24 L 104 24 L 64 64 L 104 104 L 24 104 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  compose: {
    size: 62,
    front: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-4 64 64)">
        <path d="M 64 20 L 102 42 L 102 86 L 64 108 L 26 86 L 26 42 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 64 20 L 102 42 L 64 64 L 26 42 Z" fill="#3ED682"/>
        <path d="M 26 42 L 64 64 L 64 108 L 26 86 Z" fill="#0B3246"/>
        <path d="M 102 42 L 102 86 L 64 108 L 64 64 Z" fill="#387BF6"/>
        <path d="M 64 34 L 90 49 L 64 64 L 38 49 Z" fill="#2CB569"/>
        <path d="M 38 49 L 64 64 L 64 94 L 38 79 Z" fill="#072130"/>
        <path d="M 90 49 L 90 79 L 64 94 L 64 64 Z" fill="#2960C7"/>
        <path d="M 64 45 L 80.5 54.5 L 80.5 73.5 L 64 83 L 47.5 73.5 L 47.5 54.5 Z" fill="#DDF2FF" stroke="#141410" stroke-width="4" stroke-linejoin="round"/>
        <path d="M 64 20 L 102 42 L 102 86 L 64 108 L 26 86 L 26 42 Z" fill="none" stroke="#141410" stroke-width="6.5" stroke-linejoin="round"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-4 64 64)">
        <path d="M 64 20 L 102 42 L 102 86 L 64 108 L 26 86 L 26 42 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  flutter: {
    size: 62,
    front: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-3 64 64)">
        <path d="M 70 20 L 98 20 L 44 74 L 30 60 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 70 62 L 98 62 L 75 85 L 98 108 L 70 108 L 47 85 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 70 20 L 98 20 L 44 74 L 30 60 Z" fill="#4CC3FF" stroke="#141410" stroke-width="6" stroke-linejoin="round"/>
        <line x1="74" y1="29" x2="45" y2="58" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="4" stroke-linecap="round"/>
        <path d="M 75 85 L 98 108 L 70 108 L 61 99 Z" fill="#1D4ED8"/>
        <path d="M 61 99 L 75 85 L 82 92 Z" fill="#1437A6"/>
        <path d="M 70 62 L 98 62 L 75 85 L 61 71 Z" fill="#4CC3FF"/>
        <path d="M 47 85 L 61 71 L 75 85 L 61 99 Z" fill="#2B62F6"/>
        <path d="M 70 62 L 98 62 L 75 85 L 98 108 L 70 108 L 47 85 Z" fill="none" stroke="#141410" stroke-width="6" stroke-linejoin="round"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-3 64 64)">
        <path d="M 70 20 L 98 20 L 44 74 L 30 60 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 70 62 L 98 62 L 75 85 L 98 108 L 70 108 L 47 85 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  android: {
    size: 62,
    front: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-5 64 66)">
        <line x1="45" y1="54" x2="33" y2="33" stroke="#FFFFFF" stroke-width="25" stroke-linecap="round"/>
        <line x1="83" y1="54" x2="95" y2="33" stroke="#FFFFFF" stroke-width="25" stroke-linecap="round"/>
        <path d="M 19 95 A 45 43 0 0 1 109 95 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="19" stroke-linejoin="round"/>
        <line x1="45" y1="54" x2="33" y2="33" stroke="#141410" stroke-width="14.5" stroke-linecap="round"/>
        <line x1="83" y1="54" x2="95" y2="33" stroke="#141410" stroke-width="14.5" stroke-linecap="round"/>
        <line x1="45" y1="54" x2="33" y2="33" stroke="#3ED682" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="83" y1="54" x2="95" y2="33" stroke="#3ED682" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 19 95 A 45 43 0 0 1 109 95 Z" fill="#3ED682" stroke="#141410" stroke-width="6.5" stroke-linejoin="round"/>
        <path d="M 37 67 A 33 31 0 0 1 58 58" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="45" cy="79" r="5.3" fill="#FFFFFF" stroke="#141410" stroke-width="3.2"/>
        <circle cx="83" cy="79" r="5.3" fill="#FFFFFF" stroke="#141410" stroke-width="3.2"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-5 64 66)">
        <line x1="45" y1="54" x2="33" y2="33" stroke="#f3efe6" stroke-width="25" stroke-linecap="round"/>
        <line x1="83" y1="54" x2="95" y2="33" stroke="#f3efe6" stroke-width="25" stroke-linecap="round"/>
        <path d="M 19 95 A 45 43 0 0 1 109 95 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="19" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  apple: {
    size: 62,
    front: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(5 64 64)">
        <path d="M 63 42 C 62 31 69 22 80 21 C 81 32 74 42 63 42 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 64 49 C 56 49 51 43 43 43 C 31 43 24 54 25 70 C 26 88 37 106 47 106 C 53 106 57 102 64 102 C 71 102 75 106 81 106 C 89 106 96 96 100 86 C 90 83 84 75 84 66 C 84 57 90 50 96 48 C 91 44 85 43 80 43 C 73 43 69 49 64 49 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 63 42 C 62 31 69 22 80 21 C 81 32 74 42 63 42 Z" fill="#1C1C18" stroke="#141410" stroke-width="5" stroke-linejoin="round"/>
        <path d="M 64 49 C 56 49 51 43 43 43 C 31 43 24 54 25 70 C 26 88 37 106 47 106 C 53 106 57 102 64 102 C 71 102 75 106 81 106 C 89 106 96 96 100 86 C 90 83 84 75 84 66 C 84 57 90 50 96 48 C 91 44 85 43 80 43 C 73 43 69 49 64 49 Z" fill="#1C1C18" stroke="#141410" stroke-width="5.5" stroke-linejoin="round"/>
        <path d="M 35 67 C 35 58 40 53 46 52" fill="none" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(5 64 64)">
        <path d="M 63 42 C 62 31 69 22 80 21 C 81 32 74 42 63 42 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
        <path d="M 64 49 C 56 49 51 43 43 43 C 31 43 24 54 25 70 C 26 88 37 106 47 106 C 53 106 57 102 64 102 C 71 102 75 106 81 106 C 89 106 96 96 100 86 C 90 83 84 75 84 66 C 84 57 90 50 96 48 C 91 44 85 43 80 43 C 73 43 69 49 64 49 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="18" stroke-linejoin="round"/>
      </g>
    </svg>`,
  },
  shippedSeal: {
    size: 96,
    word: true,
    front: `<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="55" cy="55" r="46" fill="#fff" stroke="#fff" stroke-width="11"/>
      <circle cx="55" cy="55" r="46" fill="#DBEAFE" stroke="#17150F" stroke-width="3.2"/>
      <circle cx="55" cy="55" r="39" fill="none" stroke="#17150F" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="55" y="42" text-anchor="middle" font-family="Geist Mono,monospace" font-size="8.5" font-weight="800" letter-spacing="1.2" fill="#17150F">PLAY &amp; APP</text>
      <text x="55" y="62" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="20" font-weight="900" fill="#2563EB">SHIPPED</text>
      <text x="55" y="77" text-anchor="middle" font-family="Geist Mono,monospace" font-size="8.2" font-weight="700" letter-spacing="1" fill="#17150F">ZERO CRASH</text>
    </svg>`,
    back: `<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="55" cy="55" r="46" fill="#f3efe6" stroke="#f3efe6" stroke-width="11"/>
    </svg>`,
  },
  yearsWord: {
    size: 94,
    word: true,
    front: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 8 Q72 8 78 18 Q90 14 96 26 Q108 32 106 46 Q116 58 108 70 Q112 84 100 92 Q96 106 82 106 Q72 116 60 110 Q48 116 38 106 Q24 106 20 92 Q8 84 12 70 Q4 58 14 46 Q12 32 24 26 Q30 14 42 18 Q48 8 60 8 Z"
        fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
      <path d="M60 8 Q72 8 78 18 Q90 14 96 26 Q108 32 106 46 Q116 58 108 70 Q112 84 100 92 Q96 106 82 106 Q72 116 60 110 Q48 116 38 106 Q24 106 20 92 Q8 84 12 70 Q4 58 14 46 Q12 32 24 26 Q30 14 42 18 Q48 8 60 8 Z"
        fill="#FDE047" stroke="#17150F" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="60" y="59" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="28" font-weight="900" fill="#17150F">4+ YRS</text>
      <text x="60" y="76" text-anchor="middle" font-family="Geist Mono,monospace" font-size="11" font-weight="800" letter-spacing="1.2" fill="#17150F">MOBILE</text>
    </svg>`,
    back: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M60 8 Q72 8 78 18 Q90 14 96 26 Q108 32 106 46 Q116 58 108 70 Q112 84 100 92 Q96 106 82 106 Q72 116 60 110 Q48 116 38 106 Q24 106 20 92 Q8 84 12 70 Q4 58 14 46 Q12 32 24 26 Q30 14 42 18 Q48 8 60 8 Z"
        fill="#f3efe6" stroke="#f3efe6" stroke-width="10" stroke-linejoin="round"/>
    </svg>`,
  },
  stackTag: {
    size: 118,
    word: true,
    front: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M34 12 H164 Q170 12 170 18 V78 Q170 84 164 84 H34 L12 48 Z" fill="#fff" stroke="#fff" stroke-width="14" stroke-linejoin="round"/>
      <path d="M34 12 H164 Q170 12 170 18 V78 Q170 84 164 84 H34 L12 48 Z" fill="#2563EB" stroke="#17150F" stroke-width="3.6" stroke-linejoin="round"/>
      <circle cx="30" cy="48" r="5" fill="#fff" stroke="#17150F" stroke-width="2.4"/>
      <text x="103" y="45" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="22" font-weight="900" fill="#FFFFFF">Kotlin · KMP</text>
      <text x="103" y="65" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.5" font-weight="700" letter-spacing="0.8" fill="#DBEAFE">ANDROID &amp; iOS</text>
    </svg>`,
    back: `<svg viewBox="0 0 180 96" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M34 12 H164 Q170 12 170 18 V78 Q170 84 164 84 H34 L12 48 Z" fill="#f3efe6" stroke="#f3efe6" stroke-width="14" stroke-linejoin="round"/>
    </svg>`,
  },
  appsLogo: {
    size: 156,
    word: true,
    front: APPS_PACK_LOGO_SVG,
    back: `<svg viewBox="0 0 444 216" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-2 222 108)" fill="#f3efe6" stroke="#f3efe6" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill">
        <rect x="68" y="84" width="308" height="44" rx="18"/>
        <text x="64" y="98" font-family="Gabarito,system-ui,sans-serif" font-size="90" font-weight="900" letter-spacing="-2" stroke-width="36">APPS</text>
        <text x="70" y="104" font-family="Gabarito,system-ui,sans-serif" font-size="90" font-weight="900" letter-spacing="-2" stroke-width="36">APPS</text>
        <circle cx="344" cy="68" r="35" stroke-width="36"/>
        <circle cx="347" cy="71" r="36" stroke-width="36"/>
        <text x="222" y="172" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="82" font-weight="900" letter-spacing="-2" stroke-width="36">PRODUCTS</text>
        <text x="228" y="178" text-anchor="middle" font-family="Gabarito,system-ui,sans-serif" font-size="82" font-weight="900" letter-spacing="-2" stroke-width="36">PRODUCTS</text>
      </g>
    </svg>`,
  },
};

export const APPS_MINI_LAYOUT = [
  { key: 'kotlin',      wide: [26, 39, -11],  narrow: [35, 29, -11] },
  { key: 'yearsWord',   wide: [50, 39, -5],   narrow: [65, 29, -5] },
  { key: 'compose',     wide: [73, 40, 9],    narrow: [34, 49, 9] },
  { key: 'stackTag',    wide: [12, 74, 6],    narrow: [66, 49, 6] },
  { key: 'flutter',     wide: [37, 66, -10],  narrow: [35, 69, -10] },
  { key: 'android',     wide: [63, 66, 8],    narrow: [66, 69, 8] },
  { key: 'shippedSeal', wide: [50, 15, -5],   narrow: [50, 14, -5] },
  { key: 'apple',       wide: [73, 12, 11],   narrow: [76, 13, 11] },
  { key: 'appsLogo',    wide: [28, 12, -4],   narrow: [28, 13, -4] },
];
