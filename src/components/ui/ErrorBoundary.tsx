import { Component, type ErrorInfo, type ReactNode } from 'react';
import { FIRM_INFO } from '../../data/firmInfo';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled UI error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
          <div className="max-w-lg w-full bg-white border border-rule p-8 sm:p-10 rounded-lg depth-card text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark mb-2">
              {FIRM_INFO.name}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
              Something went wrong while loading this page.
            </h1>
            <p className="mt-3 text-sm text-muted">
              Please reload the page or return to the homepage to continue exploring our services.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-navy text-ivory text-sm font-medium rounded-md hover:bg-navy-mid transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="px-5 py-2.5 border border-gold text-navy text-sm font-medium rounded-md hover:bg-gold hover:text-white transition-colors"
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
