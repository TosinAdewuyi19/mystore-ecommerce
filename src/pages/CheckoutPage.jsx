import { useState } from "react";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

function CheckoutPage() {
  useDocumentTitle("Checkout");
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    email: "",
    cardNumber: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order submitted:", formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem", textAlign: "center" }}>
        <div style={{ backgroundColor: "#fff", borderRadius: "12px", padding: "3rem 2rem", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>✅</div>
          <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "1rem" }}>Thank you for your order!</h2>
          <p style={{ fontSize: "1.1rem", color: "#6b7280", marginBottom: "2rem" }}>
            We will send a confirmation email to <strong>{formData.email}</strong>
          </p>
          <a href="/products" style={{ display: "inline-block", padding: "0.75rem 2rem", backgroundColor: "#2563eb", color: "#fff", textDecoration: "none", borderRadius: "8px", fontWeight: "600" }}>
            Continue Shopping
          </a>
        </div>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "2rem", minHeight: "calc(100vh - 300px)" }}>
      <div style={{ backgroundColor: "#fff", borderRadius: "12px", padding: "2.5rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>💳 Checkout</h2>
        <p style={{ fontSize: "1rem", color: "#6b7280", marginBottom: "2rem" }}>Complete your purchase</p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="name" style={{ fontWeight: "600", fontSize: "0.95rem" }}>Name:</label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{ padding: "0.75rem", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "1rem" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="address" style={{ fontWeight: "600", fontSize: "0.95rem" }}>Address:</label>
            <input
              id="address"
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              style={{ padding: "0.75rem", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "1rem" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="email" style={{ fontWeight: "600", fontSize: "0.95rem" }}>Email:</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ padding: "0.75rem", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "1rem" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="cardNumber" style={{ fontWeight: "600", fontSize: "0.95rem" }}>Card Number:</label>
            <input
              id="cardNumber"
              type="text"
              name="cardNumber"
              value={formData.cardNumber}
              onChange={handleChange}
              required
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              style={{ padding: "0.75rem", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "1rem" }}
            />
          </div>

          <button type="submit" style={{ backgroundColor: "#10b981", color: "#fff", border: "none", padding: "1rem", cursor: "pointer", borderRadius: "8px", fontSize: "1.1rem", fontWeight: "600", marginTop: "1rem" }}>
            Place Order
          </button>
        </form>
      </div>
    </main>
  );
}

export default CheckoutPage;
