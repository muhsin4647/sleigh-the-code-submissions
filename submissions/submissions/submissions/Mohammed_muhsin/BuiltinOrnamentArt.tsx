import type { BuiltinArtId } from '../types/ornament';

interface BuiltinOrnamentArtProps {
  artId: BuiltinArtId;
  animate?: boolean;
  className?: string;
}

export function BuiltinOrnamentArt({
  artId,
  animate = true,
  className = 'w-full h-full',
}: BuiltinOrnamentArtProps) {
  switch (artId) {
    case 'north-star':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="ns-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.95" />
              <stop offset="42%" stopColor="#DFB463" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#DFB463" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ns-metal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2C6" />
              <stop offset="48%" stopColor="#DFB463" />
              <stop offset="100%" stopColor="#9C6F23" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="url(#ns-glow)" />
          <g className={animate ? 'anim-spin-slow' : undefined}>
            <path
              d="M60 12 L67 44 L96 28 L76 53 L108 60 L76 67 L96 92 L67 76 L60 108 L53 76 L24 92 L44 67 L12 60 L44 53 L24 28 L53 44 Z"
              fill="url(#ns-metal)"
              stroke="#FFF4CC"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
          <circle cx="60" cy="60" r="10" fill="#FFF7DC" />
          <circle cx="60" cy="60" r="4.5" fill="#C8973F" />
        </svg>
      );

    case 'brass-bells':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="bell-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FBE2A2" />
              <stop offset="45%" stopColor="#D7A447" />
              <stop offset="100%" stopColor="#855C18" />
            </linearGradient>
            <linearGradient id="bell-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D45352" />
              <stop offset="100%" stopColor="#852222" />
            </linearGradient>
          </defs>
          <g className={animate ? 'anim-bell-ring' : undefined}>
            <path d="M50 4 V20" stroke="#DFB463" strokeWidth="2.5" strokeLinecap="round" />
            {/* Left Bell */}
            <g transform="translate(36 42) rotate(-18)">
              <path
                d="M-14 22 C-13 6 -10 -12 0 -14 C10 -12 13 6 14 22 L19 28 H-19 Z"
                fill="url(#bell-gold)"
                stroke="#F5D993"
                strokeWidth="1"
              />
              <ellipse cx="0" cy="28" rx="19" ry="4" fill="#6E4B12" />
              <circle cx="0" cy="31" r="4.5" fill="#FBE2A2" />
              <path d="M-7 -4 C-8 6 -9 14 -10 20" stroke="#FFF4CE" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" fill="none" />
            </g>
            {/* Right Bell */}
            <g transform="translate(64 42) rotate(18)">
              <path
                d="M-14 22 C-13 6 -10 -12 0 -14 C10 -12 13 6 14 22 L19 28 H-19 Z"
                fill="url(#bell-gold)"
                stroke="#F5D993"
                strokeWidth="1"
              />
              <ellipse cx="0" cy="28" rx="19" ry="4" fill="#6E4B12" />
              <circle cx="0" cy="31" r="4.5" fill="#FBE2A2" />
              <path d="M-7 -4 C-8 6 -9 14 -10 20" stroke="#FFF4CE" strokeWidth="2" strokeOpacity="0.45" strokeLinecap="round" fill="none" />
            </g>
            {/* Ribbon Bow */}
            <path d="M50 24 C34 10 22 18 32 30 C39 34 46 28 50 24 Z" fill="url(#bell-ribbon)" />
            <path d="M50 24 C66 10 78 18 68 30 C61 34 54 28 50 24 Z" fill="url(#bell-ribbon)" />
            <path d="M47 26 L38 45 L44 43 L50 29 Z" fill="#9E2F2E" />
            <path d="M53 26 L62 45 L56 43 L50 29 Z" fill="#9E2F2E" />
            <circle cx="50" cy="24" r="5" fill="#E06260" stroke="#852222" strokeWidth="1" />
          </g>
        </svg>
      );

    case 'cranberry-bauble':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="cb-sphere" cx="35%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#F07C7B" />
              <stop offset="32%" stopColor="#C13838" />
              <stop offset="78%" stopColor="#6D161A" />
              <stop offset="100%" stopColor="#420C0E" />
            </radialGradient>
            <linearGradient id="cb-cap" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7329" />
              <stop offset="50%" stopColor="#F6DFA2" />
              <stop offset="100%" stopColor="#8E641D" />
            </linearGradient>
          </defs>
          <g className={animate ? 'anim-sway' : undefined}>
            <circle cx="50" cy="12" r="5.5" fill="none" stroke="#DFB463" strokeWidth="2.4" />
            <rect x="41" y="16" width="18" height="10" rx="2" fill="url(#cb-cap)" />
            <circle cx="50" cy="57" r="32" fill="url(#cb-sphere)" />
            {/* Gold decorative band */}
            <path
              d="M19 57 Q50 67 81 57"
              fill="none"
              stroke="#ECD08F"
              strokeWidth="2.2"
              strokeOpacity="0.85"
            />
            <path
              d="M21 50 Q50 58 79 50"
              fill="none"
              stroke="#ECD08F"
              strokeWidth="1.2"
              strokeDasharray="3 4"
              strokeOpacity="0.7"
            />
            {/* Snowflake emblem */}
            <g transform="translate(50 57)" stroke="#FAF3E2" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.9">
              <path d="M0 -11 V11 M-9.5 -5.5 L9.5 5.5 M9.5 -5.5 L-9.5 5.5" />
              <circle cx="0" cy="0" r="2.2" fill="#ECD08F" stroke="none" />
            </g>
            {/* Glossy highlight */}
            <ellipse cx="36" cy="40" rx="6" ry="11" transform="rotate(28 36 40)" fill="#FFFFFF" fillOpacity="0.28" />
          </g>
        </svg>
      );

    case 'nordic-sweater':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g className={animate ? 'anim-sway-alt' : undefined}>
            {/* Mini hanger */}
            <path d="M50 8 C50 4 55 4 55 8 C55 12 50 13 50 16" fill="none" stroke="#DFB463" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M50 16 L30 28 H70 Z" fill="none" stroke="#DFB463" strokeWidth="2" strokeLinejoin="round" />
            {/* Sweater body */}
            <path
              d="M34 28 L14 44 L23 54 L32 46 L31 82 H69 L68 46 L77 54 L86 44 L66 28 C61 34 39 34 34 28 Z"
              fill="#9E2F2E"
              stroke="#6A1B1B"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Cream collar & cuffs */}
            <path d="M35 28 C41 35 59 35 65 28" fill="none" stroke="#F5EFE4" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="31" y="76" width="38" height="6" rx="2" fill="#F5EFE4" />
            <path d="M16 44 L23 52" stroke="#F5EFE4" strokeWidth="4" strokeLinecap="round" />
            <path d="M84 44 L77 52" stroke="#F5EFE4" strokeWidth="4" strokeLinecap="round" />
            {/* Fair-isle knit pattern */}
            <path
              d="M32 45 L38 40 L44 45 L50 40 L56 45 L62 40 L68 45"
              fill="none"
              stroke="#F5EFE4"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <rect x="31.5" y="51" width="37" height="12" fill="#18382B" />
            {/* Diamonds inside band */}
            {[38, 50, 62].map((cx) => (
              <path
                key={cx}
                d={`M${cx} 53 L${cx + 4} 57 L${cx} 61 L${cx - 4} 57 Z`}
                fill="#DFB463"
              />
            ))}
            <path
              d="M32 69 L38 65 L44 69 L50 65 L56 69 L62 65 L68 69"
              fill="none"
              stroke="#F5EFE4"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'fractal-snowflake':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="sf-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E6F4FA" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#E6F4FA" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="44" fill="url(#sf-glow)" />
          <g className={animate ? 'anim-spin-slow' : undefined}>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <g key={angle} transform={`translate(50 50) rotate(${angle})`}>
                <line x1="0" y1="0" x2="0" y2="-36" stroke="#EDF6FB" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M0 -14 L-8 -21 M0 -14 L8 -21" stroke="#D2E8F5" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 -24 L-7 -30 M0 -24 L7 -30" stroke="#EDF6FB" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="0" cy="-36" r="2.2" fill="#FFFFFF" />
              </g>
            ))}
            <polygon points="50,41 58,45.5 58,54.5 50,59 42,54.5 42,45.5" fill="#BBDCEF" fillOpacity="0.4" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'striped-gift':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g className={animate ? 'anim-bob' : undefined}>
            <circle cx="50" cy="11" r="4.5" fill="none" stroke="#DFB463" strokeWidth="2" />
            {/* Bow */}
            <path d="M50 30 C36 14 24 22 36 33 Z" fill="#DFB463" stroke="#A67A2E" strokeWidth="1" />
            <path d="M50 30 C64 14 76 22 64 33 Z" fill="#DFB463" stroke="#A67A2E" strokeWidth="1" />
            <circle cx="50" cy="30" r="4.5" fill="#F6DDA0" />
            {/* Box body */}
            <rect x="22" y="42" width="56" height="44" rx="4" fill="#1F5140" stroke="#113126" strokeWidth="1.5" />
            {/* Diagonal subtle stripes */}
            <path d="M22 58 L38 42 M22 76 L56 42 M30 86 L74 42 M48 86 L78 56 M66 86 L78 74" stroke="#2D6A54" strokeWidth="3.5" strokeOpacity="0.7" />
            {/* Box lid */}
            <rect x="18" y="32" width="64" height="14" rx="3" fill="#27634E" stroke="#113126" strokeWidth="1.5" />
            {/* Vertical gold ribbon */}
            <rect x="44" y="32" width="12" height="54" fill="#DFB463" />
            <rect x="22" y="59" width="56" height="10" fill="#DFB463" />
            <rect x="46" y="32" width="3" height="54" fill="#FFF0C6" fillOpacity="0.4" />
          </g>
        </svg>
      );

    case 'candy-cane':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <clipPath id="cc-clip">
              <path
                d="M36 32 C36 16 66 16 66 34 V82 C66 87 54 87 54 82 V34 C54 28 48 28 48 32 C48 37 36 37 36 32 Z"
              />
            </clipPath>
          </defs>
          <g className={animate ? 'anim-sway' : undefined}>
            <circle cx="52" cy="10" r="4" fill="none" stroke="#DFB463" strokeWidth="2" />
            <path
              d="M36 32 C36 16 66 16 66 34 V82 C66 87 54 87 54 82 V34 C54 28 48 28 48 32 C48 37 36 37 36 32 Z"
              fill="#FAF5EC"
              stroke="#D8CCC0"
              strokeWidth="1.2"
            />
            <g clipPath="url(#cc-clip)" stroke="#C13838" strokeWidth="6.5">
              <line x1="28" y1="22" x2="72" y2="34" />
              <line x1="28" y1="36" x2="72" y2="48" />
              <line x1="28" y1="50" x2="72" y2="62" />
              <line x1="28" y1="64" x2="72" y2="76" />
              <line x1="28" y1="78" x2="72" y2="90" />
            </g>
            {/* Small holly bow */}
            <path d="M60 44 C48 38 45 47 56 48 Z" fill="#2A6B4A" />
            <path d="M60 44 C72 38 75 47 64 48 Z" fill="#2A6B4A" />
            <circle cx="60" cy="45" r="3" fill="#C13838" />
          </g>
        </svg>
      );

    case 'gingerbread':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g className={animate ? 'anim-sway-alt' : undefined}>
            <circle cx="50" cy="9" r="4" fill="none" stroke="#DFB463" strokeWidth="2" />
            {/* Cookie body */}
            <circle cx="50" cy="28" r="15" fill="#B5723D" stroke="#7A4620" strokeWidth="1.5" />
            <path
              d="M36 42 H20 C14 42 14 54 20 54 H34 L30 78 C29 85 40 87 43 80 L50 66 L57 80 C60 87 71 85 70 78 L66 54 H80 C86 54 86 42 80 42 H64 Z"
              fill="#B5723D"
              stroke="#7A4620"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Icing smile & eyes */}
            <circle cx="44" cy="25" r="2.3" fill="#FAF5EC" />
            <circle cx="56" cy="25" r="2.3" fill="#FAF5EC" />
            <path d="M43 32 Q50 38 57 32" fill="none" stroke="#FAF5EC" strokeWidth="2.2" strokeLinecap="round" />
            {/* Icing squiggles */}
            <path d="M22 44 Q25 49 28 44" fill="none" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round" />
            <path d="M72 44 Q75 49 78 44" fill="none" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round" />
            <path d="M33 74 Q37 78 41 74" fill="none" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round" />
            <path d="M59 74 Q63 78 67 74" fill="none" stroke="#FAF5EC" strokeWidth="2" strokeLinecap="round" />
            {/* Gumdrop buttons */}
            <circle cx="50" cy="48" r="3.4" fill="#C13838" />
            <circle cx="50" cy="57" r="3.4" fill="#2A6B4A" />
            {/* Mini bow tie */}
            <path d="M50 40 L43 37 V43 Z M50 40 L57 37 V43 Z" fill="#C13838" />
          </g>
        </svg>
      );

    case 'hearth-lantern':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="hl-light" cx="50%" cy="62%" r="45%">
              <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#DFB463" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#DFB463" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className={animate ? 'anim-sway' : undefined}>
            <circle cx="50" cy="56" r="38" fill="url(#hl-light)" />
            <circle cx="50" cy="12" r="5" fill="none" stroke="#DFB463" strokeWidth="2.4" />
            {/* Lantern roof */}
            <path d="M34 30 L50 18 L66 30 Z" fill="#2C2620" stroke="#DFB463" strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="30" y="30" width="40" height="5" rx="1.5" fill="#1F1B16" stroke="#DFB463" strokeWidth="1.2" />
            {/* Glass frame */}
            <rect x="34" y="35" width="32" height="40" fill="#FFE6A3" fillOpacity="0.24" stroke="#DFB463" strokeWidth="2" />
            <line x1="50" y1="35" x2="50" y2="75" stroke="#DFB463" strokeWidth="1.2" strokeOpacity="0.6" />
            {/* Candle */}
            <rect x="45" y="57" width="10" height="17" rx="1.5" fill="#FBF3E0" />
            <path
              className={animate ? 'anim-flicker' : undefined}
              d="M50 42 C45 50 46 56 50 56 C54 56 55 50 50 42 Z"
              fill="#FFCE5C"
            />
            <circle cx="50" cy="52" r="2.2" fill="#FFF9E6" />
            {/* Base */}
            <rect x="29" y="75" width="42" height="6" rx="2" fill="#1F1B16" stroke="#DFB463" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'origami-reindeer':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g className={animate ? 'anim-sway-alt' : undefined}>
            <line x1="50" y1="6" x2="50" y2="24" stroke="#DFB463" strokeWidth="2" />
            {/* Antlers */}
            <path d="M40 30 L30 16 M35 23 L40 16 M33 21 L25 22" stroke="#D9A85B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M60 30 L70 16 M65 23 L60 16 M67 21 L75 22" stroke="#D9A85B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            {/* Geometric ears */}
            <polygon points="39,34 22,28 32,44" fill="#9E653B" stroke="#F0CFA6" strokeWidth="0.9" />
            <polygon points="61,34 78,28 68,44" fill="#8C5630" stroke="#F0CFA6" strokeWidth="0.9" />
            {/* Faceted head */}
            <polygon points="50,28 33,44 50,58" fill="#C48350" stroke="#F0CFA6" strokeWidth="0.8" />
            <polygon points="50,28 67,44 50,58" fill="#A86B3D" stroke="#F0CFA6" strokeWidth="0.8" />
            <polygon points="33,44 50,58 40,78" fill="#B57544" stroke="#F0CFA6" strokeWidth="0.8" />
            <polygon points="67,44 50,58 60,78" fill="#8A522C" stroke="#F0CFA6" strokeWidth="0.8" />
            <polygon points="50,58 40,78 60,78" fill="#D49B6A" stroke="#F0CFA6" strokeWidth="0.8" />
            {/* Glowing red nose */}
            <circle cx="50" cy="78" r="7.5" fill="#D43B3B" fillOpacity="0.35" className={animate ? 'anim-nose-glow' : undefined} />
            <circle cx="50" cy="78" r="5" fill="#D93F3E" />
            <circle cx="48.5" cy="76.5" r="1.4" fill="#FFC4C4" />
            {/* Eyes */}
            <circle cx="42" cy="49" r="2" fill="#1C1410" />
            <circle cx="58" cy="49" r="2" fill="#1C1410" />
          </g>
        </svg>
      );

    case 'snowglobe-cabin':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <clipPath id="sg-globe">
              <circle cx="50" cy="48" r="30" />
            </clipPath>
            <radialGradient id="sg-sky" cx="50%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#2A4D62" />
              <stop offset="100%" stopColor="#0F202B" />
            </radialGradient>
          </defs>
          <g className={animate ? 'anim-bob' : undefined}>
            <circle cx="50" cy="11" r="4.5" fill="none" stroke="#DFB463" strokeWidth="2" />
            {/* Globe interior */}
            <g clipPath="url(#sg-globe)">
              <circle cx="50" cy="48" r="30" fill="url(#sg-sky)" />
              {/* Snowy ground */}
              <path d="M18 64 Q50 56 82 64 V82 H18 Z" fill="#ECF2F6" />
              {/* Mini pine */}
              <polygon points="34,44 26,62 42,62" fill="#1A4535" />
              {/* Tiny cabin */}
              <rect x="46" y="48" width="22" height="15" fill="#6E4427" />
              <polygon points="43,49 57,37 71,49" fill="#F2F6F8" stroke="#D1DCE3" strokeWidth="1" />
              <rect x="52" y="53" width="6" height="6" fill="#FFD97D" />
              {/* Animated snowflakes inside dome */}
              {animate && (
                <>
                  <circle cx="32" cy="30" r="1.6" fill="#FFFFFF" className="anim-mini-snow" style={{ animationDelay: '0s' }} />
                  <circle cx="48" cy="24" r="1.4" fill="#FFFFFF" className="anim-mini-snow" style={{ animationDelay: '0.8s' }} />
                  <circle cx="66" cy="32" r="1.7" fill="#FFFFFF" className="anim-mini-snow" style={{ animationDelay: '1.5s' }} />
                  <circle cx="40" cy="22" r="1.2" fill="#FFFFFF" className="anim-mini-snow" style={{ animationDelay: '2.1s' }} />
                </>
              )}
            </g>
            {/* Glass outline & reflection */}
            <circle cx="50" cy="48" r="30" fill="none" stroke="#C5DDE8" strokeWidth="1.8" strokeOpacity="0.65" />
            <path d="M29 36 A24 24 0 0 1 45 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.45" />
            {/* Wooden pedestal base */}
            <path d="M30 74 H70 L74 86 H26 Z" fill="#5E3A22" stroke="#DFB463" strokeWidth="1.2" strokeLinejoin="round" />
            <rect x="34" y="78" width="32" height="3" rx="1.5" fill="#DFB463" />
          </g>
        </svg>
      );

    case 'robin-bird':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g className={animate ? 'anim-sway-alt' : undefined}>
            <circle cx="48" cy="11" r="4" fill="none" stroke="#DFB463" strokeWidth="2" />
            <line x1="48" y1="15" x2="48" y2="32" stroke="#DFB463" strokeWidth="1.6" />
            {/* Tail */}
            <path d="M28 54 L12 48 L15 58 L28 60 Z" fill="#4D3A2D" />
            {/* Body */}
            <ellipse cx="48" cy="54" rx="22" ry="18" fill="#5D4433" />
            {/* Red robin breast */}
            <path d="M40 42 C58 38 72 48 66 64 C56 72 42 70 36 58 Z" fill="#C94A38" />
            {/* Wing */}
            <path d="M34 50 C44 48 52 54 46 64 C38 66 30 60 34 50 Z" fill="#3E2D22" />
            {/* Beak & Eye */}
            <polygon points="69,48 80,50 69,54" fill="#DFB463" />
            <circle cx="62" cy="46" r="2.6" fill="#14110F" />
            <circle cx="63" cy="45" r="0.9" fill="#FFFFFF" />
            {/* Little perch */}
            <line x1="22" y1="74" x2="78" y2="74" stroke="#6E492D" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M45 71 V74 M54 71 V74" stroke="#DFB463" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'holly-wreath':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g className={animate ? 'anim-sway' : undefined}>
            <circle cx="50" cy="10" r="4.5" fill="none" stroke="#DFB463" strokeWidth="2" />
            <circle cx="50" cy="52" r="24" fill="none" stroke="#1E4D36" strokeWidth="14" />
            <circle cx="50" cy="52" r="24" fill="none" stroke="#2D6E4E" strokeWidth="8" strokeDasharray="10 6" />
            {/* Berries */}
            {[
              [50, 28], [67, 36], [74, 52], [67, 68], [33, 68], [26, 52], [33, 36],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="3.4" fill="#C13838" />
                <circle cx={x - 1} cy={y - 1} r="1" fill="#F4A0A0" />
              </g>
            ))}
            {/* Bottom ribbon bow */}
            <path d="M50 74 C36 66 34 80 46 79 Z" fill="#C13838" />
            <path d="M50 74 C64 66 66 80 54 79 Z" fill="#C13838" />
            <circle cx="50" cy="75" r="3.8" fill="#DFB463" />
          </g>
        </svg>
      );

    case 'running-santa':
      return (
        <svg viewBox="0 0 140 120" className={className} aria-hidden="true">
          <g className={animate ? 'anim-santa-bounce' : undefined}>
            {/* Shadow on ground */}
            <ellipse cx="68" cy="108" rx="34" ry="5" fill="#000000" fillOpacity="0.3" />
            {/* Gift sack slung behind */}
            <path
              d="M16 58 C6 42 18 22 40 30 L50 56 C44 74 22 76 16 58 Z"
              fill="#7A4929"
              stroke="#4D2D18"
              strokeWidth="1.5"
            />
            <path d="M38 30 L48 22" stroke="#DFB463" strokeWidth="3" strokeLinecap="round" />
            {/* Back leg */}
            <g className={animate ? 'anim-leg-b' : undefined} style={{ transformOrigin: '66px 78px' }}>
              <rect x="61" y="76" width="12" height="22" rx="5" fill="#9E2424" />
              <path d="M60 94 H77 C81 94 82 103 77 103 H58 Z" fill="#1C1917" />
            </g>
            {/* Front leg */}
            <g className={animate ? 'anim-leg-a' : undefined} style={{ transformOrigin: '72px 78px' }}>
              <rect x="67" y="76" width="12" height="22" rx="5" fill="#C13838" />
              <path d="M66 94 H83 C87 94 88 103 83 103 H64 Z" fill="#1C1917" />
            </g>
            {/* Red coat torso */}
            <path d="M46 46 C48 36 82 36 86 48 L89 78 H45 Z" fill="#C93838" />
            {/* White coat trim & belt */}
            <rect x="44" y="74" width="46" height="7" rx="3.5" fill="#FAF5EC" />
            <rect x="46" y="61" width="42" height="7" fill="#1C1917" />
            <rect x="64" y="59.5" width="10" height="10" rx="1.5" fill="none" stroke="#DFB463" strokeWidth="2.4" />
            {/* Front arm holding sack strap */}
            <path d="M56 49 L41 37" stroke="#C93838" strokeWidth="10" strokeLinecap="round" />
            <circle cx="40" cy="36" r="5" fill="#1C1917" />
            {/* Reaching forward arm */}
            <path d="M80 48 L102 42" stroke="#C93838" strokeWidth="10" strokeLinecap="round" />
            <circle cx="104" cy="42" r="5" fill="#FAF5EC" />
            {/* Head */}
            <circle cx="72" cy="30" r="14" fill="#F4C7A8" />
            {/* Fluffy flying beard */}
            <path
              d="M62 32 C56 38 48 44 46 52 C56 54 74 52 84 40 C86 35 84 30 78 30 Z"
              fill="#FAF5EC"
            />
            {/* Rosy cheek & eye */}
            <circle cx="79" cy="27" r="2" fill="#1C1917" />
            <circle cx="82" cy="32" r="2.6" fill="#E37D73" fillOpacity="0.65" />
            {/* Santa hat flying back */}
            <path d="M58 23 C54 10 34 8 24 22 L46 25 Z" fill="#C93838" />
            <ellipse cx="70" cy="22" rx="16" ry="5" fill="#FAF5EC" />
            <circle cx="23" cy="22" r="5" fill="#FAF5EC" />
          </g>
        </svg>
      );

    default:
      return null;
  }
}
