import React, { useState } from 'react';
import './ProductDetail.css';

function ProductDetail({ product, onAddToCart, onBack }) {
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="product-detail">
      <button className="back-btn" onClick={onBack}>← Back to Shopping</button>

      <div className="detail-container">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="detail-info">
          <h1>{product.name}</h1>
          <p className="detail-category">{product.category}</p>

          <div className="detail-rating">
            <span className="stars">★★★★☆</span>
            <span className="rating-value">{product.rating}</span>
            <span className="reviews-count">({product.reviews} customer reviews)</span>
          </div>

          <div className="detail-price">
            <span className="price">₹{product.price}</span>
            <span className="discount">-20% OFF</span>
          </div>

          <p className="description">
            High-quality {product.name.toLowerCase()} made from premium materials. Perfect for any occasion.
            Available in multiple sizes and colors.
          </p>

          <div className="detail-options">
            <div className="size-selection">
              <h3>Size</h3>
              <div className="sizes">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <button key={size} className="size-btn">
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-selection">
              <h3>Quantity</h3>
              <div className="quantity-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <input type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} />
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
            <button className="wishlist-btn">❤️ Add to Wishlist</button>
          </div>

          <div className="detail-features">
            <h3>Key Features</h3>
            <ul>
              <li>Premium quality fabric</li>
              <li>Comfortable fit</li>
              <li>Easy care and maintenance</li>
              <li>Available in multiple colors</li>
              <li>Free shipping on orders above ₹500</li>
            </ul>
          </div>

          <div className="detail-shipping">
            <h3>Shipping & Returns</h3>
            <p>Free shipping on orders above ₹500. Easy returns within 30 days.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
