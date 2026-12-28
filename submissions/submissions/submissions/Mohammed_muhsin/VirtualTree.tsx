import { useRef, useState } from 'react';
import { Move, Snowflake, Sparkles, Tag } from 'lucide-react';
import type { LightMode, Ornament } from '../types/ornament';
import { OrnamentRenderer } from './OrnamentRenderer';
import { SnowfallOverlay } from './SnowfallOverlay';

interface VirtualTreeProps {
  ornaments: Ornament[];
  lightMode: LightMode;
  snowActive: boolean;
  showLabels: boolean;
  rearrangeMode: boolean;
  onCycleLights: () => void;
  onToggleSnow: () => void;
  onToggleLabels: () => void;
  onToggleRearrange: () => void;
  onSelectOrnament: (ornament: Ornament) => void;
  onMoveOrnament: (id: string, x: number, y: number) => void;
  onOpenSubmit: () => void;
  movingId: string | null;
  onSetMovingId: (id: string | null) => void;
}

const FAIRY_LIGHTS: Array<{ cx: number; cy: number; r: number; delay: string; warm: boolean }> = [
  // Tier 1
  { cx: 282, cy: 136, r: 4, delay: '0.1s', warm: true },
  { cx: 304, cy: 146, r: 3.6, delay: '0.9s', warm: false },
  { cx: 324, cy: 150, r: 4, delay: '1.7s', warm: true },
  // Tier 2
  { cx: 254, cy: 204, r: 4.2, delay: '0.4s', warm: true },
  { cx: 279, cy: 218, r: 3.8, delay: '1.2s', warm: false },
  { cx: 306, cy: 222, r: 4.2, delay: '2.0s', warm: true },
  { cx: 332, cy: 216, r: 3.6, delay: '0.6s', warm: false },
  { cx: 351, cy: 204, r: 4.1, delay: '1.5s', warm: true },
  // Tier 3
  { cx: 222, cy: 286, r: 4.2, delay: '0.8s', warm: true },
  { cx: 250, cy: 304, r: 3.8, delay: '1.9s', warm: false },
  { cx: 282, cy: 312, r: 4.4, delay: '0.2s', warm: true },
  { cx: 316, cy: 311, r: 3.8, delay: '1.1s', warm: false },
  { cx: 348, cy: 302, r: 4.3, delay: '2.2s', warm: true },
  { cx: 378, cy: 284, r: 4.0, delay: '0.5s', warm: false },
  // Tier 4
  { cx: 192, cy: 374, r: 4.4, delay: '1.3s', warm: true },
  { cx: 226, cy: 392, r: 4.0, delay: '0.3s', warm: false },
  { cx: 262, cy: 403, r: 4.5, delay: '1.8s', warm: true },
  { cx: 300, cy: 406, r: 4.0, delay: '0.7s', warm: false },
  { cx: 338, cy: 401, r: 4.4, delay: '2.1s', warm: true },
  { cx: 374, cy: 390, r: 3.9, delay: '1.0s', warm: false },
  { cx: 408, cy: 372, r: 4.2, delay: '1.6s', warm: true },
  // Tier 5
  { cx: 158, cy: 472, r: 4.5, delay: '0.2s', warm: true },
  { cx: 198, cy: 492, r: 4.1, delay: '1.4s', warm: false },
  { cx: 242, cy: 505, r: 4.6, delay: '0.9s', warm: true },
  { cx: 286, cy: 511, r: 4.1, delay: '2.3s', warm: false },
  { cx: 330, cy: 508, r: 4.5, delay: '0.5s', warm: true },
  { cx: 374, cy: 498, r: 4.0, delay: '1.7s', warm: false },
  { cx: 416, cy: 484, r: 4.4, delay: '1.1s', warm: true },
  { cx: 444, cy: 468, r: 4.0, delay: '0.4s', warm: false },
];

export function VirtualTree({
  ornaments,
  lightMode,
  snowActive,
  showLabels,
  rearrangeMode,
  onCycleLights,
  onToggleSnow,
  onToggleLabels,
  onToggleRearrange,
  onSelectOrnament,
  onMoveOrnament,
  onOpenSubmit,
  movingId,
  onSetMovingId,
}: VirtualTreeProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const topperOrnaments = ornaments.filter((o) => o.placement === 'topper');
  const treeOrnaments = ornaments.filter((o) => o.placement === 'tree');
  const groundOrnaments = ornaments.filter((o) => o.placement === 'ground');

  const activeMoving = movingId ? ornaments.find((o) => o.id === movingId) : null;

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rearrangeMode || !movingId || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const x = Math.max(18, Math.min(82, Math.round(rawX * 10) / 10));
    const y = Math.max(15, Math.min(80, Math.round(rawY * 10) / 10));
    onMoveOrnament(movingId, x, y);
    onSetMovingId(null);
  };

  return (
    <section
      id="tree"
      aria-label="Interactive Virtual Christmas Tree"
      className="relative w-full min-h-[760px] lg:min-h-[820px] flex flex-col justify-between overflow-hidden border-b border-[#D8C7A6]/12"
    >
      {/* Background Winter Room Photograph */}
      <div className="absolute inset-0 z-0 bg-[#0B1612]">
        <img
          src="/src/assets/images/winter_window_backdrop_1798435263875.jpg"
          alt="Twilight winter living room with snow falling outside an arched window"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
        {/* Measured scrim for crisp editorial contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07100D]/75 via-[#0B1612]/38 to-[#0B1612]/96" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07100D]/85 via-transparent to-[#07100D]/78" />
        {/* Warm hearth glow right behind the tree */}
        <div
          className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full pointer-events-none transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(circle, rgba(223,180,99,0.16) 0%, rgba(28,68,52,0.18) 42%, rgba(11,22,18,0) 72%)',
            opacity: lightMode === 'off' ? 0.35 : 1,
          }}
        />
      </div>

      {/* Gentle Snowfall Overlay */}
      <SnowfallOverlay active={snowActive} />

      {/* Main Split Stage: Editorial Title + Centerpiece Virtual Tree */}
      <div className="relative z-20 max-w-[1280px] w-full mx-auto px-6 lg:px-10 pt-10 lg:pt-12 pb-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-4 flex flex-col items-start text-left z-30">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DFB463]/90 mb-4">
            Community Showcase · Winter 2026
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] font-medium text-[#FAF7F2] text-balance tracking-tight">
            Code what you would hang on the tree
          </h1>
          <p className="mt-5 text-[15px] leading-relaxed text-[#C4D0C9] max-w-sm">
            Instead of building a whole tree, everyone codes a single element — a
            swinging bell, knit sweater, fractal snowflake, or running Santa Claus —
            displayed here with its creator&apos;s name.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenSubmit}
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#DFB463] text-[#0B1612] hover:bg-[#ECD08F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F2]"
            >
              Hang Your Creation
            </button>
            <a
              href="#gallery"
              className="px-5 py-2.5 text-sm font-medium rounded-lg border border-[#D8C7A6]/30 text-[#F5EFE4] hover:border-[#DFB463]/70 hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB463]"
            >
              Browse Gallery
            </a>
          </div>

          <p className="mt-6 text-xs text-[#92A298] leading-relaxed">
            Click any ornament or running animation on the tree to inspect its live
            preview and source code.
          </p>
        </div>

        {/* Center / Right Majestic Virtual Christmas Tree */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center relative">
          {rearrangeMode && (
            <div className="mb-3 px-4 py-2 rounded-lg bg-[#152821]/95 border border-[#DFB463]/45 text-xs text-[#F5EFE4] flex items-center gap-3">
              <span>
                {activeMoving
                  ? `Click anywhere on the pine boughs to place "${activeMoving.title}".`
                  : 'Click any ornament on the tree to pick it up and move it.'}
              </span>
              {activeMoving && (
                <button
                  type="button"
                  onClick={() => onSetMovingId(null)}
                  className="text-[#DFB463] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          )}

          <div
            ref={stageRef}
            onClick={handleStageClick}
            className={`relative w-full max-w-[600px] aspect-[600/660] select-none ${
              rearrangeMode && movingId ? 'cursor-crosshair' : ''
            }`}
          >
            {/* Layered Illustrated Evergreen Pine SVG */}
            <svg
              viewBox="0 0 600 660"
              className="w-full h-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
              role="img"
              aria-label="Virtual Evergreen Christmas Tree decorated with community coded ornaments"
            >
              <defs>
                <linearGradient id="pine-deep" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1E4D39" />
                  <stop offset="100%" stopColor="#0D291E" />
                </linearGradient>
                <linearGradient id="pine-mid" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#286349" />
                  <stop offset="100%" stopColor="#113224" />
                </linearGradient>
                <linearGradient id="pine-front" x1="20%" y1="0%" x2="80%" y2="100%">
                  <stop offset="0%" stopColor="#317557" />
                  <stop offset="100%" stopColor="#133828" />
                </linearGradient>
                <linearGradient id="trunk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B2416" />
                  <stop offset="45%" stopColor="#613D26" />
                  <stop offset="100%" stopColor="#2A190E" />
                </linearGradient>
                <radialGradient id="bulb-warm" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF7D6" stopOpacity="1" />
                  <stop offset="40%" stopColor="#FFD26A" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#FFD26A" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="bulb-soft" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                  <stop offset="45%" stopColor="#F5DE9B" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#F5DE9B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft shadow beneath tree skirt */}
              <ellipse cx="300" cy="614" rx="220" ry="26" fill="#040A08" fillOpacity="0.72" />

              {/* Woven Linen Tree Skirt */}
              <ellipse cx="300" cy="604" rx="146" ry="22" fill="#EAE0CE" fillOpacity="0.92" />
              <ellipse cx="300" cy="604" rx="146" ry="22" fill="none" stroke="#C5B392" strokeWidth="2" />
              <ellipse cx="300" cy="604" rx="130" ry="17" fill="none" stroke="#DFB463" strokeWidth="1" strokeDasharray="6 6" />

              {/* Tree Trunk */}
              <rect x="274" y="520" width="52" height="84" rx="6" fill="url(#trunk-grad)" />

              {/* Tier 5 (Bottom broadest boughs) */}
              <path
                d="M300 326 L108 506 Q162 536 220 518 Q260 546 300 532 Q340 546 380 518 Q438 536 492 506 Z"
                fill="url(#pine-deep)"
              />
              <path
                d="M300 330 L126 496 Q178 524 234 508 Q268 532 300 518 Q332 532 366 508 Q422 524 474 496 Z"
                fill="url(#pine-mid)"
              />

              {/* Tier 4 */}
              <path
                d="M300 246 L142 406 Q192 432 238 416 Q270 438 300 426 Q330 438 362 416 Q408 432 458 406 Z"
                fill="url(#pine-deep)"
              />
              <path
                d="M300 250 L156 396 Q200 420 244 406 Q272 426 300 416 Q328 426 356 406 Q400 420 444 396 Z"
                fill="url(#pine-mid)"
              />

              {/* Tier 3 */}
              <path
                d="M300 174 L176 312 Q218 336 258 322 Q280 338 300 330 Q320 338 342 322 Q382 336 424 312 Z"
                fill="url(#pine-deep)"
              />
              <path
                d="M300 178 L188 302 Q226 324 264 312 Q284 326 300 318 Q316 326 336 312 Q374 324 412 302 Z"
                fill="url(#pine-front)"
              />

              {/* Tier 2 */}
              <path
                d="M300 112 L212 224 Q246 244 274 232 Q288 242 300 236 Q312 242 326 232 Q354 244 388 224 Z"
                fill="url(#pine-deep)"
              />
              <path
                d="M300 116 L222 216 Q252 234 278 222 Q290 232 300 226 Q310 232 322 222 Q348 234 378 216 Z"
                fill="url(#pine-front)"
              />

              {/* Tier 1 (Top crown) */}
              <path
                d="M300 54 L244 152 Q272 168 300 156 Q328 168 356 152 Z"
                fill="url(#pine-front)"
              />

              {/* Subtle Golden Garland Wire */}
              <g fill="none" stroke="#DFB463" strokeOpacity={lightMode === 'off' ? 0.18 : 0.42} strokeWidth="1.4">
                <path d="M266 130 Q300 162 338 142" />
                <path d="M238 196 Q300 238 366 196" />
                <path d="M206 276 Q300 330 392 276" />
                <path d="M172 364 Q300 426 426 364" />
                <path d="M138 462 Q300 530 462 462" />
              </g>

              {/* Fairy Lights */}
              {lightMode !== 'off' &&
                FAIRY_LIGHTS.map((light, i) => (
                  <g
                    key={i}
                    className={lightMode === 'twinkle' ? 'anim-twinkle' : undefined}
                    style={{ animationDelay: light.delay }}
                  >
                    <circle
                      cx={light.cx}
                      cy={light.cy}
                      r={light.r * 3.1}
                      fill={light.warm ? 'url(#bulb-warm)' : 'url(#bulb-soft)'}
                    />
                    <circle
                      cx={light.cx}
                      cy={light.cy}
                      r={light.r * 0.85}
                      fill={light.warm ? '#FFF4C8' : '#FFFFFF'}
                    />
                  </g>
                ))}

              {/* Wrapped Gifts Resting Under the Tree */}
              {/* Left crimson gift */}
              <g transform="translate(174 552)">
                <rect x="0" y="10" width="54" height="44" rx="3" fill="#8E2928" />
                <rect x="-3" y="4" width="60" height="10" rx="2" fill="#A83231" />
                <rect x="22" y="4" width="10" height="50" fill="#DFB463" />
                <path d="M27 4 C16 -8 10 2 22 6 Z M27 4 C38 -8 44 2 32 6 Z" fill="#DFB463" />
              </g>
              {/* Small gold front-left box */}
              <g transform="translate(226 576)">
                <rect x="0" y="6" width="38" height="30" rx="2.5" fill="#C49642" />
                <rect x="15" y="6" width="8" height="30" fill="#163E30" />
                <rect x="0" y="18" width="38" height="7" fill="#163E30" />
              </g>
              {/* Right pine-cream gift */}
              <g transform="translate(362 558)">
                <rect x="0" y="8" width="58" height="40" rx="3" fill="#E8DEC8" />
                <rect x="-3" y="2" width="64" height="10" rx="2" fill="#F5EFE0" />
                <rect x="24" y="2" width="10" height="46" fill="#9E2F2E" />
                <path d="M29 2 C18 -9 12 0 24 4 Z M29 2 C40 -9 46 0 34 4 Z" fill="#9E2F2E" />
              </g>
            </svg>

            {/* Tree Topper Slot */}
            {topperOrnaments.slice(0, 1).map((topper) => (
              <button
                key={topper.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrnament(topper);
                }}
                onMouseEnter={() => setHoveredId(topper.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ left: '50%', top: '7.8%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-[14%] aspect-square flex items-center justify-center transition-transform duration-200 hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB463] rounded-full z-20"
                aria-label={`${topper.title} by ${topper.creatorName}`}
              >
                <OrnamentRenderer ornament={topper} />
                {(hoveredId === topper.id || showLabels) && (
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#0B1612]/92 border border-[#D8C7A6]/30 text-[11px] text-[#FAF7F2] whitespace-nowrap shadow-lg">
                    {topper.title} · <span className="text-[#DFB463]">{topper.creatorName}</span>
                  </span>
                )}
              </button>
            ))}

            {/* Hanging Tree Ornaments */}
            {treeOrnaments.map((orn) => {
              const isSelectedForMove = movingId === orn.id;
              const isHovered = hoveredId === orn.id;
              const sizePercent = 9.4 * (orn.scale ?? 1);
              return (
                <button
                  key={orn.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (rearrangeMode) {
                      onSetMovingId(isSelectedForMove ? null : orn.id);
                    } else {
                      onSelectOrnament(orn);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(orn.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    left: `${orn.x}%`,
                    top: `${orn.y}%`,
                    width: `${sizePercent}%`,
                  }}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 aspect-square flex items-center justify-center rounded-full transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB463] ${
                    isHovered || isSelectedForMove ? 'scale-125 z-30' : 'hover:scale-120 z-20'
                  } ${
                    isSelectedForMove
                      ? 'ring-2 ring-[#DFB463] bg-[#DFB463]/15'
                      : ''
                  }`}
                  aria-label={`${orn.title} by ${orn.creatorName}`}
                >
                  <OrnamentRenderer ornament={orn} />
                  {(isHovered || showLabels) && (
                    <span
                      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#07100D]/92 border border-[#D8C7A6]/25 text-[11px] leading-tight text-[#FAF7F2] whitespace-nowrap shadow-xl transition-opacity ${
                        showLabels ? 'bottom-[-1.6rem] opacity-95' : '-top-8 opacity-100'
                      }`}
                    >
                      <span className="font-medium">{orn.title}</span>
                      <span className="text-[#92A298] mx-1">·</span>
                      <span className="text-[#DFB463]">{orn.creatorName}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Animated Ground Track (Running Santa Claus + any ground creations) */}
      {groundOrnaments.length > 0 && (
        <div
          className="relative z-20 w-full h-[96px] overflow-hidden border-t border-[#D8C7A6]/10 bg-gradient-to-t from-[#07100D] via-[#0B1612]/60 to-transparent"
          aria-label="Animated creations crossing below the tree"
        >
          {groundOrnaments.map((runner, idx) => (
            <button
              key={runner.id}
              type="button"
              onClick={() => onSelectOrnament(runner)}
              style={{ animationDelay: `-${idx * 6.5}s` }}
              className="anim-santa-track absolute bottom-2 left-0 flex items-end gap-2 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB463] rounded-lg"
              aria-label={`Inspect ${runner.title} by ${runner.creatorName}`}
            >
              <span className="w-[104px] h-[86px] block">
                <OrnamentRenderer ornament={runner} />
              </span>
              <span className="mb-3 px-2.5 py-1 rounded-md bg-[#07100D]/88 border border-[#D8C7A6]/25 text-[11px] text-[#FAF7F2] whitespace-nowrap opacity-90 group-hover:opacity-100 group-hover:border-[#DFB463]/60 transition-colors">
                {runner.title} · <span className="text-[#DFB463]">{runner.creatorName}</span>
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Understated Scene Controls Bar */}
      <div className="relative z-30 bg-[#07100D]/90 border-t border-[#D8C7A6]/12">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#92A298] tabular-nums">
            <span className="text-[#F5EFE4] font-medium">{ornaments.length} creations hung</span>
            <span aria-hidden="true">·</span>
            <span>
              {new Set(ornaments.map((o) => o.creatorName)).size} creators
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {ornaments.reduce((sum, o) => sum + o.likes, 0)} cheers
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onCycleLights}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-[#D8C7A6]/20 text-[#F5EFE4] hover:border-[#DFB463]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#DFB463]" />
              <span>
                Lights: {lightMode === 'twinkle' ? 'Twinkle' : lightMode === 'steady' ? 'Steady' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleSnow}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                snowActive
                  ? 'border-[#DFB463]/50 bg-[#DFB463]/10 text-[#FAF7F2]'
                  : 'border-[#D8C7A6]/20 text-[#C4D0C9] hover:border-[#DFB463]/50'
              }`}
            >
              <Snowflake className="w-3.5 h-3.5 text-[#DFB463]" />
              <span>Snow: {snowActive ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLabels}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showLabels
                  ? 'border-[#DFB463]/50 bg-[#DFB463]/10 text-[#FAF7F2]'
                  : 'border-[#D8C7A6]/20 text-[#C4D0C9] hover:border-[#DFB463]/50'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-[#DFB463]" />
              <span>Labels: {showLabels ? 'Shown' : 'Hover'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleRearrange}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rearrangeMode
                  ? 'border-[#DFB463] bg-[#DFB463] text-[#0B1612]'
                  : 'border-[#D8C7A6]/20 text-[#C4D0C9] hover:border-[#DFB463]/50'
              }`}
            >
              <Move className="w-3.5 h-3.5" />
              <span>{rearrangeMode ? 'Done Moving' : 'Rearrange'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
