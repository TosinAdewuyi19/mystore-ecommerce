import { Link } from "react-router-dom";

const Breadcrumb = ({ items }) => {
  return (
    <nav style={styles.container} aria-label="Breadcrumb">
      <ol style={styles.list}>
        {items.map((item, index) => (
          <li key={index} style={styles.item}>
            {index < items.length - 1 ? (
              <>
                <Link to={item.path} style={styles.link}>
                  {item.label}
                </Link>
                <span style={styles.separator}>/</span>
              </>
            ) : (
              <span style={styles.current}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

const styles = {
  container: {
    marginBottom: "1.5rem",
  },
  list: {
    display: "flex",
    alignItems: "center",
    listStyle: "none",
    padding: 0,
    margin: 0,
    flexWrap: "wrap",
  },
  item: {
    display: "flex",
    alignItems: "center",
  },
  link: {
    color: "var(--primary-color)",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "var(--transition)",
  },
  separator: {
    margin: "0 0.5rem",
    color: "var(--text-secondary)",
  },
  current: {
    color: "var(--text-secondary)",
    fontSize: "0.9rem",
  },
};

export default Breadcrumb;
