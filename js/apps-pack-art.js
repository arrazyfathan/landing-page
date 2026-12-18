/* ==========================================================================
   Apps & Products Pack — 12 Bespoke Zero-Glow Die-Cut Collector Stickers
   + 9 Peelable Dev Mini Stickers + APPS & PRODUCTS Header Logo SVG
   ========================================================================== */

function buildAppSquareCard({
  bg,
  panelBg = '#FFFFFF',
  kicker,
  kickerBg = '#17150F',
  kickerColor = '#FFFFFF',
  name,
  sub,
  iconHref,
  iconBg = '#FFFFFF',
  iconPad = 14,
  iconClipId,
}) {
  const ix = 68 + iconPad;
  const iy = 56 + iconPad;
  const is = 104 - iconPad * 2;
  return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="${iconClipId}"><rect x="68" y="56" width="104" height="104" rx="24"/></clipPath>
    </defs>
    <rect width="240" height="240" fill="${bg}"/>
    <rect x="12" y="12" width="216" height="216" rx="34" fill="${panelBg}" stroke="#17150F" stroke-width="3.5"/>
    <!-- Top Pill Kicker -->
    <rect x="46" y="22" width="148" height="24" rx="12" fill="${kickerBg}"/>
    <text x="120" y="38" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10.2" font-weight="800" letter-spacing="0.9" fill="${kickerColor}">${kicker}</text>
    <!-- Crisp Real App Icon Tile -->
    <rect x="68" y="56" width="104" height="104" rx="24" fill="${iconBg}" stroke="#17150F" stroke-width="3.5"/>
    <image href="${iconHref}" x="${ix}" y="${iy}" width="${is}" height="${is}" preserveAspectRatio="xMidYMid meet" clip-path="url(#${iconClipId})"/>
    <rect x="68" y="56" width="104" height="104" rx="24" fill="none" stroke="#17150F" stroke-width="3.5"/>
    <!-- App Name & Stack Sub-Label -->
    <text x="120" y="191" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="25" font-weight="900" letter-spacing="-0.4" fill="#17150F">${name}</text>
    <text x="120" y="211" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10" font-weight="700" letter-spacing="0.6" fill="#524E46">${sub}</text>
  </svg>`;
}

export const APPS_PACK_LOGO_SVG = `<svg viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <!-- Crisp Solid White Die-Cut Vinyl Contour -->
  <g fill="#FFFFFF" stroke="#FFFFFF" stroke-linejoin="round" stroke-linecap="round">
    <rect x="52" y="26" width="152" height="44" rx="22" stroke-width="34"/>
    <rect x="46" y="68" width="246" height="62" rx="24" stroke-width="34"/>
    <circle cx="332" cy="78" r="36" stroke-width="34"/>
    <path d="M36 96 Q36 112 20 112 Q36 112 36 128 Q36 112 52 112 Q36 112 36 96 Z" stroke-width="26"/>
    <rect x="30" y="126" width="364" height="86" rx="34" stroke-width="36"/>
    <rect x="260" y="198" width="132" height="40" rx="20" stroke-width="32"/>
  </g>

  <!-- AR RAZY Micro Wordmark -->
  <text x="58" y="55" font-family="Geist Mono,monospace" font-size="22" font-weight="800" letter-spacing="2.4" fill="#17150F">AR RAZY</text>

  <!-- APPS & Line -->
  <text x="54" y="114" font-family="Gabarito,sans-serif" font-size="56" font-weight="900" letter-spacing="-0.5" fill="#17150F">APPS &amp;</text>

  <!-- Left 4-Point Sparkle -->
  <path d="M36 96 Q36 112 20 112 Q36 112 36 128 Q36 112 52 112 Q36 112 36 96 Z" fill="#17150F"/>

  <!-- Blue Mobile Device Badge Emblem -->
  <g transform="translate(296 42)">
    <circle cx="36" cy="36" r="34" fill="#FFD43B" stroke="#17150F" stroke-width="4"/>
    <rect x="21" y="13" width="30" height="46" rx="7" fill="#2563EB" stroke="#17150F" stroke-width="3.5"/>
    <rect x="26" y="20" width="20" height="27" rx="3" fill="#FFFFFF"/>
    <circle cx="36" cy="53" r="2.6" fill="#FFD43B"/>
    <path d="M31 33 L35 37 L42 29" fill="none" stroke="#17150F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </g>

  <!-- Chunky Italic PRODUCTS with Hard Offset Ink Shadow -->
  <g transform="skewX(-6) translate(14 0)">
    <text x="27" y="205" font-family="Gabarito,sans-serif" font-size="84" font-weight="900" letter-spacing="-2.4" fill="#17150F">PRODUCTS</text>
    <text x="22" y="200" font-family="Gabarito,sans-serif" font-size="84" font-weight="900" letter-spacing="-2.4" fill="#2563EB" stroke="#17150F" stroke-width="7" paint-order="stroke fill" stroke-linejoin="round">PRODUCTS</text>
  </g>

  <!-- Bottom-Right ALL-TIME Pill -->
  <rect x="260" y="198" width="132" height="40" rx="20" fill="#FFD43B" stroke="#17150F" stroke-width="4"/>
  <text x="326" y="224" text-anchor="middle" font-family="Geist Mono,monospace" font-size="18.5" font-weight="800" letter-spacing="0.8" fill="#17150F">ALL-TIME</text>
</svg>`;

export const APPS_STICKER_ART = {
  /* 01 — JakLingko (Rare Holo Free Die-Cut Jakarta Transit Pass Ticket!) */
  'app-jaklingko': {
    shape: 'free',
    accent: '#0EA5E9',
    badge: { text: 'Rare', cls: 'rare' },
    front: `<svg viewBox="0 0 260 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="app-clip-jak"><rect x="76" y="76" width="108" height="108" rx="24"/></clipPath>
      </defs>
      <!-- Solid White Vinyl Contour (Notched Transit Ticket Silhouette) -->
      <g fill="#FFFFFF" stroke="#FFFFFF" stroke-linejoin="round">
        <path d="M36 28 H224 A16 16 0 0 1 240 44 V118 A16 16 0 0 0 240 150 V236 A16 16 0 0 1 224 252 H36 A16 16 0 0 1 20 236 V150 A16 16 0 0 0 20 118 V44 A16 16 0 0 1 36 28 Z" stroke-width="24"/>
      </g>
      <!-- Ticket Body -->
      <path d="M36 28 H224 A16 16 0 0 1 240 44 V118 A16 16 0 0 0 240 150 V236 A16 16 0 0 1 224 252 H36 A16 16 0 0 1 20 236 V150 A16 16 0 0 0 20 118 V44 A16 16 0 0 1 36 28 Z"
        fill="#E0F2FE" stroke="#17150F" stroke-width="5" stroke-linejoin="round"/>
      <!-- Blue Transit Top Band -->
      <path d="M36 28 H224 A16 16 0 0 1 240 44 V66 H20 V44 A16 16 0 0 1 36 28 Z" fill="#0284C7" stroke="#17150F" stroke-width="4.5"/>
      <text x="130" y="52" text-anchor="middle" font-family="Geist Mono,monospace" font-size="11.5" font-weight="800" letter-spacing="1.2" fill="#FFFFFF">JAKARTA TRANSIT</text>
      <!-- Perforated Ticket Seam -->
      <line x1="36" y1="134" x2="224" y2="134" stroke="#0284C7" stroke-width="2" stroke-dasharray="5 5" opacity="0.45"/>
      <!-- Real JakLingko Icon -->
      <rect x="76" y="76" width="108" height="108" rx="24" fill="#FFFFFF" stroke="#17150F" stroke-width="3.8"/>
      <image href="/assets/icons/products/jaklingko.webp" x="86" y="86" width="88" height="88" preserveAspectRatio="xMidYMid meet" clip-path="url(#app-clip-jak)"/>
      <rect x="76" y="76" width="108" height="108" rx="24" fill="none" stroke="#17150F" stroke-width="3.8"/>
      <!-- Name & Footer -->
      <text x="130" y="216" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="27" font-weight="900" fill="#17150F">JakLingko</text>
      <text x="130" y="236" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10" font-weight="800" letter-spacing="0.8" fill="#0369A1">MRT · LRT · TRANSJAKARTA</text>
    </svg>`,
    back: `<svg viewBox="0 0 260 280" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M36 28 H224 A16 16 0 0 1 240 44 V118 A16 16 0 0 0 240 150 V236 A16 16 0 0 1 224 252 H36 A16 16 0 0 1 20 236 V150 A16 16 0 0 0 20 118 V44 A16 16 0 0 1 36 28 Z"
        fill="#f3efe6" stroke="#f3efe6" stroke-width="24" stroke-linejoin="round"/>
    </svg>`,
  },

  /* 02 — PocketRig (Rare Holo Hardware Toggle Die-Cut Card) */
  'app-pocketrig': {
    shape: 'square',
    accent: '#6366F1',
    badge: { text: 'Rare', cls: 'rare' },
    front: buildAppSquareCard({
      bg: '#4F46E5',
      panelBg: '#EEF2FF',
      kicker: 'ANDROID DEVTOOL',
      kickerBg: '#17150F',
      kickerColor: '#A5B4FC',
      name: 'PocketRig',
      sub: 'COMPOSE · MVI · GLANCE',
      iconHref: '/assets/icons/projects/pocketrig.svg',
      iconBg: '#17150F',
      iconPad: 10,
      iconClipId: 'app-clip-pocketrig',
    }),
  },

  /* 03 — Obscurenv (Rare Holo Free Die-Cut Terminal Window Badge!) */
  'app-obscurenv': {
    shape: 'free',
    accent: '#10B981',
    badge: { text: 'Rare', cls: 'rare' },
    front: `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id="app-clip-obs"><rect x="78" y="76" width="104" height="104" rx="22"/></clipPath>
      </defs>
      <!-- Solid White Vinyl Contour -->
      <rect x="22" y="24" width="216" height="212" rx="26" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="24"/>
      <!-- Terminal Window Frame -->
      <rect x="22" y="24" width="216" height="212" rx="26" fill="#18181B" stroke="#17150F" stroke-width="5"/>
      <!-- Top Bar Dots -->
      <circle cx="48" cy="48" r="6" fill="#EF4444"/>
      <circle cx="67" cy="48" r="6" fill="#F59E0B"/>
      <circle cx="86" cy="48" r="6" fill="#10B981"/>
      <text x="214" y="52" text-anchor="end" font-family="Geist Mono,monospace" font-size="10.5" font-weight="700" fill="#A1A1AA">.env · GO</text>
      <line x1="24" y1="64" x2="236" y2="64" stroke="#3F3F46" stroke-width="2"/>
      <!-- Real Obscurenv Icon -->
      <rect x="78" y="76" width="104" height="104" rx="22" fill="#FFFFFF" stroke="#10B981" stroke-width="3.5"/>
      <image href="/assets/icons/projects/obscurenv.png" x="88" y="86" width="84" height="84" preserveAspectRatio="xMidYMid meet" clip-path="url(#app-clip-obs)"/>
      <!-- Label -->
      <text x="130" y="207" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="25" font-weight="900" fill="#FFFFFF">Obscurenv</text>
      <text x="130" y="224" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="700" letter-spacing="0.8" fill="#34D399">ZERO-KNOWLEDGE VAULT</text>
    </svg>`,
    back: `<svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="22" y="24" width="216" height="212" rx="26" fill="#f3efe6" stroke="#f3efe6" stroke-width="24"/>
    </svg>`,
  },

  /* 04 — HiiGeek (GIK UGM) */
  'app-hiigeek': {
    shape: 'square',
    accent: '#F59E0B',
    front: buildAppSquareCard({
      bg: '#F59E0B',
      panelBg: '#FFFBEB',
      kicker: 'PROD · GIK UGM',
      kickerBg: '#17150F',
      kickerColor: '#FDE68A',
      name: 'HiiGeek',
      sub: 'SUPER CREATIVE HUB',
      iconHref: '/assets/icons/products/hiigeek.webp',
      iconBg: '#FFFFFF',
      iconPad: 10,
      iconClipId: 'app-clip-hiigeek',
    }),
  },

  /* 05 — Kosmo (Kemkomdigi) */
  'app-kosmo': {
    shape: 'square',
    accent: '#2563EB',
    front: buildAppSquareCard({
      bg: '#1D4ED8',
      panelBg: '#EFF6FF',
      kicker: 'PROD · GOVTECH',
      kickerBg: '#1E3A8A',
      kickerColor: '#FFFFFF',
      name: 'Kosmo',
      sub: 'KEMKOMDIGI WORKSPACE',
      iconHref: '/assets/icons/products/kosmo.webp',
      iconBg: '#FFFFFF',
      iconPad: 10,
      iconClipId: 'app-clip-kosmo',
    }),
  },

  /* 06 — GTR Click */
  'app-gtr-click': {
    shape: 'square',
    accent: '#EF4444',
    front: buildAppSquareCard({
      bg: '#DC2626',
      panelBg: '#FEF2F2',
      kicker: 'PROD · ENTERPRISE',
      kickerBg: '#17150F',
      kickerColor: '#FFFFFF',
      name: 'GTR Click',
      sub: 'EMPLOYEE SELF-SERVICE',
      iconHref: '/assets/icons/products/gtr-click.webp',
      iconBg: '#FFFFFF',
      iconPad: 6,
      iconClipId: 'app-clip-gtr',
    }),
  },

  /* 07 — Tudu Journal (KMP) */
  'app-tudu': {
    shape: 'square',
    accent: '#8B5CF6',
    front: buildAppSquareCard({
      bg: '#7C3AED',
      panelBg: '#F5F3FF',
      kicker: 'OPEN SOURCE · KMP',
      kickerBg: '#4C1D95',
      kickerColor: '#FFFFFF',
      name: 'Tudu',
      sub: 'COMPOSE MULTIPLATFORM',
      iconHref: '/assets/icons/projects/tudu.png',
      iconBg: '#FFFFFF',
      iconPad: 6,
      iconClipId: 'app-clip-tudu',
    }),
  },

  /* 08 — KBBI */
  'app-kbbi': {
    shape: 'square',
    accent: '#14B8A6',
    front: buildAppSquareCard({
      bg: '#0D9488',
      panelBg: '#F0FDFA',
      kicker: 'AI DICTIONARY · KMP',
      kickerBg: '#134E4A',
      kickerColor: '#99F6E4',
      name: 'KBBI',
      sub: 'OFFLINE INDONESIAN',
      iconHref: '/assets/icons/projects/kbbi.png',
      iconBg: '#FFFFFF',
      iconPad: 6,
      iconClipId: 'app-clip-kbbi',
    }),
  },

  /* 09 — Lerun */
  'app-lerun': {
    shape: 'square',
    accent: '#FB923C',
    front: buildAppSquareCard({
      bg: '#EA580C',
      panelBg: '#FFF7ED',
      kicker: 'FITNESS · COMPOSE',
      kickerBg: '#17150F',
      kickerColor: '#FDBA74',
      name: 'Lerun',
      sub: 'MULTI-MODULE CLEAN',
      iconHref: '/assets/icons/projects/lerun.png',
      iconBg: '#FFFFFF',
      iconPad: 6,
      iconClipId: 'app-clip-lerun',
    }),
  },

  /* 10 — NewsApp */
  'app-newsapp': {
    shape: 'square',
    accent: '#0284C7',
    front: buildAppSquareCard({
      bg: '#0369A1',
      panelBg: '#F0F9FF',
      kicker: 'MODULAR · HILT',
      kickerBg: '#0C4A6E',
      kickerColor: '#FFFFFF',
      name: 'NewsApp',
      sub: 'CLEAN ARCH · MVVM',
      iconHref: '/assets/icons/projects/newsapp.png',
      iconBg: '#FFFFFF',
      iconPad: 10,
      iconClipId: 'app-clip-newsapp',
    }),
  },

  /* 11 — MovieQu */
  'app-moviequ': {
    shape: 'square',
    accent: '#EC4899',
    front: buildAppSquareCard({
      bg: '#DB2777',
      panelBg: '#FDF2F8',
      kicker: 'ANDROID · MEDIA',
      kickerBg: '#831843',
      kickerColor: '#FFFFFF',
      name: 'MovieQu',
      sub: 'DISCOVERY & WATCHLIST',
      iconHref: '/assets/icons/projects/moviequ.png',
      iconBg: '#FFFFFF',
      iconPad: 6,
      iconClipId: 'app-clip-moviequ',
    }),
  },

  /* 12 — Bonus Gold Foil Career Shield (Matches Pack 02 Gold Foil Heraldic Shield!) */
  'app-career-gold': {
    shape: 'free',
    accent: '#FACC15',
    badge: { text: 'Bonus', cls: 'gold' },
    front: `<svg viewBox="0 0 260 295" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="apps-gold-sh" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFF08A"/>
          <stop offset="45%" stop-color="#FFD21F"/>
          <stop offset="100%" stop-color="#EAB308"/>
        </linearGradient>
      </defs>
      <g fill="#fff" stroke="#fff" stroke-linejoin="round">
        <path d="M36 28 H224 Q236 28 236 42 V188 Q236 238 130 276 Q24 238 24 188 V42 Q24 28 36 28 Z" stroke-width="24"/>
        <path d="M30 62 Q30 82 10 82 Q30 82 30 102 Q30 82 50 82 Q30 82 30 62 Z" stroke-width="14"/>
        <path d="M236 106 Q236 126 216 126 Q236 126 236 146 Q236 126 256 126 Q236 126 236 106 Z" stroke-width="14"/>
      </g>
      <path d="M36 28 H224 Q236 28 236 42 V188 Q236 238 130 276 Q24 238 24 188 V42 Q24 28 36 28 Z"
        fill="url(#apps-gold-sh)" stroke="#17150F" stroke-width="5.5" stroke-linejoin="round"/>
      <path d="M34 94 L106 28 H148 L34 134 Z" fill="rgba(255,255,255,0.42)"/>
      <rect x="60" y="42" width="140" height="26" rx="13" fill="#17150F"/>
      <text x="130" y="59" text-anchor="middle" font-family="Geist Mono,monospace" font-size="11" font-weight="700" letter-spacing="0.8" fill="#FFD84D">BUILDER GOLD</text>
      <text x="130" y="92" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="19" font-weight="800" fill="#17150F">Ar Razy · Mobile Eng</text>
      <rect x="44" y="106" width="172" height="58" rx="14" fill="#FFF2A6" stroke="#17150F" stroke-width="3.8"/>
      <text x="130" y="125" text-anchor="middle" font-family="Geist Mono,monospace" font-size="9.5" font-weight="700" fill="#524E46">SHIPPING EXPERIENCE</text>
      <text x="130" y="155" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="31" font-weight="900" fill="#17150F">4+ Years</text>

      <rect x="44" y="174" width="81" height="48" rx="12" fill="#FFF2A6" stroke="#17150F" stroke-width="3.5"/>
      <text x="84" y="191" text-anchor="middle" font-family="Geist Mono,monospace" font-size="8.5" font-weight="700" fill="#524E46">SHIPPED</text>
      <text x="84" y="213" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="20" font-weight="900" fill="#17150F">11+ Apps</text>

      <rect x="135" y="174" width="81" height="48" rx="12" fill="#FFF2A6" stroke="#17150F" stroke-width="3.5"/>
      <text x="175" y="191" text-anchor="middle" font-family="Geist Mono,monospace" font-size="8.5" font-weight="700" fill="#524E46">STACK</text>
      <text x="175" y="212" text-anchor="middle" font-family="Gabarito,sans-serif" font-size="15.5" font-weight="900" fill="#17150F">KMP·Flt</text>

      <text x="130" y="246" text-anchor="middle" font-family="Geist Mono,monospace" font-size="10" font-weight="800" letter-spacing="0.6" fill="#17150F">ANDROID · iOS · SURAKARTA</text>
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

function buildDevIconMini(iconHref, bg = '#FFFFFF', rot = -4) {
  return {
    size: 58,
    front: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(${rot} 60 60)">
        <rect x="20" y="20" width="80" height="80" rx="18" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="16" stroke-linejoin="round"/>
        <rect x="20" y="20" width="80" height="80" rx="18" fill="${bg}" stroke="#17150F" stroke-width="5.5" stroke-linejoin="round"/>
        <image href="${iconHref}" x="34" y="34" width="52" height="52" preserveAspectRatio="xMidYMid meet"/>
      </g>
    </svg>`,
    back: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(${rot} 60 60)">
        <rect x="20" y="20" width="80" height="80" rx="18" fill="#f3efe6" stroke="#f3efe6" stroke-width="16" stroke-linejoin="round"/>
      </g>
    </svg>`,
  };
}

export const APPS_MINI_ART = {
  kotlin: buildDevIconMini('/assets/icons/lang/kotlin.svg', '#FAF5FF', -6),
  compose: buildDevIconMini('/assets/icons/lang/jetpack-compose.svg', '#EFF6FF', 7),
  flutter: buildDevIconMini('/assets/icons/platform/flutter.svg', '#E0F2FE', -5),
  android: buildDevIconMini('/assets/icons/platform/android.svg', '#ECFDF5', 8),
  apple: buildDevIconMini('/assets/icons/platform/apple.svg', '#FFFFFF', -8),
  shippedSeal: {
    size: 98,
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
    size: 96,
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
    size: 146,
    word: true,
    front: APPS_PACK_LOGO_SVG,
    back: `<svg viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="#f3efe6" stroke="#f3efe6" stroke-linejoin="round" stroke-linecap="round">
        <rect x="52" y="26" width="152" height="44" rx="22" stroke-width="34"/>
        <rect x="46" y="68" width="246" height="62" rx="24" stroke-width="34"/>
        <circle cx="332" cy="78" r="36" stroke-width="34"/>
        <path d="M36 96 Q36 112 20 112 Q36 112 36 128 Q36 112 52 112 Q36 112 36 96 Z" stroke-width="26"/>
        <rect x="30" y="126" width="364" height="86" rx="34" stroke-width="36"/>
        <rect x="260" y="198" width="132" height="40" rx="20" stroke-width="32"/>
      </g>
    </svg>`,
  },
};

export const APPS_MINI_LAYOUT = [
  { key: 'kotlin',      wide: [26, 38, -11],  narrow: [35, 29, -11] },
  { key: 'yearsWord',   wide: [49, 39, -5],   narrow: [65, 29, -5] },
  { key: 'compose',     wide: [72, 41, 9],    narrow: [34, 49, 9] },
  { key: 'stackTag',    wide: [26, 66, 6],    narrow: [66, 49, 6] },
  { key: 'flutter',     wide: [51, 66, -10],  narrow: [35, 69, -10] },
  { key: 'android',     wide: [74, 65, 8],    narrow: [66, 69, 8] },
  { key: 'shippedSeal', wide: [50, 15, -5],   narrow: [50, 14, -5] },
  { key: 'apple',       wide: [73, 12, 11],   narrow: [76, 13, 11] },
  { key: 'appsLogo',    wide: [28, 12, -4],   narrow: [28, 13, -4] },
];
