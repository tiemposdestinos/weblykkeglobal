interface SunCrossMarkProps {
  size?: number;
  className?: string;
}

/**
 * Abstract decorative 4-direction sun-cross motif inspired by Southwest heritage.
 * Kept intentionally minimalist and isolated as a geometric brand accent.
 */
export function SunCrossMark({ size = 28, className = '' }: SunCrossMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={className}
    >
      <circle cx="20" cy="20" r="5" fill="#E0A324" />
      {/* 4 cardinal arms — clean isolated geometric motif */}
      <line x1="20" y1="3" x2="20" y2="12" stroke="#B31942" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="20" y1="28" x2="20" y2="37" stroke="#B31942" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="3" y1="20" x2="12" y2="20" stroke="#B31942" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="28" y1="20" x2="37" y2="20" stroke="#B31942" strokeWidth="2.2" strokeLinecap="round" />
      {/* Shorter outer gold accents */}
      <line x1="16" y1="5.5" x2="16" y2="12.5" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="24" y1="5.5" x2="24" y2="12.5" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="16" y1="27.5" x2="16" y2="34.5" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="24" y1="27.5" x2="24" y2="34.5" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="5.5" y1="16" x2="12.5" y2="16" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="5.5" y1="24" x2="12.5" y2="24" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="27.5" y1="16" x2="34.5" y2="16" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="27.5" y1="24" x2="34.5" y2="24" stroke="#E0A324" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
