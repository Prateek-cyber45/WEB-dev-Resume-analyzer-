import React, { useCallback, useState } from 'react';

export default function DropZone({ onTextExtracted, onFileName }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [fileName, setFileName] = useState('');

  const readFile = useCallback((file) => {
    if (!file) return;
    if (!file.name.match(/\.(txt|md|pdf)$/i) && file.type !== 'text/plain') {
      // For simplicity, read as text (PDF would need pdf.js in production)
    }
    setIsReading(true);
    setFileName(file.name);
    onFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      onTextExtracted(text);
      setIsReading(false);
    };
    reader.onerror = () => setIsReading(false);
    reader.readAsText(file);
  }, [onTextExtracted, onFileName]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) readFile(file);
  }, [readFile]);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) readFile(file);
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-sm transition-all duration-200 ${
        isDragOver
          ? 'border-accent-gold bg-amber-50 dark:bg-amber-950/20'
          : 'border-ink-300 dark:border-ink-600 hover:border-ink-500 dark:hover:border-ink-400'
      }`}
    >
      <label className="flex flex-col items-center justify-center py-12 px-6 cursor-pointer">
        <input
          type="file"
          accept=".txt,.md,.pdf,.doc,.docx"
          onChange={handleChange}
          className="sr-only"
        />
        {isReading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-ink-400 border-t-transparent rounded-full spin-slow" />
            <span className="font-body text-sm text-ink-500">Reading file…</span>
          </div>
        ) : fileName ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-ink-100 dark:bg-ink-800 flex items-center justify-center">
              <svg className="w-6 h-6 text-ink-600 dark:text-ink-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="font-body text-sm font-medium text-ink-700 dark:text-ink-300">{fileName}</span>
            <span className="font-mono text-xs text-ink-400 uppercase tracking-widest">Click to replace</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="w-12 h-12 border border-ink-300 dark:border-ink-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <div>
              <p className="font-body font-medium text-ink-700 dark:text-ink-300 text-sm">
                Drop your resume here
              </p>
              <p className="font-body text-xs text-ink-400 mt-1">.txt, .md files • or click to browse</p>
            </div>
          </div>
        )}
      </label>
    </div>
  );
}
