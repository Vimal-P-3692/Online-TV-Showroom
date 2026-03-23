import React from "react";
import type { CartItem } from "../types/Product";
import "./Cart.css";

/**
 * Props for the Cart component
 * cartItems: list of items currently in the cart
 * onRemoveItem: callback to remove a specific item from the cart
 * isOpen: whether the cart panel is currently visible
 * onClose: callback to close the cart panel
 */
interface CartProps {
  cartItems: CartItem[];
  onRemoveItem: (productId: number) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Cart: React.FC<CartProps> = ({
  cartItems,
  onRemoveItem,
  isOpen,
  onClose,
}) => {
  // Calculate total price of all items in cart
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* Overlay background when cart is open */}
      <div
        className={`cart-overlay ${isOpen ? "cart-overlay--visible" : ""}`}
        onClick={onClose}
        id="cart-overlay"
      />

      {/* Slide-in Cart Panel */}
      <aside
        className={`cart ${isOpen ? "cart--open" : ""}`}
        id="cart-panel"
      >
        {/* Cart header */}
        <div className="cart__header">
          <h2 className="cart__title">
            {/* Shopping bag icon */}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Your Cart
          </h2>
          {/* Close button */}
          <button className="cart__close-btn" onClick={onClose} id="cart-close">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Cart items list */}
        <div className="cart__items" id="cart-items-list">
          {cartItems.length === 0 ? (
            /* Empty cart message */
            <div className="cart__empty" id="cart-empty-message">
              <svg
                className="cart__empty-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <p className="cart__empty-text">Your cart is empty</p>
              <p className="cart__empty-subtext">
                Add some amazing TVs to get started!
              </p>
            </div>
          ) : (
            /* Render each cart item */
            cartItems.map((item) => (
              <div
                className="cart__item"
                key={item.id}
                id={`cart-item-${item.id}`}
              >
                {/* Small product thumbnail */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart__item-image"
                />
                {/* Item details */}
                <div className="cart__item-info">
                  <h4 className="cart__item-name">{item.name}</h4>
                  <div className="cart__item-meta">
                    <span className="cart__item-price">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                    {item.quantity > 1 && (
                      <span className="cart__item-qty">x{item.quantity}</span>
                    )}
                  </div>
                </div>
                {/* Remove button */}
                <button
                  className="cart__item-remove"
                  onClick={() => onRemoveItem(item.id)}
                  id={`remove-item-${item.id}`}
                  title="Remove item"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Cart footer with total */}
        {cartItems.length > 0 && (
          <div className="cart__footer" id="cart-footer">
            <div className="cart__total">
              <span className="cart__total-label">Total</span>
              <span className="cart__total-price">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>
            <button className="cart__checkout-btn" id="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};

export default Cart;
