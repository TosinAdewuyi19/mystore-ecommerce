const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer} role="contentinfo">
      <div style={styles.container}>
        <div style={styles.section}>
          <h3 style={styles.heading}>🛍️ MyStore</h3>
          <p style={styles.text}>Your one-stop shop for quality products</p>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.heading}>Quick Links</h4>
          <ul style={styles.list}>
            <li><a href="/" style={styles.link}>Home</a></li>
            <li><a href="/products" style={styles.link}>Products</a></li>
            <li><a href="/cart" style={styles.link}>Cart</a></li>
          </ul>
        </div>
        
        <div style={styles.section}>
          <h4 style={styles.heading}>Contact</h4>
          <p style={styles.text}>📧 adewuyitosin19@gmail.com</p>
          <p style={styles.text}>📞 +234 808 348 4717</p>
        </div>
      </div>
      
      <div style={styles.copyright}>
        <p>&copy; {currentYear} MyStore. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "var(--gray-900)",
    color: "#fff",
    marginTop: "auto",
    padding: "3rem 1rem 1rem",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "3rem",
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "0 2rem",
  },
  section: {
    marginBottom: "1rem",
  },
  heading: {
    marginTop: 0,
    marginBottom: "1rem",
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#fff",
  },
  text: {
    margin: "0.5rem 0",
    color: "var(--gray-300)",
    fontSize: "0.95rem",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  link: {
    color: "var(--gray-300)",
    textDecoration: "none",
    display: "block",
    padding: "0.4rem 0",
    transition: "var(--transition)",
    fontSize: "0.95rem",
  },
  copyright: {
    textAlign: "center",
    marginTop: "3rem",
    paddingTop: "2rem",
    borderTop: "1px solid var(--gray-700)",
    color: "var(--gray-400)",
    fontSize: "0.9rem",
  },
};

export default Footer;
