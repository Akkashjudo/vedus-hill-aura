// Simplified vector recreation of the Vedu's Hill Aura emblem (sunburst, pine-clad
// mountain, cabin, tree line) for use at navigation sizes. Swap for the official raster
// logo at public/logo.png when available — see README.md.
export function LogoMark({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="47" fill="#faf7f1" stroke="#0f2a1e" strokeWidth="2.5" />
      <circle cx="48" cy="48" r="41" fill="#fffdf8" />

      <g stroke="#0f2a1e" strokeWidth="1" opacity="0.85">
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (Math.PI / 16) * i - Math.PI * 0.72;
          const isLong = i % 2 === 0;
          const r1 = 20;
          const r2 = isLong ? 34 : 29;
          const x1 = 48 + r1 * Math.cos(angle);
          const y1 = 22 + r1 * Math.sin(angle) * 0.55 - 2;
          const x2 = 48 + r2 * Math.cos(angle);
          const y2 = 22 + r2 * Math.sin(angle) * 0.55 - 2;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* Mountain */}
      <path d="M30 58 L45 30 L52 40 L60 26 L74 58 Z" fill="#0f2a1e" />
      <path d="M52 40 L60 26 L74 58 L58 58 Z" fill="#2a6247" />

      {/* Pine trees */}
      <g fill="#0f2a1e">
        <path d="M23 60 L28 48 L33 60 Z" />
        <path d="M25 64 L28 53 L31 64 Z" />
        <path d="M69 60 L74 48 L79 60 Z" />
        <path d="M71 64 L74 53 L77 64 Z" />
      </g>

      {/* Ground line */}
      <path d="M18 61 Q48 55 78 61 L78 62 L18 62 Z" fill="#0f2a1e" />

      {/* Cabin */}
      <rect x="36" y="52" width="24" height="14" fill="#fffdf8" stroke="#0f2a1e" strokeWidth="1.4" />
      <path d="M33 52 L48 41 L63 52 Z" fill="#2a6247" stroke="#0f2a1e" strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="45" y="57" width="6" height="9" fill="#0f2a1e" />
      <rect x="38.5" y="55.5" width="4" height="4" fill="#0f2a1e" />

      {/* Base ring text arc placeholder — kept blank at small sizes for legibility */}
      <circle cx="48" cy="48" r="41" fill="none" stroke="#cda355" strokeWidth="0.75" opacity="0.6" />
    </svg>
  );
}
