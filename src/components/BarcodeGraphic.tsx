interface BarcodeGraphicProps {
  code: string;
  compact?: boolean;
  dark?: boolean;
}

/**
 * Generates a crisp, deterministic Code-128-style SVG barcode from any string code.
 */
export function BarcodeGraphic({ code, compact = false, dark = false }: BarcodeGraphicProps) {
  const normalized = code.trim().toUpperCase() || 'QR-G08-01';
  const bars: { x: number; w: number }[] = [];
  let cursor = 6;

  // Start guard bars
  bars.push({ x: cursor, w: 2 });
  cursor += 4;
  bars.push({ x: cursor, w: 1 });
  cursor += 3;
  bars.push({ x: cursor, w: 2 });
  cursor += 5;

  for (let i = 0; i < normalized.length; i++) {
    const ch = normalized.charCodeAt(i);
    const pattern = [
      (ch % 3) + 1,
      ((ch >> 1) % 2) + 1,
      ((ch >> 2) % 3) + 1,
      ((ch >> 3) % 2) + 1,
    ];
    for (let j = 0; j < pattern.length; j++) {
      const width = pattern[j];
      if (j % 2 === 0) {
        bars.push({ x: cursor, w: width });
      }
      cursor += width + 1;
    }
  }

  // End guard bars
  cursor += 2;
  bars.push({ x: cursor, w: 2 });
  cursor += 4;
  bars.push({ x: cursor, w: 1 });
  cursor += 3;
  bars.push({ x: cursor, w: 2 });
  cursor += 8;

  const height = compact ? 34 : 62;
  const fill = dark ? '#FFFFFF' : '#0F2A27';

  return (
    <div
      className={`inline-flex flex-col items-center gap-1.5 rounded-xl border ${
        dark
          ? 'bg-[#0F2A27] border-white/15 px-3 py-2 text-white'
          : 'bg-white border-[#CBD5E1] px-4 py-3 text-[#0F2A27]'
      }`}
      dir="ltr"
    >
      <svg
        viewBox={`0 0 ${cursor} ${height}`}
        className={compact ? 'h-8 w-auto max-w-[160px]' : 'h-14 w-auto max-w-[260px]'}
        aria-label={`Barcode ${normalized}`}
        role="img"
      >
        {bars.map((bar, idx) => (
          <rect
            key={idx}
            x={bar.x}
            y={0}
            width={bar.w}
            height={height}
            fill={fill}
          />
        ))}
      </svg>
      <span
        className={`font-mono font-bold tracking-[0.16em] ${
          compact ? 'text-[10px]' : 'text-xs'
        }`}
      >
        {normalized}
      </span>
    </div>
  );
}
