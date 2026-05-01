import React, { useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  setResumeText, setJobDescription, setFileName,
  setAnalysisResult, setAnalyzing, setError
} from '../store/resumeSlice';
import { analyzeResume } from '../utils/api';
import DropZone from '../components/DropZone';

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { resumeText, jobDescription, isAnalyzing, error } = useSelector(s => s.resume);
  const [apiKey, setApiKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [inputMode, setInputMode] = useState('upload'); // 'upload' or 'paste'

  const handleTextExtracted = useCallback((text) => {
    dispatch(setResumeText(text));
  }, [dispatch]);

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;
    if (!apiKey.trim()) {
      setShowKeyInput(true);
      return;
    }

    dispatch(setAnalyzing(true));
    try {
      const result = await analyzeResume(resumeText, jobDescription, apiKey);
      dispatch(setAnalysisResult(result));
      navigate('/results');
    } catch (err) {
      dispatch(setError(err.message));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="mb-12 animate-fade-up" style={{ animationDelay: '0.05s', animationFillMode: 'both' }}>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs tracking-widest uppercase text-ink-400">Resume Intelligence</span>
          <div className="h-px flex-1 bg-ink-200 dark:bg-ink-700" />
        </div>
        <h1 className="font-display text-5xl font-bold text-ink-900 dark:text-paper leading-tight">
          Get an honest review<br />
          <em className="font-display font-normal text-ink-500">of your resume.</em>
        </h1>
        <p className="mt-4 text-ink-500 dark:text-ink-400 font-body max-w-xl">
          AI-powered analysis with ATS scoring, keyword matching, and actionable suggestions — 
          no fluff, just what matters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Input */}
        <div className="lg:col-span-3 space-y-6">
          {/* Resume Input */}
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs tracking-widest uppercase text-ink-500">01 — Resume</span>
              <div className="flex gap-1">
                {['upload', 'paste'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => setInputMode(mode)}
                    className={`px-3 py-1 text-xs font-mono transition-colors ${
                      inputMode === mode
                        ? 'bg-ink-900 dark:bg-paper text-paper dark:text-ink-900'
                        : 'text-ink-400 hover:text-ink-700 dark:hover:text-ink-300'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {inputMode === 'upload' ? (
              <DropZone
                onTextExtracted={handleTextExtracted}
                onFileName={(name) => dispatch(setFileName(name))}
              />
            ) : (
              <textarea
                value={resumeText}
                onChange={(e) => dispatch(setResumeText(e.target.value))}
                placeholder="Paste your resume text here…"
                rows={12}
                className="w-full border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800 p-4 font-mono text-sm text-ink-800 dark:text-ink-200 resize-none focus:outline-none focus:border-ink-500 dark:focus:border-ink-400 placeholder-ink-300 dark:placeholder-ink-600"
              />
            )}

            {resumeText && (
              <div className="mt-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="font-mono text-xs text-ink-400">{resumeText.split(/\s+/).length} words loaded</span>
              </div>
            )}
          </div>

          {/* Job Description */}
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs tracking-widest uppercase text-ink-500">02 — Job Description</span>
              <span className="font-mono text-xs text-ink-400 bg-ink-100 dark:bg-ink-800 px-2 py-0.5">optional</span>
            </div>
            <textarea
              value={jobDescription}
              onChange={(e) => dispatch(setJobDescription(e.target.value))}
              placeholder="Paste the job description to get keyword matching and a fit score…"
              rows={6}
              className="w-full border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800 p-4 font-mono text-sm text-ink-800 dark:text-ink-200 resize-none focus:outline-none focus:border-ink-500 dark:focus:border-ink-400 placeholder-ink-300 dark:placeholder-ink-600"
            />
          </div>
        </div>

        {/* Right: Config + CTA */}
        <div className="lg:col-span-2 space-y-6">
          {/* API Key */}
          <div className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-6">
            <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-4">03 — API Key</span>
            <p className="font-body text-xs text-ink-500 dark:text-ink-400 mb-3">
              Your Anthropic API key is used directly in-browser. It's never stored or sent to any server.
            </p>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-ant-…"
              className="w-full border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800 px-4 py-3 font-mono text-sm text-ink-800 dark:text-ink-200 focus:outline-none focus:border-ink-500 dark:focus:border-ink-400 placeholder-ink-300 dark:placeholder-ink-600"
            />
            <p className="font-mono text-xs text-ink-400 mt-2">
              Get one at{' '}
              <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink-700 dark:hover:text-ink-200">
                console.anthropic.com
              </a>
            </p>
          </div>

          {/* What you get */}
          <div className="bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 p-6">
            <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-4">What you get</span>
            <ul className="space-y-2">
              {[
                'Overall & ATS score',
                'Section-by-section breakdown',
                'Keyword gap analysis',
                'Prioritized suggestions',
                'Job match score (if JD given)',
                'Top skills extraction',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 font-body text-sm text-ink-600 dark:text-ink-300">
                  <span className="w-1 h-1 rounded-full bg-ink-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!resumeText.trim() || isAnalyzing}
            className="w-full py-4 bg-ink-900 dark:bg-paper text-paper dark:text-ink-900 font-body font-semibold tracking-wide text-sm hover:bg-ink-700 dark:hover:bg-ink-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-3"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-paper/30 dark:border-ink-900/30 border-t-paper dark:border-t-ink-900 rounded-full spin-slow" />
                Analyzing resume…
              </>
            ) : (
              <>
                <span>Analyze Resume</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </>
            )}
          </button>

          {error && (
            <div className="border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 p-4">
              <p className="font-mono text-xs text-red-700 dark:text-red-300 leading-relaxed">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
