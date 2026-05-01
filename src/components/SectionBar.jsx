import React, { useEffect, useState } from 'react';

export default function SectionBar({ label, score, delay = 0 }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(score), 300 + delay);
    return () => clearTimeout(t);
  }, [score, delay]);

  const color = score >= 80 ? '#2d7a4f' : score >= 60 ? '#c9a84c' : '#c0392b';

  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-xs text-ink-500 dark:text-ink-400 uppercase tracking-wide w-24 shrink-0">
        {label}
      </span>
      <div className="flex-1 h-1.5 bg-ink-100 dark:bg-ink-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
      <span className="font-mono text-xs font-medium w-8 text-right" style={{ color }}>
        {score}
      </span>
    </div>
  );
}
