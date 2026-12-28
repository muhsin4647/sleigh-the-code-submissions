import { useMemo } from 'react';
import type { CSSProperties } from 'react';

interface SnowfallOverlayProps {
  active: boolean;
}

export function SnowfallOverlay({ active }: SnowfallOverlayProps) {
  const flakes = useMemo(() => {
    // Deterministic pseudo-random distribution so layout stays stable across renders
    return Array.from({ length: 34 }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 5113 + 17321) % 233280) / 233280;
      const r3 = ((i * 3191 + 9187) % 233280) / 233280;
      return {
        id: i,
        left: `${(r1 * 100).toFixed(2)}%`,
        size: Math.round(2 + r2 * 3.5),
        duration: `${(11 + r3 * 12).toFixed(1)}s`,
        delay: `-${(r2 * 18).toFixed(1)}s`,
        drift: `${Math.round(-36 + r1 * 72)}px`,
        opacity: (0.25 + r3 * 0.45).toFixed(2),
      };
    });
  }, []);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {flakes.map((f) => {
        const style = {
          left: f.left,
          top: '-16px',
          width: `${f.size}px`,
          height: `${f.size}px`,
          '--snow-duration': f.duration,
          '--snow-delay': f.delay,
          '--snow-drift': f.drift,
          '--snow-opacity': f.opacity,
        } as CSSProperties;
        return (
          <span
            key={f.id}
            style={style}
            className="animate-snow-flake absolute rounded-full bg-[#F5F8FA]"
          />
        );
      })}
    </div>
  );
}
