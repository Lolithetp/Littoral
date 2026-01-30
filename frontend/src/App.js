import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import About from './pages/About';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleNavigate = (page, product = null, category = null) => {
    setCurrentPage(page);
    if (product) {
      setSelectedProduct(product);
    }
    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory(null);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setCart([]);
  };

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="App">
      <Header
        user={user}
        cartCount={cart.length}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {currentPage === 'about' && (
          <About onNavigate={handleNavigate} />
        )}
        {currentPage === 'home' && (
          <ProductListing onProductClick={handleNavigate} onAddToCart={handleAddToCart} selectedCategory={selectedCategory} />
        )}
        {currentPage === 'product-detail' && selectedProduct && (
          <ProductDetail product={selectedProduct} onAddToCart={handleAddToCart} onBack={() => handleNavigate('home')} />
        )}
        {currentPage === 'cart' && (
          <Cart cart={cart} setCart={setCart} onCheckout={() => handleNavigate('checkout')} />
        )}
        {currentPage === 'checkout' && (
          <Checkout cart={cart} user={user} onNavigate={handleNavigate} />
        )}
        {currentPage === 'account' && (
          <Account user={user} onLogin={handleLogin} onNavigate={handleNavigate} />
        )}
      </main>
    </div>
  );
}

export default App;
