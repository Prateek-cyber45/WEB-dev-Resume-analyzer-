import React from 'react';

export default function KeywordBadge({ keyword, type = 'matched' }) {
  const styles = {
    matched: 'bg-green-50 dark:bg-green-950/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800',
    missing: 'bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800',
    skill: 'bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-300 border border-ink-200 dark:border-ink-700',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-mono font-medium ${styles[type]}`}>
      {type === 'matched' && <span className="mr-1 text-green-500">✓</span>}
      {type === 'missing' && <span className="mr-1 text-red-400">✗</span>}
      {keyword}
    </span>
  );
}
