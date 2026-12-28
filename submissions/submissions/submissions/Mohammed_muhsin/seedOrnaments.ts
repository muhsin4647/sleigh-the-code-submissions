import type { Ornament, StarterTemplate } from '../types/ornament';

export const SEED_ORNAMENTS: Ornament[] = [
  {
    id: 'seed-north-star',
    title: 'North Star Topper',
    creatorName: 'Amina Patel',
    creatorHandle: 'aminapatel',
    category: 'ornament',
    placement: 'topper',
    description:
      'An eight-point brass topper star that rotates gently at the peak of the pine with a warm radial aura.',
    medium: 'SVG + CSS Keyframes',
    x: 50,
    y: 7.5,
    scale: 1.05,
    likes: 42,
    createdAt: '2026-12-20',
    builtinArtId: 'north-star',
    code: `<style>
  .star { animation: spin 18s linear infinite; transform-origin: 60px 60px; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
</style>
<svg viewBox="0 0 120 120" width="140" height="140">
  <defs>
    <radialGradient id="g"><stop offset="0%" stop-color="#FFE8A3"/><stop offset="100%" stop-color="#DFB463" stop-opacity="0"/></radialGradient>
  </defs>
  <circle cx="60" cy="60" r="50" fill="url(#g)" />
  <path class="star" fill="#DFB463" stroke="#FFF4CC" stroke-width="1.2"
    d="M60 12 L67 44 L96 28 L76 53 L108 60 L76 67 L96 92 L67 76 L60 108 L53 76 L24 92 L44 67 L12 60 L44 53 L24 28 L53 44 Z"/>
  <circle cx="60" cy="60" r="9" fill="#FFF7DC"/>
</svg>`,
  },
  {
    id: 'seed-running-santa',
    title: 'Running Santa Claus',
    creatorName: 'Tomasz Kowalski',
    creatorHandle: 'tkowalski',
    category: 'animation',
    placement: 'ground',
    description:
      'Sprinting right across the floorboards with a heavy gift sack, bouncing boots, and a wind-swept beard.',
    medium: 'Animated SVG + CSS',
    x: 50,
    y: 92,
    scale: 1,
    likes: 68,
    createdAt: '2026-12-21',
    builtinArtId: 'running-santa',
    code: `<style>
  .santa { animation: bounce 0.42s ease-in-out infinite; }
  .leg-a { transform-origin: 72px 78px; animation: swingA 0.42s infinite; }
  .leg-b { transform-origin: 66px 78px; animation: swingB 0.42s infinite; }
  @keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
  @keyframes swingA { 0%,100% { transform: rotate(26deg); } 50% { transform: rotate(-28deg); } }
  @keyframes swingB { 0%,100% { transform: rotate(-26deg); } 50% { transform: rotate(28deg); } }
</style>
<svg viewBox="0 0 140 120" width="160" height="140">
  <g class="santa">
    <path d="M16 58 C6 42 18 22 40 30 L50 56 C44 74 22 76 16 58 Z" fill="#7A4929"/>
    <g class="leg-b"><rect x="61" y="76" width="12" height="22" rx="5" fill="#9E2424"/></g>
    <g class="leg-a"><rect x="67" y="76" width="12" height="22" rx="5" fill="#C13838"/></g>
    <path d="M46 46 C48 36 82 36 86 48 L89 78 H45 Z" fill="#C93838"/>
    <rect x="44" y="74" width="46" height="7" rx="3.5" fill="#FAF5EC"/>
    <circle cx="72" cy="30" r="14" fill="#F4C7A8"/>
    <path d="M62 32 C56 38 48 44 46 52 C56 54 74 52 84 40 Z" fill="#FAF5EC"/>
    <path d="M58 23 C54 10 34 8 24 22 L46 25 Z" fill="#C93838"/>
    <circle cx="23" cy="22" r="5" fill="#FAF5EC"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-brass-bells',
    title: 'Brass Sleigh Bells',
    creatorName: 'Hannah Lindholm',
    creatorHandle: 'hlindholm',
    category: 'bell',
    placement: 'tree',
    description:
      'Twin antique brass bells tied with a crimson silk ribbon that give a cheerful chime swing every few seconds.',
    medium: 'SVG Gradients + CSS',
    x: 49,
    y: 30,
    scale: 1.05,
    likes: 31,
    createdAt: '2026-12-21',
    builtinArtId: 'brass-bells',
    code: `<style>
  .bells { transform-origin: 50% 10%; animation: ring 4.5s ease-in-out infinite; }
  @keyframes ring {
    0%,70%,100% { transform: rotate(0deg); }
    78% { transform: rotate(10deg); }
    86% { transform: rotate(-9deg); }
    94% { transform: rotate(5deg); }
  }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <g class="bells">
    <path d="M50 4 V20" stroke="#DFB463" stroke-width="2.5"/>
    <path transform="translate(36 42) rotate(-18)" d="M-14 22 C-13 6 -10 -12 0 -14 C10 -12 13 6 14 22 L19 28 H-19 Z" fill="#D7A447"/>
    <path transform="translate(64 42) rotate(18)" d="M-14 22 C-13 6 -10 -12 0 -14 C10 -12 13 6 14 22 L19 28 H-19 Z" fill="#D7A447"/>
    <circle cx="50" cy="24" r="6" fill="#C13838"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-cranberry-bauble',
    title: 'Cranberry Glass Bauble',
    creatorName: 'Diego Morales',
    creatorHandle: 'dmorales',
    category: 'ornament',
    placement: 'tree',
    description:
      'Hand-blown crimson bauble with a painted gold band, specular glass glint, and etched snowflake emblem.',
    medium: 'Radial SVG + CSS Sway',
    x: 41,
    y: 41,
    scale: 1,
    likes: 27,
    createdAt: '2026-12-22',
    builtinArtId: 'cranberry-bauble',
    code: `<style>
  .bauble { transform-origin: 50% 8%; animation: sway 4.4s ease-in-out infinite; }
  @keyframes sway { 0%,100% { transform: rotate(-3.5deg); } 50% { transform: rotate(3.5deg); } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <defs>
    <radialGradient id="b" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F07C7B"/><stop offset="45%" stop-color="#B83232"/><stop offset="100%" stop-color="#4A0D10"/>
    </radialGradient>
  </defs>
  <g class="bauble">
    <circle cx="50" cy="12" r="5" fill="none" stroke="#DFB463" stroke-width="2.5"/>
    <rect x="41" y="16" width="18" height="10" rx="2" fill="#DFB463"/>
    <circle cx="50" cy="57" r="32" fill="url(#b)"/>
    <path d="M19 57 Q50 67 81 57" fill="none" stroke="#ECD08F" stroke-width="2"/>
    <ellipse cx="36" cy="40" rx="6" ry="11" transform="rotate(28 36 40)" fill="#fff" fill-opacity="0.28"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-fractal-snowflake',
    title: 'Hexagonal Frost Snowflake',
    creatorName: 'Mei-Ling Chen',
    creatorHandle: 'meilingc',
    category: 'snowflake',
    placement: 'tree',
    description:
      'Six symmetric SVG branches stamped with 60-degree rotation transforms to mimic a crystalline winter flake.',
    medium: 'Procedural SVG Paths',
    x: 60,
    y: 40,
    scale: 1,
    likes: 34,
    createdAt: '2026-12-22',
    builtinArtId: 'fractal-snowflake',
    code: `<style>
  .flake { transform-origin: 50px 50px; animation: spin 18s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <g class="flake" stroke="#EDF6FB" stroke-width="2.4" stroke-linecap="round">
    <line x1="50" y1="14" x2="50" y2="86"/>
    <line x1="19" y1="32" x2="81" y2="68"/>
    <line x1="81" y1="32" x2="19" y2="68"/>
    <polygon points="50,41 58,45.5 58,54.5 50,59 42,54.5 42,45.5" fill="#BBDCEF" fill-opacity="0.45"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-nordic-sweater',
    title: 'Fair-Isle Holiday Sweater',
    creatorName: 'Soren Bakke',
    creatorHandle: 'sorenb',
    category: 'sweater',
    placement: 'tree',
    description:
      'A tiny knit red-and-pine jumper hung on a miniature brass coat hanger, woven with golden diamond stitches.',
    medium: 'SVG Path Craft',
    x: 34,
    y: 55,
    scale: 1.05,
    likes: 39,
    createdAt: '2026-12-22',
    builtinArtId: 'nordic-sweater',
    code: `<style>
  .sweater { transform-origin: 50% 8%; animation: sway 5.2s ease-in-out infinite; }
  @keyframes sway { 0%,100% { transform: rotate(2.6deg); } 50% { transform: rotate(-2.8deg); } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <g class="sweater">
    <path d="M50 8 C50 4 55 4 55 8 C55 12 50 13 50 16 L30 28 H70 Z" fill="none" stroke="#DFB463" stroke-width="2"/>
    <path d="M34 28 L14 44 L23 54 L32 46 L31 82 H69 L68 46 L77 54 L86 44 L66 28 Z" fill="#9E2F2E"/>
    <rect x="31.5" y="51" width="37" height="12" fill="#18382B"/>
    <rect x="31" y="76" width="38" height="6" rx="2" fill="#F5EFE4"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-hearth-lantern',
    title: 'Warm Hearth Lantern',
    creatorName: 'Nadia Haddad',
    creatorHandle: 'nadiahaddad',
    category: 'animation',
    placement: 'tree',
    description:
      'A wrought-brass glass lantern holding a softly flickering beeswax candle that radiates amber glow across the boughs.',
    medium: 'SVG Glow + Flicker CSS',
    x: 52,
    y: 53,
    scale: 1,
    likes: 45,
    createdAt: '2026-12-23',
    builtinArtId: 'hearth-lantern',
    code: `<style>
  .flame { transform-origin: 50px 56px; animation: flicker 1.8s ease-in-out infinite; }
  @keyframes flicker { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(1.08); opacity: 0.86; } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <path d="M34 30 L50 18 L66 30 Z" fill="#2C2620" stroke="#DFB463"/>
  <rect x="34" y="35" width="32" height="40" fill="#FFE6A3" fill-opacity="0.24" stroke="#DFB463" stroke-width="2"/>
  <rect x="45" y="57" width="10" height="17" rx="1.5" fill="#FBF3E0"/>
  <path class="flame" d="M50 42 C45 50 46 56 50 56 C54 56 55 50 50 42 Z" fill="#FFCE5C"/>
</svg>`,
  },
  {
    id: 'seed-candy-cane',
    title: 'Peppermint Candy Cane',
    creatorName: 'Lucas Bernard',
    creatorHandle: 'lbernard',
    category: 'ornament',
    placement: 'tree',
    description:
      'A classic striped peppermint hook built with an SVG clipPath over angled crimson ribbons and a sprig of holly.',
    medium: 'SVG ClipPath Pattern',
    x: 68,
    y: 55,
    scale: 0.98,
    likes: 22,
    createdAt: '2026-12-23',
    builtinArtId: 'candy-cane',
    code: `<svg viewBox="0 0 100 100" width="120" height="120">
  <defs>
    <clipPath id="cane">
      <path d="M36 32 C36 16 66 16 66 34 V82 C66 87 54 87 54 82 V34 C54 28 48 28 48 32 Z"/>
    </clipPath>
  </defs>
  <path d="M36 32 C36 16 66 16 66 34 V82 C66 87 54 87 54 82 V34 C54 28 48 28 48 32 Z" fill="#FAF5EC"/>
  <g clip-path="url(#cane)" stroke="#C13838" stroke-width="7">
    <line x1="28" y1="24" x2="72" y2="36"/><line x1="28" y1="42" x2="72" y2="54"/>
    <line x1="28" y1="60" x2="72" y2="72"/><line x1="28" y1="78" x2="72" y2="90"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-striped-gift',
    title: 'Emerald Striped Parcel',
    creatorName: 'Priya Nair',
    creatorHandle: 'priyanair',
    category: 'gift',
    placement: 'tree',
    description:
      'A tiny bobbing pine-wrapped gift box finished with a champagne gold bow and diagonal velvet stripes.',
    medium: 'Layered SVG + Bob CSS',
    x: 27,
    y: 70,
    scale: 1.05,
    likes: 29,
    createdAt: '2026-12-23',
    builtinArtId: 'striped-gift',
    code: `<style>
  .gift { animation: bob 3.4s ease-in-out infinite; }
  @keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <g class="gift">
    <rect x="22" y="42" width="56" height="44" rx="4" fill="#1F5140"/>
    <rect x="18" y="32" width="64" height="14" rx="3" fill="#27634E"/>
    <rect x="44" y="32" width="12" height="54" fill="#DFB463"/>
    <rect x="22" y="59" width="56" height="10" fill="#DFB463"/>
  </g>
</svg>`,
  },
  {
    id: 'seed-gingerbread',
    title: 'Spiced Gingerbread Friend',
    creatorName: 'Kenji Takahashi',
    creatorHandle: 'ktakahashi',
    category: 'ornament',
    placement: 'tree',
    description:
      'Freshly baked SVG cookie wearing piped vanilla icing zig-zags, a crimson bow tie, and gumdrop buttons.',
    medium: 'SVG Illustration',
    x: 42,
    y: 70,
    scale: 1,
    likes: 36,
    createdAt: '2026-12-24',
    builtinArtId: 'gingerbread',
    code: `<svg viewBox="0 0 100 100" width="120" height="120">
  <circle cx="50" cy="28" r="15" fill="#B5723D"/>
  <path d="M36 42 H20 C14 42 14 54 20 54 H34 L30 78 C29 85 40 87 43 80 L50 66 L57 80 C60 87 71 85 70 78 L66 54 H80 C86 54 86 42 80 42 H64 Z" fill="#B5723D"/>
  <circle cx="44" cy="25" r="2.3" fill="#FAF5EC"/><circle cx="56" cy="25" r="2.3" fill="#FAF5EC"/>
  <path d="M43 32 Q50 38 57 32" fill="none" stroke="#FAF5EC" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="50" cy="48" r="3.4" fill="#C13838"/><circle cx="50" cy="57" r="3.4" fill="#2A6B4A"/>
</svg>`,
  },
  {
    id: 'seed-snowglobe-cabin',
    title: 'Midnight Cabin Snowglobe',
    creatorName: 'Elena Popescu',
    creatorHandle: 'epopescu',
    category: 'snowflake',
    placement: 'tree',
    description:
      'A pocket winter cabin encased in glass with continuously falling snowflakes clipped neatly inside the sphere.',
    medium: 'SVG ClipPath + Motion',
    x: 58,
    y: 70,
    scale: 1.06,
    likes: 51,
    createdAt: '2026-12-24',
    builtinArtId: 'snowglobe-cabin',
    code: `<style>
  .dot { animation: fall 3s linear infinite; }
  @keyframes fall { from { transform: translateY(-6px); opacity: 0; } 50% { opacity: 1; } to { transform: translateY(32px); opacity: 0; } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <circle cx="50" cy="48" r="30" fill="#1C3A4C" stroke="#C5DDE8" stroke-width="2"/>
  <rect x="46" y="48" width="22" height="15" fill="#6E4427"/>
  <polygon points="43,49 57,37 71,49" fill="#F2F6F8"/>
  <rect x="52" y="53" width="6" height="6" fill="#FFD97D"/>
  <circle class="dot" cx="42" cy="28" r="2" fill="#fff"/>
  <path d="M30 74 H70 L74 86 H26 Z" fill="#5E3A22"/>
</svg>`,
  },
  {
    id: 'seed-origami-reindeer',
    title: 'Origami Copper Reindeer',
    creatorName: 'Samuel Osei',
    creatorHandle: 'samosei',
    category: 'ornament',
    placement: 'tree',
    description:
      'Folded geometric polygon antlers and faceted copper triangles capped with a softly pulsing crimson nose.',
    medium: 'Low-Poly SVG Facets',
    x: 74,
    y: 70,
    scale: 1,
    likes: 33,
    createdAt: '2026-12-25',
    builtinArtId: 'origami-reindeer',
    code: `<style>
  .nose { animation: glow 2s ease-in-out infinite; }
  @keyframes glow { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }
</style>
<svg viewBox="0 0 100 100" width="120" height="120">
  <path d="M40 30 L30 16 M60 30 L70 16" stroke="#D9A85B" stroke-width="2.5" stroke-linecap="round"/>
  <polygon points="50,28 33,44 50,58" fill="#C48350"/>
  <polygon points="50,28 67,44 50,58" fill="#A86B3D"/>
  <polygon points="50,58 40,78 60,78" fill="#D49B6A"/>
  <circle class="nose" cx="50" cy="78" r="5" fill="#D93F3E"/>
</svg>`,
  },
  {
    id: 'seed-robin-bird',
    title: 'Winter Robin on Perch',
    creatorName: 'Claire Gallagher',
    creatorHandle: 'claireg',
    category: 'other',
    placement: 'tree',
    description:
      'A plump crimson-breasted robin resting calmly on a miniature birch twig tucked near the upper boughs.',
    medium: 'Minimal SVG Shapes',
    x: 45,
    y: 21,
    scale: 0.9,
    likes: 25,
    createdAt: '2026-12-25',
    builtinArtId: 'robin-bird',
    code: `<svg viewBox="0 0 100 100" width="120" height="120">
  <ellipse cx="48" cy="54" rx="22" ry="18" fill="#5D4433"/>
  <path d="M40 42 C58 38 72 48 66 64 C56 72 42 70 36 58 Z" fill="#C94A38"/>
  <polygon points="69,48 80,50 69,54" fill="#DFB463"/>
  <circle cx="62" cy="46" r="2.6" fill="#14110F"/>
</svg>`,
  },
  {
    id: 'seed-holly-wreath',
    title: 'Evergreen Berry Wreath',
    creatorName: 'Mateo Silva',
    creatorHandle: 'mateosilva',
    category: 'ornament',
    placement: 'tree',
    description:
      'A classic mini fir wreath dotted with seven holly berries and finished with a soft crimson bow.',
    medium: 'SVG Stroke Dasharray',
    x: 56,
    y: 22,
    scale: 0.88,
    likes: 20,
    createdAt: '2026-12-25',
    builtinArtId: 'holly-wreath',
    code: `<svg viewBox="0 0 100 100" width="120" height="120">
  <circle cx="50" cy="52" r="24" fill="none" stroke="#1E4D36" stroke-width="14"/>
  <circle cx="50" cy="52" r="24" fill="none" stroke="#2D6E4E" stroke-width="8" stroke-dasharray="10 6"/>
  <circle cx="50" cy="28" r="3.4" fill="#C13838"/>
  <circle cx="74" cy="52" r="3.4" fill="#C13838"/>
  <circle cx="26" cy="52" r="3.4" fill="#C13838"/>
</svg>`,
  },
];

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'tpl-bauble',
    label: 'Twinkling Bauble',
    category: 'ornament',
    code: `<style>
  .wrap {
    transform-origin: 50% 8%;
    animation: sway 4s ease-in-out infinite;
  }
  .spark {
    animation: pulse 1.8s ease-in-out infinite;
  }
  @keyframes sway {
    0%, 100% { transform: rotate(-5deg); }
    50% { transform: rotate(5deg); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.8); }
  }
</style>
<svg viewBox="0 0 100 100" width="110" height="110">
  <defs>
    <radialGradient id="glass" cx="35%" cy="32%" r="65%">
      <stop offset="0%" stop-color="#F8D296" />
      <stop offset="48%" stop-color="#C9963B" />
      <stop offset="100%" stop-color="#5B3F12" />
    </radialGradient>
  </defs>
  <g class="wrap">
    <circle cx="50" cy="11" r="5" fill="none" stroke="#DFB463" stroke-width="2.5" />
    <rect x="42" y="15" width="16" height="9" rx="2" fill="#DFB463" />
    <circle cx="50" cy="56" r="31" fill="url(#glass)" />
    <ellipse cx="37" cy="40" rx="5.5" ry="10" transform="rotate(28 37 40)" fill="#fff" fill-opacity="0.32" />
    <path class="spark" d="M50 45 L53 53 L61 56 L53 59 L50 67 L47 59 L39 56 L47 53 Z" fill="#FFF8E2" transform-origin="50 56" />
  </g>
</svg>`,
  },
  {
    id: 'tpl-bell',
    label: 'Ringing Bell',
    category: 'bell',
    code: `<style>
  .bell {
    transform-origin: 50px 16px;
    animation: chime 2.8s ease-in-out infinite;
  }
  @keyframes chime {
    0%, 60%, 100% { transform: rotate(0deg); }
    72% { transform: rotate(12deg); }
    84% { transform: rotate(-11deg); }
    92% { transform: rotate(6deg); }
  }
</style>
<svg viewBox="0 0 100 100" width="110" height="110">
  <g class="bell">
    <line x1="50" y1="6" x2="50" y2="20" stroke="#DFB463" stroke-width="2.5" />
    <path d="M50 20 C34 20 30 48 24 68 H76 C70 48 66 20 50 20 Z" fill="#DFB463" stroke="#FFF1C2" stroke-width="1.5" />
    <ellipse cx="50" cy="68" rx="26" ry="5" fill="#7D581B" />
    <circle cx="50" cy="74" r="6" fill="#FCE5A8" />
    <circle cx="50" cy="20" r="6" fill="#C13838" />
  </g>
</svg>`,
  },
  {
    id: 'tpl-gift',
    label: 'Bouncing Gift',
    category: 'gift',
    code: `<style>
  .box {
    animation: hop 2.6s ease-in-out infinite;
  }
  @keyframes hop {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-7px); }
  }
</style>
<svg viewBox="0 0 100 100" width="110" height="110">
  <g class="box">
    <path d="M50 28 C34 12 24 22 38 30 Z" fill="#DFB463" />
    <path d="M50 28 C66 12 76 22 62 30 Z" fill="#DFB463" />
    <rect x="22" y="40" width="56" height="44" rx="5" fill="#A63433" />
    <rect x="18" y="30" width="64" height="14" rx="3" fill="#C44140" />
    <rect x="44" y="30" width="12" height="54" fill="#DFB463" />
    <rect x="22" y="57" width="56" height="10" fill="#DFB463" />
  </g>
</svg>`,
  },
  {
    id: 'tpl-blank',
    label: 'Blank Canvas',
    category: 'other',
    code: `<style>
  .badge {
    width: 84px;
    height: 84px;
    border-radius: 9999px;
    background: radial-gradient(circle at 30% 30%, #3a7a62, #123026);
    border: 2px solid #dfb463;
    display: grid;
    place-items: center;
    color: #faf3e2;
    font-weight: 600;
    font-size: 13px;
    animation: float 3s ease-in-out infinite;
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
</style>
<div class="badge">Joy</div>`,
  },
];

export const REPO_EXAMPLE_JSON = `{
  "title": "Glowing Paper Star",
  "creatorName": "Your Name",
  "creatorHandle": "yourhandle",
  "category": "ornament",
  "placement": "tree",
  "description": "A spinning brass star coded with pure SVG and CSS.",
  "medium": "SVG + CSS",
  "x": 50,
  "y": 46,
  "code": "<svg viewBox='0 0 100 100'>...</svg>"
}`;
