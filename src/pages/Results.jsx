import React, { useState, Suspense, lazy } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setActiveTab, clearAnalysis } from '../store/resumeSlice';
import ScoreRing from '../components/ScoreRing';
import SectionBar from '../components/SectionBar';
import KeywordBadge from '../components/KeywordBadge';

const SectionRadarChart = lazy(() => import('../components/SectionRadarChart'));

const priorityConfig = {
  high: { bg: 'bg-red-50 dark:bg-red-950/20', border: 'border-red-200 dark:border-red-800', dot: 'bg-red-500', label: 'HIGH' },
  medium: { bg: 'bg-amber-50 dark:bg-amber-950/20', border: 'border-amber-200 dark:border-amber-800', dot: 'bg-amber-500', label: 'MED' },
  low: { bg: 'bg-green-50 dark:bg-green-950/20', border: 'border-green-200 dark:border-green-800', dot: 'bg-green-500', label: 'LOW' },
};

const TABS = ['overview', 'sections', 'keywords', 'suggestions'];

export default function Results() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { analysisResult: r, fileName, activeTab } = useSelector(s => s.resume);

  if (!r) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center">
        <p className="font-display text-2xl text-ink-400">No analysis yet.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-6 py-3 bg-ink-900 text-paper font-body text-sm hover:bg-ink-700 transition-colors"
        >
          Analyze a Resume
        </button>
      </div>
    );
  }

  const levelColors = {
    entry: 'text-blue-600', junior: 'text-cyan-600',
    mid: 'text-amber-600', senior: 'text-orange-600', lead: 'text-red-600',
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8 animate-fade-up" style={{ animationFillMode: 'both' }}>
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-xs tracking-widest uppercase text-ink-400">Analysis Complete</span>
            {fileName && <span className="font-mono text-xs text-ink-500 bg-ink-100 dark:bg-ink-800 px-2 py-0.5">{fileName}</span>}
          </div>
          <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-paper">
            {r.candidateName && r.candidateName !== 'Unknown' ? r.candidateName : 'Resume Report'}
          </h2>
          <p className="mt-2 font-body text-sm text-ink-500 dark:text-ink-400 max-w-xl italic">
            "{r.verdict}"
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <span className={`font-mono text-xs font-semibold uppercase px-3 py-1 border border-ink-300 dark:border-ink-600 ${levelColors[r.experienceLevel] || 'text-ink-600'}`}>
            {r.experienceLevel || 'Unknown'} level
          </span>
          <button
            onClick={() => { dispatch(clearAnalysis()); navigate('/'); }}
            className="px-4 py-1.5 border border-ink-300 dark:border-ink-600 font-mono text-xs hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
          >
            New Analysis
          </button>
        </div>
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Overall', score: r.overallScore },
          { label: 'ATS', score: r.atsScore },
          { label: 'Readability', score: r.readabilityScore },
          ...(r.matchScore !== null && r.matchScore !== undefined ? [{ label: 'Job Match', score: r.matchScore }] : [{ label: 'Avg Section', score: Math.round(Object.values(r.sections).reduce((a, b) => a + b, 0) / Object.keys(r.sections).length) }]),
        ].map(({ label, score }, i) => (
          <div
            key={label}
            className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-5 flex flex-col items-center animate-fade-up"
            style={{ animationDelay: `${i * 0.08}s`, animationFillMode: 'both' }}
          >
            <ScoreRing score={score} size={90} strokeWidth={7} />
            <span className="font-mono text-xs tracking-widest uppercase text-ink-400 mt-3">{label}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="border-b border-ink-200 dark:border-ink-700 mb-8">
        <div className="flex gap-0">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => dispatch(setActiveTab(tab))}
              className={`px-5 py-3 font-mono text-xs tracking-widest uppercase transition-colors ${
                activeTab === tab
                  ? 'border-b-2 border-ink-900 dark:border-paper text-ink-900 dark:text-paper'
                  : 'text-ink-400 hover:text-ink-700 dark:hover:text-ink-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-list">
          {/* Strengths */}
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="font-mono text-xs tracking-widest uppercase text-ink-500">Strengths</span>
            </div>
            <ul className="space-y-3">
              {r.strengths.map((s, i) => (
                <li key={i} className="flex gap-3 font-body text-sm text-ink-700 dark:text-ink-300">
                  <span className="text-green-500 shrink-0 mt-0.5">✓</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="font-mono text-xs tracking-widest uppercase text-ink-500">Areas to Improve</span>
            </div>
            <ul className="space-y-3">
              {r.weaknesses.map((w, i) => (
                <li key={i} className="flex gap-3 font-body text-sm text-ink-700 dark:text-ink-300">
                  <span className="text-red-400 shrink-0 mt-0.5">→</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>

          {/* Top Skills */}
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6 lg:col-span-2">
            <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-5">Top Skills Detected</span>
            <div className="flex flex-wrap gap-2">
              {r.topSkills.map((skill, i) => (
                <KeywordBadge key={i} keyword={skill} type="skill" />
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sections' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-list">
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-6">Section Scores</span>
            <div className="space-y-5">
              {Object.entries(r.sections).map(([key, val], i) => (
                <SectionBar key={key} label={key} score={val} delay={i * 80} />
              ))}
            </div>
          </div>
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-4">Radar View</span>
            <Suspense fallback={<div className="h-60 flex items-center justify-center text-ink-400 font-mono text-xs">Loading chart…</div>}>
              <SectionRadarChart sections={r.sections} />
            </Suspense>
          </div>
        </div>
      )}

      {activeTab === 'keywords' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-list">
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="font-mono text-xs tracking-widest uppercase text-ink-500">
                Matched Keywords ({r.matchedKeywords.length})
              </span>
            </div>
            {r.matchedKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {r.matchedKeywords.map((kw, i) => <KeywordBadge key={i} keyword={kw} type="matched" />)}
              </div>
            ) : (
              <p className="font-body text-sm text-ink-400 italic">Add a job description to see keyword matching.</p>
            )}
          </div>
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 bg-red-500 rounded-full" />
              <span className="font-mono text-xs tracking-widest uppercase text-ink-500">
                Missing Keywords ({r.missingKeywords.length})
              </span>
            </div>
            {r.missingKeywords.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {r.missingKeywords.map((kw, i) => <KeywordBadge key={i} keyword={kw} type="missing" />)}
              </div>
            ) : (
              <p className="font-body text-sm text-ink-400 italic">No keywords missing — or add a job description for comparison.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'suggestions' && (
        <div className="space-y-4 animate-list">
          <p className="font-body text-sm text-ink-500 dark:text-ink-400 mb-6">
            {r.suggestions.length} actionable suggestions, sorted by priority.
          </p>
          {r.suggestions.map((s, i) => {
            const cfg = priorityConfig[s.priority] || priorityConfig.low;
            return (
              <div key={i} className={`border ${cfg.border} ${cfg.bg} p-5 flex gap-4`}>
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                  <span className={`font-mono text-xs font-bold ${
                    s.priority === 'high' ? 'text-red-500' : s.priority === 'medium' ? 'text-amber-500' : 'text-green-600'
                  }`}>{cfg.label}</span>
                </div>
                <p className="font-body text-sm text-ink-700 dark:text-ink-300 leading-relaxed">{s.text}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
