import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import SkeletonLoader from "../components/SkeletonLoader";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Products = () => {
  useDocumentTitle("Products");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get("https://fakestoreapi.com/products"),
          axios.get("https://fakestoreapi.com/products/categories")
        ]);
        
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter products by category
  let filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(p => p.category === selectedCategory);

  // Filter by search query
  if (searchQuery) {
    filteredProducts = filteredProducts.filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Sort products by price
  const sortedProducts = [...filteredProducts].sort((a, b) =>
    sortOrder === "asc" ? a.price - b.price : b.price - a.price
  );

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.pageTitle}>Our Products</h2>
          <p style={styles.pageSubtitle}>Browse our collection of quality items</p>
        </div>
        <div style={styles.grid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <SkeletonLoader key={i} type="card" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.errorContainer}>
          <p style={styles.errorText}>❌ {error}</p>
          <button 
            style={styles.retryBtn} 
            onClick={() => window.location.reload()}
            aria-label="Retry loading products"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.pageTitle}>Our Products</h2>
        <p style={styles.pageSubtitle}>Browse our collection of quality items</p>
      </div>

      <div style={styles.searchBar}>
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
          aria-label="Search products"
        />
      </div>

      <div style={styles.filterBar}>
        <div style={styles.filterGroup}>
          <label htmlFor="category-filter" style={styles.label}>
            Category:
          </label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter products by category"
            style={styles.select}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat} style={{ textTransform: "capitalize" }}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.filterGroup}>
          <label htmlFor="price-sort" style={styles.label}>
            Sort by Price:
          </label>
          <select
            id="price-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort products by price"
            style={styles.select}
          >
            <option value="asc">💰 Low to High</option>
            <option value="desc">💎 High to Low</option>
          </select>
        </div>
      </div>

      {sortedProducts.length === 0 ? (
        <div style={styles.emptyState}>
          <p style={styles.emptyText}>
            😔 No products found {searchQuery ? `for "${searchQuery}"` : "in this category"}.
          </p>
        </div>
      ) : (
        <>
          <p style={styles.resultCount}>
            Showing {sortedProducts.length} {sortedProducts.length === 1 ? "product" : "products"}
          </p>
          <div style={styles.grid}>
            {sortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "2rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "3rem",
  },
  pageTitle: {
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "var(--text-primary)",
    marginBottom: "0.5rem",
  },
  pageSubtitle: {
    fontSize: "1.1rem",
    color: "var(--text-secondary)",
  },
  filterBar: {
    display: "flex",
    gap: "2rem",
    marginBottom: "2rem",
    padding: "1.5rem",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "var(--shadow)",
    flexWrap: "wrap",
  },
  filterGroup: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    flex: "1 1 200px",
  },
  label: {
    fontWeight: "600",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
  },
  select: {
    flex: 1,
    padding: "0.75rem",
    border: "1px solid var(--border-color)",
    borderRadius: "8px",
    fontSize: "1rem",
    backgroundColor: "#fff",
    cursor: "pointer",
    textTransform: "capitalize",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "2rem",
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
  emptyState: {
    textAlign: "center",
    padding: "4rem 2rem",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "var(--shadow)",
  },
  emptyText: {
    fontSize: "1.2rem",
    color: "var(--text-secondary)",
  },
  searchBar: {
    marginBottom: "2rem",
  },
  searchInput: {
    width: "100%",
    padding: "1rem 1.5rem",
    fontSize: "1rem",
    border: "2px solid var(--border-color)",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "var(--shadow-sm)",
    transition: "var(--transition)",
  },
  resultCount: {
    fontSize: "0.95rem",
    color: "var(--text-secondary)",
    marginBottom: "1rem",
    fontWeight: "500",
  },
};

export default Products;
