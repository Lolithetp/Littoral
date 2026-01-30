import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import './ProductListing.css';

function ProductListing({ onProductClick, onAddToCart, selectedCategory }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState(selectedCategory || 'All');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (selectedCategory) {
      setCategory(selectedCategory);
    } else {
      setCategory('All');
    }
  }, [selectedCategory]);

  useEffect(() => {
    // Fetch products from backend
    const mockProducts = [
      { id: 1, name: 'Casual T-Shirt', category: 'Men', price: 499, image: 'https://picsum.photos/300/400?random=1', rating: 4.5, reviews: 250 },
      { id: 2, name: 'Summer Dress', category: 'Women', price: 1299, image: 'https://picsum.photos/300/400?random=2', rating: 4.7, reviews: 180 },
      { id: 3, name: 'Denim Jeans', category: 'Men', price: 1599, image: 'https://picsum.photos/300/400?random=3', rating: 4.6, reviews: 420 },
      { id: 4, name: 'Floral Top', category: 'Women', price: 899, image: 'https://picsum.photos/300/400?random=4', rating: 4.4, reviews: 150 },
      { id: 5, name: 'Cargo Pants', category: 'Men', price: 1899, image: 'https://picsum.photos/300/400?random=5', rating: 4.5, reviews: 320 },
      { id: 6, name: 'Crop Top', category: 'Women', price: 599, image: 'https://picsum.photos/300/400?random=6', rating: 4.8, reviews: 290 },
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  }, [category, priceRange, searchTerm, products]);

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="product-listing">
      <div className="sidebar">
        <div className="filter-section">
          <h3>Filters</h3>

          <div className="filter-group">
            <h4>Search</h4>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <h4>Category</h4>
            {['All', 'Men', 'Women'].map(cat => (
              <label key={cat} className="filter-checkbox">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={category === cat}
                  onChange={(e) => setCategory(e.target.value)}
                />
                {cat}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Price Range</h4>
            <input
              type="range"
              min="0"
              max="5000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="price-slider"
            />
            <p>₹{priceRange[0]} - ₹{priceRange[1]}</p>
          </div>
        </div>
      </div>

      <div className="products-container">
        <div className="products-header">
          <h2>Shop Our Collection</h2>
          <p>Found {filteredProducts.length} products</p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="no-products">
            <p>No products found. Try adjusting your filters.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onProductClick={onProductClick}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductListing;
