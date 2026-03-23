import React from "react";
import type { Product } from "../types/Product";
import "./ProductCard.css";

/**
 * Props for the ProductCard component
 * product: the TV product data to display
 * onAddToCart: callback when "Add to Cart" button is clicked
 */
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="product-card" id={`product-card-${product.id}`}>
      {/* Product Image */}
      <div className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {/* Brand badge overlay */}
        <span className="product-card__brand-badge">{product.brand}</span>
      </div>

      {/* Product Details */}
      <div className="product-card__info">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__description">{product.description}</p>

        {/* Price and Add to Cart */}
        <div className="product-card__footer">
          <span className="product-card__price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button
            className="product-card__add-btn"
            onClick={() => onAddToCart(product)}
            id={`add-to-cart-${product.id}`}
          >
            {/* Cart plus icon */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
