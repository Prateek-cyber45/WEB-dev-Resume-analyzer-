import React, { useEffect, useState } from 'react';

export default function ScoreRing({ score, size = 120, strokeWidth = 8, label = '', color = '#38322d' }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const getColor = (s) => {
    if (s >= 80) return '#2d7a4f';
    if (s >= 60) return '#c9a84c';
    return '#c0392b';
  };

  const ringColor = getColor(score);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-ink-100 dark:text-ink-800"
          />
          {/* Score ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="score-ring"
          />
        </svg>
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-bold text-2xl leading-none" style={{ color: ringColor }}>
            {score}
          </span>
          <span className="font-mono text-xs text-ink-400 mt-1">/ 100</span>
        </div>
      </div>
      {label && (
        <span className="font-mono text-xs tracking-widest uppercase text-ink-500 dark:text-ink-400">
          {label}
        </span>
      )}
    </div>
  );
}
