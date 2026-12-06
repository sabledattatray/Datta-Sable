import React from 'react';

export default function LogoIcon({
  className = 'w-6 h-6',
  color,
  inkColor,
  size,
}: {
  className?: string;
  color?: string;
  inkColor?: string;
  size?: number;
}) {
  const dFill = inkColor ?? 'var(--logo-d, currentColor)';
  const trendColor = color && color !== 'currentColor' ? color : 'var(--logo-trend, #5ed9cb)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="geometricPrecision"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 25 16 H 51 C 72 16 84 28 84 50 C 84 69 73 82 58 84 V 75.5 C 67.5 73.5 75.5 64 75.5 50 C 75.5 33 66 24.5 50 24.5 H 33.5 V 42 H 25 Z"
        fill={dFill}
      />
      <path
        d="M 22 66.2 C 22 65.5 22.5 65 23.2 65 H 29.3 C 30 65 30.5 65.5 30.5 66.2 V 84 H 22 Z"
        fill="var(--logo-bar-1, #fbbf24)"
      />
      <path
        d="M 34.5 69.2 C 34.5 68.5 35 68 35.7 68 H 41.8 C 42.5 68 43 68.5 43 69.2 V 84 H 34.5 Z"
        fill="var(--logo-bar-2, #a3e635)"
      />
      <path
        d="M 47 53.2 C 47 52.5 47.5 52 48.2 52 H 54.3 C 55 52 55.5 52.5 55.5 53.2 V 84 H 47 Z"
        fill="var(--logo-bar-3, #38bdf8)"
      />
      <path
        d="M 18 62.5 L 27.5 50 L 39 57 L 55.5 36.5"
        stroke={trendColor}
        strokeWidth="3.0"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="62.5" r="2.8" fill={trendColor} />
      <circle cx="27.5" cy="50" r="3.1" fill={trendColor} />
      <circle cx="39" cy="57" r="2.9" fill={trendColor} />
      <path d="M 51 35.5 L 59 33 L 57.5 41 Z" fill={trendColor} />
    </svg>
  );
}
