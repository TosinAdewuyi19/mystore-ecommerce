import { useState, useEffect } from "react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      onClick={scrollToTop}
      style={styles.button}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  );
};

const styles = {
  button: {
    position: "fixed",
    bottom: "2rem",
    right: "2rem",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    boxShadow: "var(--shadow-lg)",
    zIndex: 999,
    transition: "var(--transition)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

export default ScrollToTop;
