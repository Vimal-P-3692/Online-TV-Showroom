import React from "react";
import "./Hero.css";

/**
 * Hero section displayed on the home page
 * Features a catchy headline and CTA button
 */
interface HeroProps {
  onShopNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <section className="hero" id="hero-section">
      {/* Decorative background shapes */}
      <div className="hero__bg-shape hero__bg-shape--1" />
      <div className="hero__bg-shape hero__bg-shape--2" />
      <div className="hero__bg-shape hero__bg-shape--3" />

      <div className="hero__content">
        <span className="hero__badge">✨ New Collection 2026</span>
        <h1 className="hero__title">
          Experience the Future of
          <span className="hero__title-gradient"> Home Entertainment</span>
        </h1>
        <p className="hero__subtitle">
          Discover stunning 4K, OLED &amp; QLED smart TVs from the world's
          leading brands. Immerse yourself in crystal-clear visuals.
        </p>
        <button className="hero__cta" onClick={onShopNow} id="shop-now-btn">
          Shop Now
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default Hero;
