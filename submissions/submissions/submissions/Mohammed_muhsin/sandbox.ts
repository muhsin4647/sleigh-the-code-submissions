/**
 * Builds a strictly sandboxed HTML document for previewing user-submitted
 * ornament code inside `<iframe sandbox="allow-scripts">`.
 *
 * External scripts, stylesheets, images, forms, and parent navigation are
 * blocked via Content-Security-Policy so participant creations run safely
 * in isolation.
 */
export function buildOrnamentSrcDoc(rawCode: string): string {
  const safeCode = rawCode.trim();
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta
  http-equiv="Content-Security-Policy"
  content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; font-src data:;"
/>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    font-family: system-ui, -apple-system, sans-serif;
  }
  .ornament-stage {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }
  svg {
    max-width: 92%;
    max-height: 92%;
    overflow: visible;
  }
</style>
</head>
<body>
  <div class="ornament-stage">${safeCode}</div>
</body>
</html>`;
}

/** Validates an imported JSON object to make sure it matches the Ornament schema safely. */
export function sanitizeImportedOrnament(input: unknown): {
  valid: boolean;
  error?: string;
  data?: {
    title: string;
    creatorName: string;
    creatorHandle?: string;
    category: 'ornament' | 'bell' | 'gift' | 'sweater' | 'snowflake' | 'animation' | 'other';
    placement: 'tree' | 'topper' | 'ground';
    description: string;
    medium: string;
    code: string;
    x: number;
    y: number;
    scale: number;
  };
} {
  if (!input || typeof input !== 'object') {
    return { valid: false, error: 'JSON must be an object or array of ornament objects.' };
  }
  const obj = input as Record<string, unknown>;
  const title = typeof obj.title === 'string' ? obj.title.trim().slice(0, 60) : '';
  const creatorName = typeof obj.creatorName === 'string' ? obj.creatorName.trim().slice(0, 50) : '';
  const code = typeof obj.code === 'string' ? obj.code.trim().slice(0, 24000) : '';

  if (!title || !creatorName || !code) {
    return {
      valid: false,
      error: 'Each ornament must include non-empty title, creatorName, and code fields.',
    };
  }

  const allowedCategories = ['ornament', 'bell', 'gift', 'sweater', 'snowflake', 'animation', 'other'] as const;
  const rawCategory = typeof obj.category === 'string' ? obj.category.toLowerCase() : 'ornament';
  const category = (allowedCategories as readonly string[]).includes(rawCategory)
    ? (rawCategory as (typeof allowedCategories)[number])
    : 'ornament';

  const allowedPlacements = ['tree', 'topper', 'ground'] as const;
  const rawPlacement = typeof obj.placement === 'string' ? obj.placement.toLowerCase() : 'tree';
  const placement = (allowedPlacements as readonly string[]).includes(rawPlacement)
    ? (rawPlacement as (typeof allowedPlacements)[number])
    : 'tree';

  const creatorHandle =
    typeof obj.creatorHandle === 'string'
      ? obj.creatorHandle.trim().replace(/^@+/, '').slice(0, 40)
      : undefined;

  const description =
    typeof obj.description === 'string'
      ? obj.description.trim().slice(0, 240)
      : 'A custom community creation hung on the Codemas Tree.';

  const medium =
    typeof obj.medium === 'string' && obj.medium.trim()
      ? obj.medium.trim().slice(0, 40)
      : 'HTML / CSS / SVG';

  const rawX = typeof obj.x === 'number' && Number.isFinite(obj.x) ? obj.x : 44 + Math.random() * 14;
  const rawY = typeof obj.y === 'number' && Number.isFinite(obj.y) ? obj.y : 38 + Math.random() * 34;
  const rawScale = typeof obj.scale === 'number' && Number.isFinite(obj.scale) ? obj.scale : 1;

  return {
    valid: true,
    data: {
      title,
      creatorName,
      creatorHandle: creatorHandle || undefined,
      category,
      placement,
      description,
      medium,
      code,
      x: Math.max(18, Math.min(82, Math.round(rawX * 10) / 10)),
      y: Math.max(18, Math.min(82, Math.round(rawY * 10) / 10)),
      scale: Math.max(0.75, Math.min(1.25, Math.round(rawScale * 100) / 100)),
    },
  };
}
