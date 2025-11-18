const StarRating = ({ rating, count }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div style={styles.container}>
      <div style={styles.stars}>
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} style={styles.star}>
            ⭐
          </span>
        ))}
        {hasHalfStar && <span style={styles.star}>⭐</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} style={styles.emptyStar}>
            ☆
          </span>
        ))}
      </div>
      <span style={styles.rating}>{rating.toFixed(1)}</span>
      {count && <span style={styles.count}>({count} reviews)</span>}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  stars: {
    display: "flex",
    gap: "0.1rem",
  },
  star: {
    fontSize: "1rem",
    color: "#fbbf24",
  },
  emptyStar: {
    fontSize: "1rem",
    color: "#d1d5db",
  },
  rating: {
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  count: {
    fontSize: "0.9rem",
    color: "var(--text-secondary)",
  },
};

export default StarRating;
