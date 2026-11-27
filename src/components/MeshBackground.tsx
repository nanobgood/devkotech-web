"use client";

export function MeshBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-mesh-glow" />
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="mesh-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M48 0H0V48"
              fill="none"
              stroke="rgba(96,165,250,0.08)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="mesh-fade" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="rgba(59,130,246,0.2)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#mesh-grid)" />
        <rect width="100%" height="100%" fill="url(#mesh-fade)" />
        <g stroke="rgba(96,165,250,0.25)" strokeWidth="1">
          <line x1="12%" y1="20%" x2="38%" y2="42%" />
          <line x1="38%" y1="42%" x2="62%" y2="28%" />
          <line x1="62%" y1="28%" x2="88%" y2="48%" />
          <line x1="38%" y1="42%" x2="55%" y2="72%" />
          <line x1="62%" y1="28%" x2="72%" y2="68%" />
        </g>
        <g fill="#60A5FA">
          <circle cx="12%" cy="20%" r="3" className="animate-pulse-slow" />
          <circle cx="38%" cy="42%" r="4" />
          <circle cx="62%" cy="28%" r="3" className="animate-pulse-slow" />
          <circle cx="88%" cy="48%" r="3" />
          <circle cx="55%" cy="72%" r="3" />
          <circle cx="72%" cy="68%" r="3.5" className="animate-pulse-slow" />
        </g>
      </svg>
    </div>
  );
}
