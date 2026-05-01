import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loadFromHistory } from '../store/resumeSlice';

export default function History() {
  const { history } = useSelector(s => s.resume);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLoad = (id) => {
    dispatch(loadFromHistory(id));
    navigate('/results');
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-amber-600 dark:text-amber-400';
    return 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-8">
        <span className="font-mono text-xs tracking-widest uppercase text-ink-400">Past Analyses</span>
        <div className="h-px flex-1 bg-ink-200 dark:bg-ink-700" />
      </div>
      <h1 className="font-display text-4xl font-bold text-ink-900 dark:text-paper mb-8">
        Analysis History
      </h1>

      {history.length === 0 ? (
        <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-12 text-center">
          <div className="w-12 h-12 border border-ink-200 dark:border-ink-700 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="font-body text-ink-500">No analyses yet. Upload a resume to get started.</p>
        </div>
      ) : (
        <div className="space-y-4 animate-list">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6 flex items-center justify-between gap-4 hover:border-ink-400 dark:hover:border-ink-500 transition-colors cursor-pointer group"
              onClick={() => handleLoad(entry.id)}
            >
              <div className="flex items-center gap-5">
                <div className="w-10 h-10 border border-ink-200 dark:border-ink-700 flex items-center justify-center shrink-0 group-hover:bg-ink-50 dark:group-hover:bg-ink-800 transition-colors">
                  <svg className="w-5 h-5 text-ink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-body font-medium text-ink-800 dark:text-ink-200 text-sm">
                    {entry.result?.candidateName && entry.result.candidateName !== 'Unknown'
                      ? entry.result.candidateName
                      : entry.fileName || 'Unnamed Resume'}
                  </p>
                  <p className="font-mono text-xs text-ink-400 mt-0.5">{entry.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-center hidden sm:block">
                  <span className={`font-display text-2xl font-bold ${getScoreColor(entry.result.overallScore)}`}>
                    {entry.result.overallScore}
                  </span>
                  <span className="font-mono text-xs text-ink-400 block">overall</span>
                </div>
                <div className="text-center hidden sm:block">
                  <span className={`font-display text-2xl font-bold ${getScoreColor(entry.result.atsScore)}`}>
                    {entry.result.atsScore}
                  </span>
                  <span className="font-mono text-xs text-ink-400 block">ats</span>
                </div>
                <svg className="w-4 h-4 text-ink-400 group-hover:text-ink-700 dark:group-hover:text-ink-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
