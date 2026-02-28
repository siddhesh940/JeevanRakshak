// ==========================================
// Error Boundary — Production Error Handling
// ==========================================

import { AlertTriangle, Home, RefreshCw, Shield } from "lucide-react";
import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    // Log to console in development
    console.error("[JeevanRakshak Error Boundary]", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#030712] flex items-center justify-center px-5">
          <div className="max-w-lg w-full text-center">
            {/* Glow */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-red-500/[0.08] blur-[80px]" />
              </div>

              {/* Error Icon */}
              <div className="relative flex justify-center">
                <div className="w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <AlertTriangle size={36} className="text-red-400" />
                </div>
              </div>
            </div>

            {/* Message */}
            <h2 className="text-2xl font-extrabold text-white mb-3">
              Something Went Wrong
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed mb-4 max-w-sm mx-auto">
              An unexpected error occurred. This shouldn't happen — we're on it.
              Try refreshing or go back to the dashboard.
            </p>

            {/* Error details (collapsible) */}
            {this.state.error && (
              <details className="mb-6 text-left">
                <summary className="text-xs text-slate-600 cursor-pointer hover:text-slate-400 transition-colors mb-2">
                  Show error details
                </summary>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-auto max-h-40">
                  <p className="text-xs text-red-400 font-mono break-all">
                    {this.state.error.message}
                  </p>
                  {this.state.error.stack && (
                    <pre className="text-[10px] text-slate-600 mt-2 whitespace-pre-wrap break-all">
                      {this.state.error.stack
                        .split("\n")
                        .slice(0, 5)
                        .join("\n")}
                    </pre>
                  )}
                </div>
              </details>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.03] transition-all duration-300 active:scale-95"
              >
                <RefreshCw size={16} />
                Try Again
              </button>
              <button
                onClick={this.handleGoHome}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-300 text-sm font-semibold hover:bg-white/[0.08] transition-all duration-300"
              >
                <Home size={16} />
                Go to Dashboard
              </button>
            </div>

            {/* Brand footer */}
            <div className="mt-12 flex items-center justify-center gap-2 text-slate-600">
              <Shield size={14} className="text-red-400/50" />
              <span className="text-xs font-medium">JeevanRakshak Pro</span>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
