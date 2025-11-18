const SkeletonLoader = ({ type = "card" }) => {
  if (type === "card") {
    return (
      <div style={styles.card}>
        <div style={styles.imageSkeleton}></div>
        <div style={styles.textSkeleton}></div>
        <div style={styles.textSkeletonShort}></div>
        <div style={styles.buttonSkeleton}></div>
      </div>
    );
  }

  if (type === "detail") {
    return (
      <div style={styles.detailContainer}>
        <div style={styles.largeImageSkeleton}></div>
        <div style={styles.detailContent}>
          <div style={styles.textSkeleton}></div>
          <div style={styles.textSkeleton}></div>
          <div style={styles.textSkeletonShort}></div>
          <div style={styles.buttonSkeleton}></div>
        </div>
      </div>
    );
  }

  return null;
};

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "var(--shadow)",
  },
  imageSkeleton: {
    width: "100%",
    height: "200px",
    backgroundColor: "var(--gray-200)",
    borderRadius: "8px",
    marginBottom: "1rem",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  textSkeleton: {
    width: "100%",
    height: "20px",
    backgroundColor: "var(--gray-200)",
    borderRadius: "4px",
    marginBottom: "0.75rem",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  textSkeletonShort: {
    width: "60%",
    height: "20px",
    backgroundColor: "var(--gray-200)",
    borderRadius: "4px",
    marginBottom: "1rem",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  buttonSkeleton: {
    width: "100%",
    height: "40px",
    backgroundColor: "var(--gray-200)",
    borderRadius: "8px",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  detailContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "3rem",
    boxShadow: "var(--shadow-md)",
  },
  largeImageSkeleton: {
    width: "100%",
    height: "400px",
    backgroundColor: "var(--gray-200)",
    borderRadius: "12px",
    animation: "pulse 1.5s ease-in-out infinite",
  },
  detailContent: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
};

export default SkeletonLoader;
