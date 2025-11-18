import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { formatCurrency, USD_TO_NAIRA_RATE } from "../utils/formatCurrency";

const CartItem = ({ item }) => {
  const { removeFromCart, incrementQuantity, decrementQuantity } = useContext(CartContext);

  return (
    <li style={styles.item}>
      <div style={styles.imageContainer}>
        <img src={item.image} alt={item.title} style={styles.image} />
      </div>
      <div style={styles.details}>
        <h4 style={styles.title}>{item.title}</h4>
        <p style={styles.category}>{item.category}</p>
        <p style={styles.price}>{formatCurrency(item.price)}</p>
      </div>
      <div style={styles.actions}>
        <div style={styles.quantityControls}>
          <button
            style={styles.quantityBtn}
            onClick={() => decrementQuantity(item.id)}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span style={styles.quantity}>{item.quantity}</span>
          <button
            style={styles.quantityBtn}
            onClick={() => incrementQuantity(item.id)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <p style={styles.subtotal}>
          Subtotal: <strong>{formatCurrency(item.price * item.quantity)}</strong>
        </p>
        <button
          style={styles.removeBtn}
          onClick={() => removeFromCart(item.id)}
          aria-label={`Remove ${item.title} from cart`}
        >
          🗑️ Remove
        </button>
      </div>
    </li>
  );
};

const styles = {
  item: {
    display: "flex",
    gap: "1.5rem",
    padding: "1.5rem 0",
    borderBottom: "1px solid var(--border-color)",
  },
  imageContainer: {
    width: "120px",
    height: "120px",
    flexShrink: 0,
    backgroundColor: "var(--gray-50)",
    borderRadius: "8px",
    padding: "0.75rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  details: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  title: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "var(--text-primary)",
    margin: 0,
  },
  category: {
    fontSize: "0.9rem",
    color: "var(--text-secondary)",
    textTransform: "capitalize",
    margin: 0,
  },
  price: {
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "var(--primary-color)",
    margin: 0,
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "1rem",
  },
  quantityControls: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    backgroundColor: "var(--gray-50)",
    padding: "0.5rem",
    borderRadius: "8px",
  },
  quantityBtn: {
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    border: "none",
    padding: "0.25rem 0.75rem",
    cursor: "pointer",
    fontSize: "1.1rem",
    borderRadius: "6px",
    fontWeight: "600",
    minWidth: "32px",
  },
  quantity: {
    padding: "0 0.75rem",
    fontWeight: "700",
    fontSize: "1.1rem",
    color: "var(--text-primary)",
    minWidth: "30px",
    textAlign: "center",
  },
  subtotal: {
    fontSize: "1rem",
    color: "var(--text-secondary)",
    margin: 0,
  },
  removeBtn: {
    backgroundColor: "transparent",
    color: "var(--danger-color)",
    border: "1px solid var(--danger-color)",
    padding: "0.5rem 1rem",
    cursor: "pointer",
    borderRadius: "6px",
    fontWeight: "600",
    fontSize: "0.9rem",
  },
};

export default CartItem;
