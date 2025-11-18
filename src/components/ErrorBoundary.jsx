import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <div style={styles.content}>
            <div style={styles.icon}>⚠️</div>
            <h1 style={styles.title}>Oops! Something went wrong</h1>
            <p style={styles.message}>
              We're sorry for the inconvenience. Please try refreshing the page.
            </p>
            <button
              style={styles.button}
              onClick={() => window.location.reload()}
            >
              Refresh Page
            </button>
            {import.meta.env.DEV && (
              <details style={styles.details}>
                <summary style={styles.summary}>Error Details</summary>
                <pre style={styles.pre}>{this.state.error?.toString()}</pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "2rem",
    backgroundColor: "var(--gray-50)",
  },
  content: {
    textAlign: "center",
    maxWidth: "600px",
    backgroundColor: "#fff",
    padding: "3rem 2rem",
    borderRadius: "12px",
    boxShadow: "var(--shadow-md)",
  },
  icon: {
    fontSize: "4rem",
    marginBottom: "1rem",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "var(--text-primary)",
    marginBottom: "1rem",
  },
  message: {
    fontSize: "1.1rem",
    color: "var(--text-secondary)",
    marginBottom: "2rem",
    lineHeight: "1.6",
  },
  button: {
    padding: "0.75rem 2rem",
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "600",
    cursor: "pointer",
  },
  details: {
    marginTop: "2rem",
    textAlign: "left",
  },
  summary: {
    cursor: "pointer",
    fontWeight: "600",
    marginBottom: "0.5rem",
  },
  pre: {
    backgroundColor: "var(--gray-100)",
    padding: "1rem",
    borderRadius: "4px",
    overflow: "auto",
    fontSize: "0.85rem",
  },
};

export default ErrorBoundary;
