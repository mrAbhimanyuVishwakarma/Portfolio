import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env?.DEV) {
      console.warn('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  handleGoBack = () => {
    this.setState({ hasError: false, error: null });
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = '/';
    }
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
          background: 'var(--bg, #090b10)',
          color: 'var(--text, #ffffff)',
          fontFamily: "'DM Sans', sans-serif"
        }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>500 — Something went wrong</h2>
          <p style={{ maxWidth: '500px', marginBottom: '1.5rem', opacity: 0.8 }}>
            An unexpected error occurred while rendering this view. You can return to your previous page or go home.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={this.handleGoBack}
              style={{
                padding: '10px 24px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'transparent',
                color: 'var(--text, #ffffff)',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Go Back
            </button>
            <button
              type="button"
              onClick={this.handleGoHome}
              style={{
                padding: '10px 24px',
                borderRadius: '999px',
                border: 'none',
                background: 'var(--accent, #ffffff)',
                color: '#090b10',
                fontWeight: '700',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Go Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
