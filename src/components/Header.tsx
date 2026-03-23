import React, { useState } from "react";
import "./Header.css";

/**
 * Props for the Header component
 * cartCount: number of items currently in the cart
 * onCartClick: callback when the cart button is clicked
 * activeSection: which section is currently active
 * onNavigate: callback to navigate between sections
 */
interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  activeSection: "home" | "products" | "cart";
  onNavigate: (section: "home" | "products" | "cart") => void;
}

const Header: React.FC<HeaderProps> = ({
  cartCount,
  onCartClick,
  activeSection,
  onNavigate,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /** Navigate and close mobile menu */
  const handleNav = (section: "home" | "products" | "cart") => {
    onNavigate(section);
    setIsMenuOpen(false);
  };

  return (
    <header className="header" id="header">
      {/* Logo / Brand */}
      <div className="header__logo" onClick={() => handleNav("home")}>
        {/* TV icon SVG */}
        <svg
          className="header__logo-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
          <polyline points="17 2 12 7 7 2" />
        </svg>
        <span className="header__logo-text">TV Store</span>
      </div>

      {/* Hamburger / Close button — visible only on mobile */}
      <button
        className="header__menu-btn"
        onClick={() => setIsMenuOpen((prev) => !prev)}
        id="menu-toggle"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMenuOpen ? (
          /* Close (X) icon */
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          /* Hamburger icon */
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        )}
      </button>

      {/* Navigation Links */}
      <nav className={`header__nav ${isMenuOpen ? "header__nav--open" : ""}`} id="main-navigation">
        <button
          className={`header__nav-link ${activeSection === "home" ? "header__nav-link--active" : ""}`}
          onClick={() => handleNav("home")}
          id="nav-home"
        >
          Home
        </button>
        <button
          className={`header__nav-link ${activeSection === "products" ? "header__nav-link--active" : ""}`}
          onClick={() => handleNav("products")}
          id="nav-products"
        >
          Products
        </button>
        <button
          className={`header__nav-link header__nav-link--cart ${activeSection === "cart" ? "header__nav-link--active" : ""}`}
          onClick={() => {
            handleNav("cart");
            onCartClick();
          }}
          id="nav-cart"
        >
          {/* Cart icon */}
          <svg
            className="header__cart-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Cart
          {/* Show badge only when cart has items */}
          {cartCount > 0 && (
            <span className="header__cart-badge" id="cart-badge">
              {cartCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
};

export default Header;
