import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main style={styles.container}>
      <div style={styles.content}>
        <div style={styles.icon}>🔍</div>
        <h1 style={styles.title}>404</h1>
        <h2 style={styles.subtitle}>Page Not Found</h2>
        <p style={styles.text}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" style={styles.button} aria-label="Go back to home page">
          Go Back Home
        </Link>
      </div>
    </main>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "calc(100vh - 300px)",
    padding: "2rem",
  },
  content: {
    textAlign: "center",
    maxWidth: "500px",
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
    fontSize: "6rem",
    fontWeight: "700",
    color: "var(--primary-color)",
    margin: 0,
    lineHeight: "1",
  },
  subtitle: {
    fontSize: "2rem",
    color: "var(--text-primary)",
    marginTop: "1rem",
    marginBottom: "1rem",
    fontWeight: "600",
  },
  text: {
    fontSize: "1.1rem",
    color: "var(--text-secondary)",
    marginBottom: "2rem",
    lineHeight: "1.6",
  },
  button: {
    display: "inline-block",
    padding: "0.75rem 2rem",
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "var(--transition)",
  },
};

export default NotFound;
