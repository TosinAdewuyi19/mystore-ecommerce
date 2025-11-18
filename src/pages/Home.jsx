import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Home = () => {
  useDocumentTitle("Home");
  return (
    <main style={styles.container}>
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.title}>Welcome to MyStore</h1>
          <p style={styles.subtitle}>
            Discover amazing products at great prices. Shop the latest trends and find exactly what you need.
          </p>
          <Link to="/products" style={styles.button}>
            Browse Products →
          </Link>
        </div>
      </div>
      
      <section style={styles.features}>
        <div style={styles.feature}>
          <div style={styles.icon}>✨</div>
          <h3 style={styles.featureTitle}>Quality Products</h3>
          <p style={styles.featureText}>Curated selection of the best items from trusted brands</p>
        </div>
        <div style={styles.feature}>
          <div style={styles.icon}>🚀</div>
          <h3 style={styles.featureTitle}>Fast Shipping</h3>
          <p style={styles.featureText}>Get your orders delivered quickly and safely</p>
        </div>
        <div style={styles.feature}>
          <div style={styles.icon}>🔒</div>
          <h3 style={styles.featureTitle}>Secure Checkout</h3>
          <p style={styles.featureText}>Shop with confidence using our secure payment system</p>
        </div>
      </section>
    </main>
  );
};

const styles = {
  container: {
    minHeight: "calc(100vh - 200px)",
  },
  hero: {
    background: "linear-gradient(135deg, var(--primary-color) 0%, var(--primary-hover) 100%)",
    color: "#fff",
    padding: "5rem 2rem",
    textAlign: "center",
  },
  heroContent: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "1.5rem",
    fontWeight: "700",
    color: "#fff",
    lineHeight: "1.2",
  },
  subtitle: {
    fontSize: "1.25rem",
    marginBottom: "2.5rem",
    color: "rgba(255, 255, 255, 0.95)",
    lineHeight: "1.6",
  },
  button: {
    display: "inline-block",
    padding: "1rem 2.5rem",
    backgroundColor: "#fff",
    color: "var(--primary-color)",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "1.1rem",
    fontWeight: "600",
    transition: "var(--transition)",
    boxShadow: "var(--shadow-lg)",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2rem",
    maxWidth: "1280px",
    margin: "4rem auto",
    padding: "0 2rem",
  },
  feature: {
    textAlign: "center",
    padding: "2.5rem 2rem",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "var(--shadow)",
    transition: "var(--transition)",
  },
  icon: {
    fontSize: "3rem",
    marginBottom: "1rem",
  },
  featureTitle: {
    fontSize: "1.5rem",
    marginBottom: "1rem",
    color: "var(--text-primary)",
    fontWeight: "600",
  },
  featureText: {
    color: "var(--text-secondary)",
    lineHeight: "1.6",
  },
};

export default Home;
