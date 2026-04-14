import React from 'react';

export default function CircularProgressRing({ size = 120, strokeWidth = 12, percentage = 65 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center font-display" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-tertiary)" />
            <stop offset="100%" stopColor="var(--color-primary)" />
          </linearGradient>
        </defs>
        {/* Background Track */}
        <circle
          className="text-surface-container-highest stroke-current opacity-40"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress Track */}
        <circle
          className="ring-gradient transition-all duration-1000 ease-out"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      {/* Center Label */}
      <div className="absolute flex flex-col items-center justify-center text-on-surface">
        <span className="text-2xl font-bold leading-none">{percentage}%</span>
        <span className="text-[0.6rem] font-body tracking-wider uppercase opacity-70">Goal</span>
      </div>
    </div>
  );
}
