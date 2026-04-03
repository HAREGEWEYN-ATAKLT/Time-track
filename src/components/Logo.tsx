import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`relative flex h-10 w-10 items-center justify-center ${className}`}>
    <svg viewBox="0 0 100 100" className="h-full w-full">
      {/* Clock Circle */}
      <circle cx="50" cy="50" r="40" fill="none" stroke="#1E3A8A" strokeWidth="8" />
      {/* Clock Ticks */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="20"
          x2="50"
          y2="25"
          transform={`rotate(${angle} 50 50)`}
          stroke="#1E3A8A"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      {/* Green Checkmark */}
      <path
        d="M40 50 L50 60 L75 35"
        fill="none"
        stroke="#22C55E"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
