import React from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering issue occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F2EB] text-[#171717] flex items-center justify-center px-6">
          <div className="max-w-lg text-center border border-[#171717]/15 bg-white p-10">
            <p className="text-xs tracking-[0.22em] uppercase text-[#77736D]">
              Maison Noir
            </p>
            <h1 className="font-serif text-3xl mt-3">
              We encountered an interruption.
            </h1>
            <p className="text-sm text-[#77736D] mt-3 leading-relaxed">
              {this.state.errorMessage}
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase hover:bg-[#2B2B2B] transition-colors"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="px-6 py-3 border border-[#171717]/25 text-xs tracking-[0.18em] uppercase hover:border-[#171717] transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
