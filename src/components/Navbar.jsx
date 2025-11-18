import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { getCartCount } = useContext(CartContext);
  const cartCount = getCartCount();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav style={styles.nav} role="navigation" aria-label="Main navigation">
      <div style={styles.container}>
        <Link to="/" style={styles.logoLink} onClick={() => setMobileMenuOpen(false)}>
          <h2 style={styles.logo}>🛍️ MyStore</h2>
        </Link>

        {/* Hamburger Menu Button */}
        <button
          style={styles.hamburger}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span style={mobileMenuOpen ? { ...styles.hamburgerLine, ...styles.hamburgerLineOpen1 } : styles.hamburgerLine}></span>
          <span style={mobileMenuOpen ? { ...styles.hamburgerLine, ...styles.hamburgerLineOpen2 } : styles.hamburgerLine}></span>
          <span style={mobileMenuOpen ? { ...styles.hamburgerLine, ...styles.hamburgerLineOpen3 } : styles.hamburgerLine}></span>
        </button>

        {/* Desktop Menu */}
        <div style={styles.links}>
          <Link to="/" style={styles.link} aria-label="Go to home page">
            Home
          </Link>
          <Link to="/products" style={styles.link} aria-label="Browse products">
            Products
          </Link>
          <Link to="/cart" style={styles.linkCart} aria-label={`View cart with ${cartCount} items`}>
            <span>🛒 Cart</span>
            {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
          </Link>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={styles.mobileMenu}>
            <Link
              to="/"
              style={styles.mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              style={styles.mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/cart"
              style={styles.mobileLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              🛒 Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: "var(--dark)",
    color: "#fff",
    boxShadow: "var(--shadow-md)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    position: "relative",
  },
  logoLink: {
    textDecoration: "none",
    color: "inherit",
  },
  logo: {
    margin: 0,
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#fff",
  },
  links: {
    display: "flex",
    gap: "2rem",
    alignItems: "center",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: "500",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    transition: "var(--transition)",
  },
  linkCart: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "1rem",
    fontWeight: "500",
    padding: "0.5rem 1rem",
    borderRadius: "6px",
    transition: "var(--transition)",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    backgroundColor: "var(--primary-color)",
    position: "relative",
  },
  badge: {
    backgroundColor: "var(--danger-color)",
    color: "#fff",
    borderRadius: "50%",
    padding: "0.15rem 0.5rem",
    fontSize: "0.75rem",
    fontWeight: "bold",
    minWidth: "1.25rem",
    textAlign: "center",
    position: "absolute",
    top: "-5px",
    right: "-5px",
  },
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: "4px",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "0.5rem",
  },
  hamburgerLine: {
    width: "25px",
    height: "3px",
    backgroundColor: "#fff",
    borderRadius: "2px",
    transition: "all 0.3s ease",
  },
  hamburgerLineOpen1: {
    transform: "rotate(45deg) translateY(7px)",
  },
  hamburgerLineOpen2: {
    opacity: 0,
  },
  hamburgerLineOpen3: {
    transform: "rotate(-45deg) translateY(-7px)",
  },
  mobileMenu: {
    display: "none",
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "var(--dark)",
    flexDirection: "column",
    padding: "1rem 2rem",
    boxShadow: "var(--shadow-lg)",
  },
  mobileLink: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "1.1rem",
    fontWeight: "500",
    padding: "1rem 0",
    borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
  },
};

// Add media query styles
if (typeof window !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = `
    @media (max-width: 768px) {
      nav > div > div:nth-child(3) {
        display: none !important;
      }
      nav button {
        display: flex !important;
      }
      nav > div > div:last-child {
        display: flex !important;
      }
    }
  `;
  document.head.appendChild(styleSheet);
}

export default Navbar;
