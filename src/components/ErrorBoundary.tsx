import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode; fallbackTitle?: string },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallbackTitle?: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="brutal-card bg-[#B2ECEE] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 text-center">
          <p className="font-mono-label text-xs uppercase tracking-widest mb-2 text-[#FF1777]">
            Oops
          </p>
          <p className="font-bold text-lg text-[#120D16] dark:text-[#FAF6F0]">
            {this.props.fallbackTitle || 'This section hit a snag, but the rest of the portfolio is fine.'}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
