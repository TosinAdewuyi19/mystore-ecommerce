import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import StarRating from "./StarRating";
import { formatCurrency } from "../utils/formatCurrency";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={styles.card}>
      <Link to={`/products/${product.id}`} style={styles.link}>
        <div style={styles.imageContainer}>
          <img src={product.image} alt={product.title} style={styles.image} />
        </div>
        <div style={styles.content}>
          <h3 style={styles.title}>{product.title}</h3>
          <p style={styles.category}>{product.category}</p>
          {product.rating && <StarRating rating={product.rating.rate} />}
          <p style={styles.price}>{formatCurrency(product.price)}</p>
        </div>
      </Link>
      <button 
        style={styles.button} 
        onClick={() => addToCart(product)}
        aria-label={`Add ${product.title} to cart`}
      >
        Add to Cart
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    textAlign: "center",
    boxShadow: "var(--shadow)",
    transition: "var(--transition)",
    display: "flex",
    flexDirection: "column",
    height: "100%",
  },
  link: {
    textDecoration: "none",
    color: "inherit",
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  imageContainer: {
    width: "100%",
    height: "200px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1rem",
    backgroundColor: "var(--gray-50)",
    borderRadius: "8px",
    padding: "1rem",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  content: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  title: {
    fontSize: "1rem",
    fontWeight: "600",
    color: "var(--text-primary)",
    marginBottom: "0.5rem",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    lineHeight: "1.4",
  },
  category: {
    fontSize: "0.85rem",
    color: "var(--text-secondary)",
    textTransform: "capitalize",
    marginBottom: "0.5rem",
  },
  price: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "var(--primary-color)",
    marginTop: "auto",
  },
  button: {
    marginTop: "1rem",
    padding: "0.75rem",
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
    width: "100%",
    fontWeight: "600",
    fontSize: "0.95rem",
  },
};

export default ProductCard;
