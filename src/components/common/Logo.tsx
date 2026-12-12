interface LogoProps {
  size?: number;
  withWordmark?: boolean;
}

/** Logotipo original de LINGO: burbuja de diálogo con "L" sobre gradiente esmeralda. */
export function Logo({ size = 40, withWordmark = false }: LogoProps) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }} aria-label="LINGO">
      <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="lingo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#12c98b" />
            <stop offset="1" stopColor="#0b8a60" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#lingo-g)" />
        {/* burbuja de diálogo */}
        <path
          d="M18 16h28a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H30l-9 8v-8h-3a6 6 0 0 1-6-6V22a6 6 0 0 1 6-6z"
          fill="#fff"
        />
        <text x="32" y="37" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="22" fill="#0b8a60">
          L
        </text>
        {/* punto de acento */}
        <circle cx="50" cy="14" r="4" fill="#f5b301" />
      </svg>
      {withWordmark && (
        <span style={{ fontWeight: 900, fontSize: size * 0.55, letterSpacing: 1 }}>LINGO</span>
      )}
    </span>
  );
}
