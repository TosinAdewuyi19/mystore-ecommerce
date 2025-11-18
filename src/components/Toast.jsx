import { useEffect } from "react";

const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    container: {
      position: "fixed",
      top: "100px",
      right: "20px",
      backgroundColor: type === "success" ? "var(--secondary-color)" : "var(--danger-color)",
      color: "#fff",
      padding: "1rem 1.5rem",
      borderRadius: "8px",
      boxShadow: "var(--shadow-lg)",
      zIndex: 9999,
      animation: "slideIn 0.3s ease-out",
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
      minWidth: "300px",
    },
    icon: {
      fontSize: "1.5rem",
    },
    message: {
      flex: 1,
      fontWeight: "500",
    },
    closeBtn: {
      background: "none",
      border: "none",
      color: "#fff",
      fontSize: "1.5rem",
      cursor: "pointer",
      padding: "0",
      lineHeight: "1",
    },
  };

  return (
    <div style={styles.container}>
      <span style={styles.icon}>{type === "success" ? "✓" : "✕"}</span>
      <span style={styles.message}>{message}</span>
      <button style={styles.closeBtn} onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  );
};

export default Toast;
