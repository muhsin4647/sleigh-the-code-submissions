import { useMemo } from 'react';
import type { Ornament } from '../types/ornament';
import { buildOrnamentSrcDoc } from '../utils/sandbox';
import { BuiltinOrnamentArt } from './BuiltinOrnamentArt';

interface OrnamentRendererProps {
  ornament: Ornament;
  animate?: boolean;
  className?: string;
}

/**
 * Renders an ornament safely:
 * - Curated built-ins use declarative React SVG art for zero-flicker 60fps performance.
 * - Community-submitted custom code runs inside a strictly sandboxed iframe with CSP
 *   blocking external network requests, navigation, and parent DOM access.
 */
export function OrnamentRenderer({
  ornament,
  animate = true,
  className = 'w-full h-full',
}: OrnamentRendererProps) {
  const srcDoc = useMemo(() => {
    if (ornament.builtinArtId) return '';
    return buildOrnamentSrcDoc(ornament.code);
  }, [ornament.builtinArtId, ornament.code]);

  if (ornament.builtinArtId) {
    return (
      <BuiltinOrnamentArt
        artId={ornament.builtinArtId}
        animate={animate}
        className={className}
      />
    );
  }

  return (
    <iframe
      title={`${ornament.title} by ${ornament.creatorName}`}
      sandbox="allow-scripts"
      srcDoc={srcDoc}
      className={`${className} border-0 bg-transparent pointer-events-none select-none`}
      loading="lazy"
    />
  );
}
