import React from "react";
import type { Product } from "../types/Product";
import ProductCard from "./ProductCard";
import "./ProductList.css";

/**
 * Props for the ProductList component
 * products: array of TV products to display
 * onAddToCart: callback passed to each ProductCard
 */
interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onAddToCart }) => {
  return (
    <section className="product-list" id="products-section">
      {/* Section header */}
      <div className="product-list__header">
        <h2 className="product-list__title">
          <span className="product-list__title-accent">Featured</span>{" "}
          Televisions
        </h2>
        <p className="product-list__subtitle">
          Discover our handpicked selection of premium smart TVs from top brands
        </p>
      </div>

      {/* Product grid */}
      <div className="product-list__grid" id="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
