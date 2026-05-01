import React from 'react';
import { Link } from 'react-router-dom';

const techStack = [
  { name: 'React + Vite', role: 'Frontend framework' },
  { name: 'Redux Toolkit', role: 'State management' },
  { name: 'React Router v6', role: 'Client-side routing' },
  { name: 'Anthropic Claude API', role: 'AI-powered analysis' },
  { name: 'Recharts', role: 'Data visualization' },
  { name: 'Tailwind CSS', role: 'Utility-first styling' },
  { name: 'Axios / Fetch API', role: 'HTTP requests' },
];

const features = [
  { icon: '◎', title: 'ATS Score', desc: 'Know if your resume passes Applicant Tracking Systems before a human ever reads it.' },
  { icon: '◈', title: 'Keyword Analysis', desc: 'Match your resume against a job description to find gaps and strengths.' },
  { icon: '◐', title: 'Section Breakdown', desc: 'Granular scores for Contact, Summary, Experience, Education, Skills, and Formatting.' },
  { icon: '◑', title: 'Smart Suggestions', desc: 'Prioritized action items so you know exactly what to fix first.' },
  { icon: '◒', title: 'History', desc: 'Keep track of your last 5 analyses to measure your improvement over time.' },
  { icon: '◓', title: 'Dark Mode', desc: 'Because good tools respect your eyes and your preferences.' },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-8">
        <span className="font-mono text-xs tracking-widest uppercase text-ink-400">About This Project</span>
        <div className="h-px flex-1 bg-ink-200 dark:bg-ink-700" />
      </div>

      <h1 className="font-display text-5xl font-bold text-ink-900 dark:text-paper mb-4 leading-tight">
        ResumeIQ<br />
        <em className="font-display font-normal text-ink-400 text-4xl">Resume Analyzer</em>
      </h1>

      <p className="font-body text-ink-600 dark:text-ink-400 max-w-2xl mb-12 leading-relaxed">
        A capstone project that uses the Anthropic Claude API to provide intelligent, 
        ATS-aware resume analysis. Built as a fully frontend React application with 
        no backend required — your resume data never leaves your browser.
      </p>

      {/* Features */}
      <div className="mb-14">
        <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-6">Features</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-list">
          {features.map(({ icon, title, desc }) => (
            <div key={title} className="bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-display text-xl text-ink-500">{icon}</span>
                <span className="font-body font-semibold text-sm text-ink-800 dark:text-ink-200">{title}</span>
              </div>
              <p className="font-body text-sm text-ink-500 dark:text-ink-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-12">
        <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-6">Tech Stack</span>
        <div className="border border-ink-200 dark:border-ink-700 divide-y divide-ink-200 dark:divide-ink-700">
          {techStack.map(({ name, role }) => (
            <div key={name} className="flex items-center justify-between px-5 py-3 bg-white dark:bg-ink-900">
              <span className="font-mono text-sm text-ink-700 dark:text-ink-300">{name}</span>
              <span className="font-body text-xs text-ink-400">{role}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 p-6 mb-8">
        <span className="font-mono text-xs tracking-widest uppercase text-ink-500 block mb-3">Privacy Note</span>
        <p className="font-body text-sm text-ink-600 dark:text-ink-400 leading-relaxed">
          Your resume text and API key are processed entirely in your browser. No data is stored on any server. 
          The API key is used only to call the Anthropic API directly and is never logged or retained. 
          History is stored only in-memory and clears when you refresh.
        </p>
      </div>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 bg-ink-900 dark:bg-paper text-paper dark:text-ink-900 font-body font-medium text-sm hover:bg-ink-700 dark:hover:bg-ink-100 transition-colors"
      >
        Start Analyzing
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  );
}
