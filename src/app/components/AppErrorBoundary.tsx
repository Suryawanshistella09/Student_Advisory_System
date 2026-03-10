import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Keep console output for debugging in development.
    console.error('Application error boundary:', error, info);
  }

  private resetApp = () => {
    localStorage.removeItem('ssplas_v1');
    localStorage.removeItem('ssplas_session');
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen grid place-items-center px-4 bg-gray-50 text-gray-900">
          <div className="max-w-md w-full bg-white border border-gray-200 rounded-xl p-6 space-y-4">
            <h1 className="text-xl font-semibold">Something went wrong</h1>
            <p className="text-sm text-gray-600">
              The app hit a runtime error. You can reset local data and reload.
            </p>
            <button
              onClick={this.resetApp}
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-700 text-white py-2"
            >
              Reset and Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
