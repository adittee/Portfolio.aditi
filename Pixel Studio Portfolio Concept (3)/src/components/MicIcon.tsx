export function MicIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {/* Microphone head - circle */}
      <circle cx="24" cy="16" r="8" fill="currentColor" opacity="0.3" />
      <circle cx="24" cy="16" r="8" />
      
      {/* Horizontal lines across mic head (mesh/grille) */}
      <line x1="18" y1="14" x2="30" y2="14" />
      <line x1="18" y1="18" x2="30" y2="18" />
      
      {/* Handle */}
      <rect x="20" y="24" width="8" height="18" rx="1" />
      
      {/* Grip lines on handle */}
      <line x1="20" y1="28" x2="28" y2="28" />
      <line x1="20" y1="32" x2="28" y2="32" />
      <line x1="20" y1="36" x2="28" y2="36" />
    </svg>
  );
}