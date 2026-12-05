import { useId } from 'react';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

export function BrandLogo({ size = 36, className = '' }: BrandLogoProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `edupath-bg-${uid}`;
  const borderGradId = `edupath-border-${uid}`;
  const leftBrainGradId = `edupath-left-brain-${uid}`;
  const rightBrainGradId = `edupath-right-brain-${uid}`;
  const brainFillLeftId = `edupath-fill-left-${uid}`;
  const brainFillRightId = `edupath-fill-right-${uid}`;
  const capTopGradId = `edupath-cap-top-${uid}`;
  const capBaseGradId = `edupath-cap-base-${uid}`;
  const tasselGradId = `edupath-tassel-${uid}`;
  const glassHighlightId = `edupath-glass-${uid}`;
  const neonGlowId = `edupath-neon-${uid}`;
  const ambientCyanId = `edupath-amb-cyan-${uid}`;
  const ambientVioletId = `edupath-amb-violet-${uid}`;

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-[22%] shadow-[0_0_16px_rgba(0,102,255,0.28),0_0_24px_rgba(139,53,255,0.18)] ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full block"
      >
        <defs>
          {/* Midnight Navy App Icon Background */}
          <radialGradient id={bgGradId} cx="50%" cy="38%" r="72%">
            <stop offset="0%" stopColor="#091738" />
            <stop offset="55%" stopColor="#040D24" />
            <stop offset="100%" stopColor="#020817" />
          </radialGradient>

          {/* Subtle Cyan-to-Purple Glowing Border */}
          <linearGradient id={borderGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="50%" stopColor="#0066FF" />
            <stop offset="100%" stopColor="#8B35FF" />
          </linearGradient>

          {/* Left Hemisphere Circuit Gradient: Neon Cyan -> Electric Blue */}
          <linearGradient id={leftBrainGradId} x1="20%" y1="10%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="65%" stopColor="#00A3FF" />
            <stop offset="100%" stopColor="#0066FF" />
          </linearGradient>

          {/* Right Hemisphere Circuit Gradient: Electric Blue -> Violet */}
          <linearGradient id={rightBrainGradId} x1="10%" y1="10%" x2="90%" y2="95%">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="50%" stopColor="#5B4BFF" />
            <stop offset="100%" stopColor="#8B35FF" />
          </linearGradient>

          {/* Soft 3D Glass Brain Interior Fills */}
          <linearGradient id={brainFillLeftId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0066FF" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id={brainFillRightId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0066FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#8B35FF" stopOpacity="0.22" />
          </linearGradient>

          {/* 3D Glossy Graduation Cap Top (White -> Silver -> Electric Cyan-Blue) */}
          <linearGradient id={capTopGradId} x1="18%" y1="12%" x2="88%" y2="88%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#E2EEFF" />
            <stop offset="76%" stopColor="#7AD7FF" />
            <stop offset="100%" stopColor="#0066FF" />
          </linearGradient>

          {/* 3D Graduation Cap Crown Base */}
          <linearGradient id={capBaseGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#0066FF" />
          </linearGradient>

          {/* Tassel Glossy Gradient */}
          <linearGradient id={tasselGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#0066FF" />
          </linearGradient>

          {/* Top 3D Glass Reflection */}
          <linearGradient id={glassHighlightId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Soft Outer Radial Glows */}
          <radialGradient id={ambientCyanId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={ambientVioletId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8B35FF" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#8B35FF" stopOpacity="0" />
          </radialGradient>

          {/* Neon Glow Filter */}
          <filter id={neonGlowId} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rounded Square Midnight Navy App Icon Surface */}
        <rect
          x="4"
          y="4"
          width="120"
          height="120"
          rx="27"
          fill={`url(#${bgGradId})`}
        />

        {/* Ambient Blue & Purple Outer Glow Behind Brain */}
        <circle cx="44" cy="80" r="32" fill={`url(#${ambientCyanId})`} />
        <circle cx="84" cy="80" r="32" fill={`url(#${ambientVioletId})`} />

        {/* Subtle 3D Glass Top Rim Reflection */}
        <path
          d="M 18 28 C 18 15, 28 8, 42 8 L 86 8 C 100 8, 110 15, 110 28 C 90 19, 38 19, 18 28 Z"
          fill={`url(#${glassHighlightId})`}
        />

        {/* Glowing Cyan-to-Purple Outer Icon Border */}
        <rect
          x="4"
          y="4"
          width="120"
          height="120"
          rx="27"
          stroke={`url(#${borderGradId})`}
          strokeWidth="2.5"
          strokeOpacity="0.9"
        />

        {/* SYMMETRICAL FUTURISTIC CIRCUIT BRAIN */}
        <g filter={`url(#${neonGlowId})`}>
          {/* Left Hemisphere Silhouette Fill + Glowing Circuit Outline */}
          <path
            d="M 61.5 57.5 C 58 53, 50 52, 43.5 54.5 C 36 53, 29.5 58.5, 29 65.5 C 23.5 68.5, 22 76.5, 25.5 82.5 C 24 89.5, 29 96.5, 36.5 98 C 40 104, 48.5 106, 55.5 103 C 59 104, 61.5 101.5, 61.5 97.5 Z"
            fill={`url(#${brainFillLeftId})`}
            stroke={`url(#${leftBrainGradId})`}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right Hemisphere Silhouette Fill + Glowing Circuit Outline */}
          <path
            d="M 66.5 57.5 C 70 53, 78 52, 84.5 54.5 C 92 53, 98.5 58.5, 99 65.5 C 104.5 68.5, 106 76.5, 102.5 82.5 C 104 89.5, 99 96.5, 91.5 98 C 88 104, 79.5 106, 72.5 103 C 69 104, 66.5 101.5, 66.5 97.5 Z"
            fill={`url(#${brainFillRightId})`}
            stroke={`url(#${rightBrainGradId})`}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Left Brain Internal Circuit Pathways */}
          <path
            d="M 56.5 62.5 L 47 62.5 L 41 68.5"
            stroke="#00E5FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 56.5 76.5 L 41 76.5 L 33.5 83"
            stroke="#00C2FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 56.5 89.5 L 47 89.5 L 42.5 94.5"
            stroke="#0066FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 56.5 65 L 56.5 93"
            stroke={`url(#${leftBrainGradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Right Brain Internal Circuit Pathways */}
          <path
            d="M 71.5 62.5 L 81 62.5 L 87 68.5"
            stroke="#3B82F6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 71.5 76.5 L 87 76.5 L 94.5 83"
            stroke="#6D5BFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 71.5 89.5 L 81 89.5 L 85.5 94.5"
            stroke="#8B35FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 71.5 65 L 71.5 93"
            stroke={`url(#${rightBrainGradId})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Left Circuit Glowing Nodes */}
          <circle cx="41" cy="68.5" r="3" fill="#00E5FF" />
          <circle cx="41" cy="68.5" r="1.2" fill="#FFFFFF" />
          <circle cx="33.5" cy="83" r="3" fill="#00E5FF" />
          <circle cx="33.5" cy="83" r="1.2" fill="#FFFFFF" />
          <circle cx="42.5" cy="94.5" r="3" fill="#0088FF" />
          <circle cx="42.5" cy="94.5" r="1.2" fill="#FFFFFF" />
          <circle cx="56.5" cy="76.5" r="2.6" fill="#00E5FF" />

          {/* Right Circuit Glowing Nodes */}
          <circle cx="87" cy="68.5" r="3" fill="#3B82F6" />
          <circle cx="87" cy="68.5" r="1.2" fill="#FFFFFF" />
          <circle cx="94.5" cy="83" r="3" fill="#8B35FF" />
          <circle cx="94.5" cy="83" r="1.2" fill="#FFFFFF" />
          <circle cx="85.5" cy="94.5" r="3" fill="#8B35FF" />
          <circle cx="85.5" cy="94.5" r="1.2" fill="#FFFFFF" />
          <circle cx="71.5" cy="76.5" r="2.6" fill="#6D5BFF" />
        </g>

        {/* 3D GLOSSY GRADUATION CAP CENTRALLY ABOVE THE BRAIN */}
        <g>
          {/* Cap Crown Base (3D Curved Bevel) */}
          <path
            d="M 45 36.5 L 45 45 C 52 50, 76 50, 83 45 L 83 36.5 Z"
            fill={`url(#${capBaseGradId})`}
            stroke="#00E5FF"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
          {/* Subtle Metallic Lower Shadow on Crown */}
          <path
            d="M 45 42.5 C 52 47.5, 76 47.5, 83 42.5 L 83 45 C 76 50, 52 50, 45 45 Z"
            fill="#020817"
            fillOpacity="0.38"
          />

          {/* 3D Mortarboard Underside Thickness Rim */}
          <path
            d="M 27 29.5 L 64 43.2 L 101 29.5 L 101 31.8 L 64 45.5 L 27 31.8 Z"
            fill="#0066FF"
          />

          {/* Geometric Diamond-Shaped Top */}
          <polygon
            points="64,16 101,29.5 64,43 27,29.5"
            fill={`url(#${capTopGradId})`}
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* 3D Specular Glass Facet Highlight */}
          <polygon
            points="64,17.2 84,24.5 64,31.5 31,29.5"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />

          {/* Hanging Tassel on the Right Side */}
          <path
            d="M 64 29.2 Q 80 29.8 92.5 33.2 L 92.5 47"
            stroke={`url(#${tasselGradId})`}
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tassel Knot & Drop */}
          <circle cx="92.5" cy="47.5" r="2.3" fill="#FFFFFF" />
          <path
            d="M 92.5 48.5 L 89.2 57.5 Q 92.5 59, 95.8 57.5 Z"
            fill={`url(#${tasselGradId})`}
          />

          {/* Center Glossy Button */}
          <circle cx="64" cy="29.2" r="2.7" fill="#FFFFFF" stroke="#0066FF" strokeWidth="1" />
        </g>
      </svg>
    </span>
  );
}
