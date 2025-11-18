import { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { formatCurrency } from "../utils/formatCurrency";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Cart = () => {
  useDocumentTitle("Shopping Cart");
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <main style={styles.container}>
      <h2 style={styles.pageTitle}>🛒 Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div style={styles.emptyCart}>
          <p style={styles.emptyText}>Your cart is empty</p>
          <p style={styles.emptySubtext}>Add some products to get started!</p>
          <Link to="/products" style={styles.shopBtn}>
            Browse Products
          </Link>
        </div>
      ) : (
        <div style={styles.cartContent} className="cart-content-grid">
          <div style={styles.cartItems}>
            <ul style={styles.list}>
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
          </div>

          <div style={styles.summary}>
            <h3 style={styles.summaryTitle}>Order Summary</h3>
            <div style={styles.summaryRow}>
              <span>Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items):</span>
              <span style={styles.price}>{formatCurrency(totalPrice)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Shipping:</span>
              <span style={styles.freeShipping}>FREE</span>
            </div>
            <div style={styles.divider}></div>
            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total:</span>
              <span style={styles.totalPrice}>{formatCurrency(totalPrice)}</span>
            </div>
            
            <button 
              style={styles.checkoutBtn} 
              onClick={() => navigate("/checkout")}
              aria-label="Proceed to checkout"
            >
              Proceed to Checkout
            </button>
            <button 
              style={styles.clearBtn} 
              onClick={clearCart}
              aria-label="Clear all items from cart"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

const styles = {
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "2rem",
    minHeight: "calc(100vh - 300px)",
  },
  pageTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "var(--text-primary)",
    marginBottom: "2rem",
  },
  emptyCart: {
    textAlign: "center",
    padding: "4rem 2rem",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "var(--shadow)",
  },
  emptyText: {
    fontSize: "1.5rem",
    color: "var(--text-primary)",
    marginBottom: "0.5rem",
  },
  emptySubtext: {
    fontSize: "1.1rem",
    color: "var(--text-secondary)",
    marginBottom: "2rem",
  },
  shopBtn: {
    display: "inline-block",
    padding: "0.75rem 2rem",
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: "600",
    transition: "var(--transition)",
  },
  cartContent: {
    display: "grid",
    gridTemplateColumns: "1fr 400px",
    gap: "2rem",
  },
  cartItems: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "var(--shadow)",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  summary: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "2rem",
    boxShadow: "var(--shadow)",
    height: "fit-content",
    position: "sticky",
    top: "100px",
  },
  summaryTitle: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "var(--text-primary)",
    marginBottom: "1.5rem",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "1rem",
    color: "var(--text-secondary)",
  },
  price: {
    fontWeight: "600",
    color: "var(--text-primary)",
  },
  freeShipping: {
    fontWeight: "600",
    color: "var(--secondary-color)",
  },
  divider: {
    height: "1px",
    backgroundColor: "var(--border-color)",
    margin: "1.5rem 0",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "2rem",
  },
  totalLabel: {
    fontSize: "1.25rem",
    fontWeight: "700",
    color: "var(--text-primary)",
  },
  totalPrice: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "var(--primary-color)",
  },
  checkoutBtn: {
    width: "100%",
    backgroundColor: "var(--secondary-color)",
    color: "#fff",
    border: "none",
    padding: "1rem",
    cursor: "pointer",
    marginBottom: "0.75rem",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "1rem",
  },
  clearBtn: {
    width: "100%",
    backgroundColor: "transparent",
    color: "var(--danger-color)",
    border: "1px solid var(--danger-color)",
    padding: "0.75rem",
    cursor: "pointer",
    borderRadius: "8px",
    fontWeight: "600",
  },
};

export default Cart;
