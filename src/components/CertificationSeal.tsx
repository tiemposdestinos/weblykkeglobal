interface CertificationSealProps {
  size?: number;
  className?: string;
}

export function CertificationSeal({ size = 124, className = '' }: CertificationSealProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      role="img"
      aria-label="Lykke Veritas International Board Official Quality Seal"
      className={className}
    >
      <defs>
        <linearGradient id="lvibGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4C75C" />
          <stop offset="50%" stopColor="#D79A1E" />
          <stop offset="100%" stopColor="#A66D0E" />
        </linearGradient>
        <radialGradient id="lvibBlue" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#165394" />
          <stop offset="100%" stopColor="#071F3D" />
        </radialGradient>
        <path id="lvibTopArc" d="M 38,120 A 82,82 0 1,1 202,120" />
        <path id="lvibBottomArc" d="M 202,120 A 82,82 0 1,1 38,120" />
      </defs>

      <circle cx="120" cy="120" r="116" fill="url(#lvibGold)" />
      <circle cx="120" cy="120" r="110" fill="url(#lvibBlue)" />
      <circle cx="120" cy="120" r="103" fill="none" stroke="#F4C75C" strokeWidth="1.8" strokeDasharray="3 3" />
      <circle cx="120" cy="120" r="69" fill="none" stroke="url(#lvibGold)" strokeWidth="2.5" />
      <circle cx="120" cy="120" r="64" fill="#0B315E" stroke="#56C2D1" strokeWidth="1" />

      <text
        fill="#FFFFFF"
        fontSize="12.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="2"
      >
        <textPath href="#lvibTopArc" startOffset="50%" textAnchor="middle">
          LYKKE VERITAS
        </textPath>
      </text>

      <text
        fill="#F4C75C"
        fontSize="10.2"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1.6"
      >
        <textPath href="#lvibBottomArc" startOffset="50%" textAnchor="middle">
          INTERNATIONAL BOARD
        </textPath>
      </text>

      {/* Center shield & checkmark */}
      <path
        d="M120 79 L146 90 V117 C146 135 135 148 120 155 C105 148 94 135 94 117 V90 Z"
        fill="#071B33"
        stroke="url(#lvibGold)"
        strokeWidth="2.8"
      />
      <path
        d="M108 117 L116 125 L133 107"
        fill="none"
        stroke="#56C2D1"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <text
        x="120"
        y="174"
        fill="#F4C75C"
        fontSize="9"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
        textAnchor="middle"
        letterSpacing="1.2"
      >
        QUALITY SEAL
      </text>

      <polygon points="34,120 37,114 40,120 37,126" fill="#F4C75C" />
      <polygon points="200,120 203,114 206,120 203,126" fill="#F4C75C" />
    </svg>
  );
}
