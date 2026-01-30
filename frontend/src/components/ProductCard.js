import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onProductClick, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image" onClick={() => onProductClick('product-detail', product)}>
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <button className="view-btn">View Details</button>
        </div>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>

        <div className="rating">
          <span className="stars">★★★★☆</span>
          <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
        </div>

        <div className="product-footer">
          <span className="price">₹{product.price}</span>
          <button className="add-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
