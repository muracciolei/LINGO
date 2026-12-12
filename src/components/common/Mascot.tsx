export type MascotMood = 'happy' | 'motivated' | 'thinking' | 'surprised' | 'celebrating' | 'cheering';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
}

/**
 * Mascota original de LINGO: "Camo", un camaleón friendly.
 * Expresiones: feliz, motivada, pensativa, sorprendida, celebrando, animando.
 * SVG propio, sin recursos de terceros.
 */
export function Mascot({ mood = 'happy', size = 96 }: MascotProps) {
  const eyes = {
    happy: (
      <>
        <path d="M30 34 q5 -7 10 0" stroke="#0b3d2c" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M56 34 q5 -7 10 0" stroke="#0b3d2c" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
    motivated: (
      <>
        <circle cx="35" cy="34" r="5" fill="#0b3d2c" />
        <circle cx="61" cy="34" r="5" fill="#0b3d2c" />
        <circle cx="36.5" cy="32.5" r="1.6" fill="#fff" />
        <circle cx="62.5" cy="32.5" r="1.6" fill="#fff" />
      </>
    ),
    thinking: (
      <>
        <circle cx="35" cy="34" r="5" fill="#0b3d2c" />
        <circle cx="61" cy="32" r="5" fill="#0b3d2c" />
        <path d="M52 24 q6 -6 12 -2" stroke="#0b3d2c" strokeWidth="3" fill="none" strokeLinecap="round" />
      </>
    ),
    surprised: (
      <>
        <circle cx="35" cy="34" r="6" fill="#fff" stroke="#0b3d2c" strokeWidth="3" />
        <circle cx="61" cy="34" r="6" fill="#fff" stroke="#0b3d2c" strokeWidth="3" />
        <circle cx="35" cy="34" r="2.4" fill="#0b3d2c" />
        <circle cx="61" cy="34" r="2.4" fill="#0b3d2c" />
      </>
    ),
    celebrating: (
      <>
        <path d="M28 32 q7 -8 14 0" stroke="#0b3d2c" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <path d="M56 32 q7 -8 14 0" stroke="#0b3d2c" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      </>
    ),
    cheering: (
      <>
        <circle cx="35" cy="34" r="5" fill="#0b3d2c" />
        <circle cx="61" cy="34" r="5" fill="#0b3d2c" />
        <path d="M50 22 l3 -7 M57 24 l6 -5" stroke="#0b3d2c" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  }[mood];

  const mouth = {
    happy: <path d="M38 46 q10 8 20 0" stroke="#0b3d2c" strokeWidth="3.4" fill="none" strokeLinecap="round" />,
    motivated: <path d="M36 46 q12 12 24 0" stroke="#0b3d2c" strokeWidth="3.4" fill="none" strokeLinecap="round" />,
    thinking: <path d="M44 50 q6 -3 12 0" stroke="#0b3d2c" strokeWidth="3.2" fill="none" strokeLinecap="round" />,
    surprised: <ellipse cx="48" cy="50" rx="5" ry="6" fill="#0b3d2c" />,
    celebrating: <path d="M34 44 q14 16 28 0 z" fill="#0b3d2c" />,
    cheering: <path d="M36 44 q12 14 24 0" stroke="#0b3d2c" strokeWidth="3.4" fill="none" strokeLinecap="round" />,
  }[mood];

  return (
    <svg width={size} height={size} viewBox="0 0 96 96" role="img" aria-label="Camo, la mascota de LINGO" className="mascot">
      {/* cola en espiral */}
      <path
        d="M14 74 q-10 2 -8 -8 q2 -8 10 -6 q6 2 4 8 q-2 5 -7 3"
        stroke="#0ea371" strokeWidth="7" fill="none" strokeLinecap="round"
      />
      {/* cuerpo */}
      <ellipse cx="50" cy="52" rx="34" ry="30" fill="#12c98b" />
      <ellipse cx="50" cy="62" rx="20" ry="14" fill="#dcf5eb" />
      {/* cresta */}
      <path d="M38 24 q4 -8 8 0 q4 -8 8 0 q4 -8 8 0" stroke="#0b8a60" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* ojo saltón */}
      <circle cx="48" cy="30" r="9" fill="#12c98b" stroke="#0b8a60" strokeWidth="2" />
      {eyes}
      {mouth}
      {/* mejillas */}
      <circle cx="28" cy="44" r="4" fill="#f5b301" opacity=".7" />
      <circle cx="68" cy="44" r="4" fill="#f5b301" opacity=".7" />
      {/* estrellitas cuando celebra */}
      {mood === 'celebrating' && (
        <>
          <text x="10" y="26" fontSize="14">⭐</text>
          <text x="76" y="18" fontSize="12">✨</text>
        </>
      )}
      {mood === 'cheering' && <text x="74" y="30" fontSize="14">🎉</text>}
    </svg>
  );
}
