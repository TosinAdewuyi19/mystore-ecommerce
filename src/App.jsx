import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useContext } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import { CartProvider, CartContext } from "./context/CartContext";
import Cart from "./pages/Cart";
import Checkout from "./pages/CheckoutPage";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import Toast from "./components/Toast";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";

const AppContent = () => {
  const { toast, hideToast } = useContext(CartContext);

  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
        {toast && <Toast message={toast.message} type={toast.type} onClose={hideToast} />}
        <ScrollToTop />
      </div>
    </Router>
  );
};

const App = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;
