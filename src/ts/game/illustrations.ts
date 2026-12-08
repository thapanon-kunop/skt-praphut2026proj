import type { LandmarkKind } from './types.ts';

export type UiIconName =
  | 'key'
  | 'coin'
  | 'lock'
  | 'check'
  | 'clock'
  | 'lamp'
  | 'compass'
  | 'arrowLeft'
  | 'arrowRight'
  | 'rotateCcw'
  | 'sparkle';

const ICON_PATHS: Record<UiIconName, string> = {
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>',
  lamp: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.4 1 1.1 1 1.8V18h6v-1.5c0-.7.4-1.4 1-1.8A7 7 0 0 0 12 2Z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  rotateCcw: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  sparkle: '<path d="M12 3v18"/><path d="M3 12h18"/><path d="m6.5 6.5 11 11"/><path d="m17.5 6.5-11 11"/>',
};

export function uiIconSVG(name: UiIconName, size: number = 16): string {
  return (
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="1.75" stroke-linecap="round" ` +
    `stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name]}</svg>`
  );
}

export function landmarkIconSVG(kind: LandmarkKind): string {
  const shapes: Record<LandmarkKind, string> = {
    forest:
      '<path d="M12 3 6.5 11h3.5l-4.5 7h13l-4.5-7h3.5L12 3Z"/>' +
      '<line x1="12" y1="18" x2="12" y2="22"/>',
    temple:
      '<path d="M12 3 9 7h6l-3-4Z"/>' +
      '<path d="M5 10h14l-1.5-3h-11L5 10Z"/>' +
      '<path d="M6 10v9M10 10v9M14 10v9M18 10v9"/>' +
      '<line x1="3" y1="19" x2="21" y2="19"/>',
    cave:
      '<path d="M3 20 8 6l4 3 4-4 5 15H3Z"/>' +
      '<path d="M9.5 20v-4.5a2.5 2.5 0 0 1 5 0V20"/>',
    valley:
      '<path d="m2 19 6.5-11 4.5 6 3.5-4.5L22 19H2Z"/>' +
      '<circle cx="17.5" cy="5.5" r="2"/>',
    castle:
      '<path d="M5 20V8h3V5h2v3h4V5h2v3h3v12H5Z"/>' +
      '<path d="M10 20v-4a2 2 0 0 1 4 0v4"/>',
    sanctuary:
      '<rect x="4" y="10" width="16" height="9" rx="1"/>' +
      '<path d="M4 10c0-3 3.5-5 8-5s8 2 8 5"/>' +
      '<line x1="12" y1="10" x2="12" y2="14"/>' +
      '<circle cx="12" cy="14" r="1"/>',
  };

  return (
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" ` +
    `stroke="currentColor" stroke-width="1.6" stroke-linecap="round" ` +
    `stroke-linejoin="round" aria-hidden="true">${shapes[kind]}</svg>`
  );
}

/**
 * Panoramic dark green, brown, and gold SVG landscape for the Home Page:
 * layered mountains, forest ridge, ancient Thai temple spire, key crest, and chest silhouette.
 */
export function heroIllustrationSVG(): string {
  return `<svg viewBox="0 0 640 280" class="w-full h-auto block" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B1510"/>
        <stop offset="100%" stop-color="#132119"/>
      </linearGradient>
      <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#E7C675"/>
        <stop offset="100%" stop-color="#A87E2C"/>
      </linearGradient>
    </defs>

    <!-- Canvas backdrop -->
    <rect width="640" height="280" fill="url(#skyGrad)"/>

    <!-- Subtle architectural grid rules -->
    <g stroke="rgba(239,232,216,0.06)" stroke-width="1">
      <line x1="0" y1="70" x2="640" y2="70"/>
      <line x1="0" y1="140" x2="640" y2="140"/>
      <line x1="0" y1="210" x2="640" y2="210"/>
      <line x1="160" y1="0" x2="160" y2="280"/>
      <line x1="320" y1="0" x2="320" y2="280"/>
      <line x1="480" y1="0" x2="480" y2="280"/>
    </g>

    <!-- Full moon (Makha full moon motif) -->
    <circle cx="492" cy="72" r="30" fill="#1D2C23" stroke="#D4A84B" stroke-width="1.2"/>
    <circle cx="492" cy="72" r="44" fill="none" stroke="rgba(212,168,75,0.22)" stroke-width="1" stroke-dasharray="3 4"/>

    <!-- Distant mountain range -->
    <path d="M0 218 L92 146 L178 192 L274 128 L372 198 L466 138 L560 186 L640 150 L640 280 L0 280 Z"
          fill="#101D16" stroke="rgba(239,232,216,0.12)" stroke-width="1"/>

    <!-- Midground pine forest silhouettes -->
    <g fill="#16281E" stroke="rgba(212,168,75,0.18)" stroke-width="1">
      <polygon points="34,232 54,174 74,232"/>
      <polygon points="62,232 86,162 110,232"/>
      <polygon points="102,232 122,180 142,232"/>
      <polygon points="498,232 520,170 542,232"/>
      <polygon points="534,232 560,158 586,232"/>
      <polygon points="576,232 598,182 620,232"/>
    </g>

    <!-- Ancient Temple & Spire (center-left focal structure) -->
    <g transform="translate(214, 72)">
      <!-- Spire -->
      <polygon points="64,0 56,34 72,34" fill="#241B14" stroke="url(#goldStroke)" stroke-width="1.4"/>
      <line x1="64" y1="-10" x2="64" y2="0" stroke="#D4A84B" stroke-width="1.5"/>
      <!-- Tiered roofs -->
      <polygon points="28,54 100,54 88,34 40,34" fill="#241B14" stroke="#D4A84B" stroke-width="1.3"/>
      <polygon points="12,74 116,74 102,54 26,54" fill="#2B2017" stroke="#D4A84B" stroke-width="1.3"/>
      <!-- Sanctuary pillars -->
      <rect x="24" y="74" width="80" height="68" fill="#18271E" stroke="rgba(239,232,216,0.22)" stroke-width="1.2"/>
      <line x1="42" y1="74" x2="42" y2="142" stroke="#5A3E28" stroke-width="3"/>
      <line x1="86" y1="74" x2="86" y2="142" stroke="#5A3E28" stroke-width="3"/>
      <!-- Arched doorway -->
      <path d="M52 142 V106 C52 98 76 98 76 106 V142 Z" fill="#0B1510" stroke="#D4A84B" stroke-width="1.4"/>
      <!-- Base plinth -->
      <rect x="10" y="142" width="108" height="14" fill="#241B14" stroke="rgba(212,168,75,0.4)" stroke-width="1.2"/>
    </g>

    <!-- Sealed Chest & Key Crest (right foreground platform) -->
    <g transform="translate(414, 174)">
      <rect x="0" y="20" width="84" height="44" rx="2" fill="#241B14" stroke="#D4A84B" stroke-width="1.4"/>
      <path d="M0 20 C0 6 84 6 84 20 Z" fill="#3A2A1D" stroke="#D4A84B" stroke-width="1.4"/>
      <line x1="22" y1="10" x2="22" y2="64" stroke="#D4A84B" stroke-width="1.4"/>
      <line x1="62" y1="10" x2="62" y2="64" stroke="#D4A84B" stroke-width="1.4"/>
      <rect x="35" y="17" width="14" height="16" rx="1" fill="#0B1510" stroke="#D4A84B" stroke-width="1.4"/>
      <circle cx="42" cy="25" r="2.2" fill="#D4A84B"/>
    </g>

    <!-- Floating geometric key emblem -->
    <g transform="translate(120, 108)" stroke="#D4A84B" stroke-width="1.6" fill="none">
      <circle cx="14" cy="14" r="9" fill="#132119"/>
      <circle cx="14" cy="14" r="3"/>
      <line x1="23" y1="14" x2="54" y2="14"/>
      <line x1="42" y1="14" x2="42" y2="23"/>
      <line x1="50" y1="14" x2="50" y2="21"/>
    </g>

    <!-- Foreground timber ground band -->
    <rect x="0" y="232" width="640" height="48" fill="#18130E"/>
    <line x1="0" y1="232" x2="640" y2="232" stroke="rgba(212,168,75,0.35)" stroke-width="1"/>
  </svg>`;
}

/**
 * Large Treasure Chest of Dharma SVG for Victory Page.
 * Lid, golden rays, sparks, and lock animate when parent gets `.is-opened`.
 */
export function treasureChestSVG(): string {
  return `<svg viewBox="0 0 360 280" class="chest-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="chestWood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3F2D1F"/>
        <stop offset="100%" stop-color="#1E150F"/>
      </linearGradient>
      <linearGradient id="chestLidWood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#533B28"/>
        <stop offset="100%" stop-color="#2B1F16"/>
      </linearGradient>
      <linearGradient id="chestGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F0D284"/>
        <stop offset="55%" stop-color="#D4A84B"/>
        <stop offset="100%" stop-color="#8C6820"/>
      </linearGradient>
      <linearGradient id="dharmaLight" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="rgba(212,168,75,0.65)"/>
        <stop offset="100%" stop-color="rgba(212,168,75,0)"/>
      </linearGradient>
    </defs>

    <!-- Light rays (hidden until chest opens) -->
    <g class="chest-rays">
      <polygon points="104,132 54,24 128,24 148,132" fill="url(#dharmaLight)"/>
      <polygon points="154,132 146,10 214,10 206,132" fill="url(#dharmaLight)"/>
      <polygon points="212,132 232,24 306,24 256,132" fill="url(#dharmaLight)"/>
    </g>

    <!-- Reward geometric sparks -->
    <g class="chest-sparks" stroke="#F0D284" stroke-width="1.6" fill="none">
      <path d="M74 62v14M67 69h14"/>
      <path d="M180 28v16M172 36h16"/>
      <path d="M286 64v14M279 71h14"/>
      <polygon points="118,52 122,58 118,64 114,58" fill="#D4A84B" stroke="none"/>
      <polygon points="244,48 248,54 244,60 240,54" fill="#D4A84B" stroke="none"/>
    </g>

    <!-- Ground shadow line -->
    <ellipse cx="180" cy="242" rx="124" ry="12" fill="#070E0A"/>

    <!-- Inner treasure cavity visible once lid lifts -->
    <rect x="76" y="122" width="208" height="24" fill="#101C15" stroke="#D4A84B" stroke-width="1"/>
    <g class="chest-treasure" fill="#D4A84B">
      <circle cx="122" cy="130" r="8"/>
      <circle cx="144" cy="127" r="9" fill="#F0D284"/>
      <circle cx="168" cy="131" r="8"/>
      <circle cx="192" cy="127" r="9" fill="#F0D284"/>
      <circle cx="216" cy="130" r="8"/>
      <circle cx="238" cy="131" r="7"/>
    </g>

    <!-- Chest base -->
    <g class="chest-base">
      <rect x="68" y="132" width="224" height="106" rx="3" fill="url(#chestWood)" stroke="url(#chestGold)" stroke-width="2"/>
      <!-- Horizontal plank lines -->
      <line x1="70" y1="168" x2="290" y2="168" stroke="rgba(212,168,75,0.28)" stroke-width="1"/>
      <line x1="70" y1="204" x2="290" y2="204" stroke="rgba(212,168,75,0.28)" stroke-width="1"/>
      <!-- Vertical gold straps -->
      <rect x="104" y="132" width="14" height="106" fill="#2C2017" stroke="url(#chestGold)" stroke-width="1.5"/>
      <rect x="242" y="132" width="14" height="106" fill="#2C2017" stroke="url(#chestGold)" stroke-width="1.5"/>
      <!-- Corner brackets -->
      <rect x="68" y="132" width="16" height="16" fill="#D4A84B" opacity="0.25"/>
      <rect x="276" y="132" width="16" height="16" fill="#D4A84B" opacity="0.25"/>
    </g>

    <!-- Chest lid (pivots upward on open) -->
    <g class="chest-lid">
      <path d="M64 132 C64 78 296 78 296 132 Z" fill="url(#chestLidWood)" stroke="url(#chestGold)" stroke-width="2"/>
      <path d="M104 132 C104 90 118 90 118 132" fill="none" stroke="url(#chestGold)" stroke-width="1.5"/>
      <path d="M242 132 C242 90 256 90 256 132" fill="none" stroke="url(#chestGold)" stroke-width="1.5"/>
      <!-- Rim bar -->
      <rect x="64" y="124" width="232" height="10" rx="2" fill="#2A1E15" stroke="url(#chestGold)" stroke-width="1.6"/>
      <!-- Dharma wheel crest on lid -->
      <circle cx="180" cy="105" r="11" fill="#132119" stroke="#D4A84B" stroke-width="1.4"/>
      <circle cx="180" cy="105" r="3" fill="#D4A84B"/>
      <line x1="180" y1="94" x2="180" y2="116" stroke="#D4A84B" stroke-width="1"/>
      <line x1="169" y1="105" x2="191" y2="105" stroke="#D4A84B" stroke-width="1"/>
    </g>

    <!-- Front lock plate -->
    <g class="chest-lock">
      <rect x="163" y="126" width="34" height="36" rx="2" fill="#132119" stroke="url(#chestGold)" stroke-width="2"/>
      <circle cx="180" cy="141" r="4" fill="#D4A84B"/>
      <path d="M178 143 L176 153 H184 L182 143 Z" fill="#D4A84B"/>
    </g>
  </svg>`;
}
