import { useState, useCallback, useRef } from "react";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import { products } from "./data/products";
import type { Product, CartItem } from "./types/Product";

/**
 * Main App Component
 *
 * Manages the overall application state including:
 * - Cart items (add/remove)
 * - Cart panel visibility (open/close)
 * - Active navigation section
 * - Toast notifications for user feedback
 */
function App() {
  // ---- State ----
  const [cartItems, setCartItems] = useState<CartItem[]>([]); // items in cart
  const [isCartOpen, setIsCartOpen] = useState(false); // cart panel visibility
  const [activeSection, setActiveSection] = useState<
    "home" | "products" | "cart"
  >("home");
  const [toastMessage, setToastMessage] = useState(""); // toast text
  const [isToastVisible, setIsToastVisible] = useState(false); // toast visibility

  // Ref for the products section to scroll to
  const productsSectionRef = useRef<HTMLDivElement>(null);

  /**
   * Show a toast notification briefly
   */
  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    // Auto-hide after 2 seconds
    setTimeout(() => setIsToastVisible(false), 2000);
  }, []);

  /**
   * Add a product to the cart
   * If already in cart, increment quantity
   */
  const handleAddToCart = useCallback(
    (product: Product) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          // Product already in cart — increase quantity
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        // New product — add with quantity 1
        return [...prev, { ...product, quantity: 1 }];
      });
      showToast(`✅ ${product.name} added to cart!`);
    },
    [showToast]
  );

  /**
   * Remove a product from the cart entirely
   */
  const handleRemoveItem = useCallback((productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  /**
   * Toggle cart panel open/close
   */
  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  /**
   * Close cart panel
   */
  const closeCart = useCallback(() => {
    setIsCartOpen(false);
  }, []);

  /**
   * Navigate between sections
   */
  const handleNavigate = useCallback(
    (section: "home" | "products" | "cart") => {
      setActiveSection(section);
      if (section === "cart") {
        setIsCartOpen(true);
      } else if (section === "products") {
        // Scroll to products section smoothly
        setTimeout(() => {
          productsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      } else {
        // Scroll to top for home
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    []
  );

  /**
   * "Shop Now" button handler — scrolls to products
   */
  const handleShopNow = useCallback(() => {
    setActiveSection("products");
    setTimeout(() => {
      productsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  // Calculate total items in cart (sum of quantities)
  const totalCartItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      {/* Sticky Header / Navbar */}
      <Header
        cartCount={totalCartItems}
        onCartClick={toggleCart}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main className="app__main">
        {/* Hero Section */}
        <Hero onShopNow={handleShopNow} />

        {/* Products Section */}
        <div ref={productsSectionRef}>
          <ProductList products={products} onAddToCart={handleAddToCart} />
        </div>
      </main>

      {/* Footer */}
      <footer className="app__footer">
        © 2026 <span className="app__footer-brand">TV Store</span>. All rights
        reserved.
      </footer>

      {/* Cart Side Panel */}
      <Cart
        cartItems={cartItems}
        onRemoveItem={handleRemoveItem}
        isOpen={isCartOpen}
        onClose={closeCart}
      />

      {/* Toast Notification */}
      <div
        className={`toast ${isToastVisible ? "toast--visible" : ""}`}
        id="toast-notification"
      >
        {toastMessage}
      </div>
    </>
  );
}

export default App;
