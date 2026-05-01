import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-64 p-8 text-center">
          <div className="w-12 h-12 border-2 border-red-300 flex items-center justify-center mb-4">
            <span className="text-red-500 font-display font-bold text-xl">!</span>
          </div>
          <h3 className="font-display text-xl text-ink-800 dark:text-ink-200 mb-2">Something went wrong</h3>
          <p className="font-mono text-xs text-ink-500 mb-4">{this.state.error?.message}</p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-5 py-2 bg-ink-900 text-paper font-body text-sm hover:bg-ink-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
