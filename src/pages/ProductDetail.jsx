import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import SkeletonLoader from "../components/SkeletonLoader";
import Breadcrumb from "../components/Breadcrumb";
import StarRating from "../components/StarRating";
import { formatCurrency } from "../utils/formatCurrency";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(CartContext);

  useDocumentTitle(product ? product.title : "Product Details");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <main style={styles.container}>
        <div style={{ marginBottom: "2rem", height: "20px", width: "150px", backgroundColor: "var(--gray-200)", borderRadius: "4px" }}></div>
        <SkeletonLoader type="detail" />
      </main>
    );
  }

  if (error) {
    return (
      <main style={styles.errorContainer}>
        <p style={styles.errorText}>❌ {error}</p>
        <button 
          style={styles.retryBtn} 
          onClick={() => window.location.reload()}
          aria-label="Retry loading product"
        >
          Retry
        </button>
      </main>
    );
  }

  if (!product) return null;

  return (
    <main style={styles.container}>
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Products", path: "/products" },
          { label: product.title, path: `/products/${product.id}` },
        ]}
      />
      
      <div style={styles.productContainer} className="product-detail-grid">
        <div style={styles.imageSection}>
          <div style={styles.imageWrapper}>
            <img src={product.image} alt={product.title} style={styles.image} />
          </div>
        </div>
        
        <div style={styles.details}>
          <p style={styles.category}>{product.category}</p>
          <h1 style={styles.title}>{product.title}</h1>
          
          {product.rating && (
            <StarRating rating={product.rating.rate} count={product.rating.count} />
          )}
          
          <p style={styles.price}>{formatCurrency(product.price)}</p>
          
          <p style={styles.description}>{product.description}</p>
          
          <button 
            style={styles.button} 
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.title} to cart`}
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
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

  productContainer: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "3rem",
    boxShadow: "var(--shadow-md)",
  },
  imageSection: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  imageWrapper: {
    width: "100%",
    maxWidth: "400px",
    height: "400px",
    backgroundColor: "var(--gray-50)",
    borderRadius: "12px",
    padding: "2rem",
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
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  category: {
    fontSize: "0.9rem",
    color: "var(--text-secondary)",
    textTransform: "uppercase",
    fontWeight: "600",
    letterSpacing: "0.5px",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "var(--text-primary)",
    lineHeight: "1.3",
    margin: 0,
  },

  price: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "var(--primary-color)",
    margin: "1rem 0",
  },
  description: {
    fontSize: "1rem",
    color: "var(--text-secondary)",
    lineHeight: "1.7",
    marginBottom: "1rem",
  },
  button: {
    padding: "1rem 2rem",
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
    fontSize: "1.1rem",
    fontWeight: "600",
    marginTop: "1rem",
    width: "fit-content",
  },
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "400px",
    gap: "1rem",
  },
  loadingText: {
    fontSize: "1.1rem",
    color: "var(--text-secondary)",
  },
  errorContainer: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "400px",
    gap: "1rem",
  },
  errorText: {
    color: "var(--danger-color)",
    fontSize: "1.2rem",
    fontWeight: "600",
  },
  retryBtn: {
    backgroundColor: "var(--primary-color)",
    color: "#fff",
    border: "none",
    padding: "0.75rem 2rem",
    cursor: "pointer",
    borderRadius: "8px",
    fontWeight: "600",
  },
};

export default ProductDetail;
