import React from 'react';
import './Header.css';

function Header({ user, cartCount, onNavigate, onLogout }) {
  const handleCategoryClick = (category) => {
    onNavigate('home', null, category);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => onNavigate('about')}>
          <h1>🛍️ FashionHub</h1>
        </div>

        <nav className="navbar">
          <button className="nav-link" onClick={() => onNavigate('home')}>
            Home
          </button>
          <button className="nav-link" onClick={() => handleCategoryClick('Men')}>
            Men
          </button>
          <button className="nav-link" onClick={() => handleCategoryClick('Women')}>
            Women
          </button>
          <button className="nav-link" onClick={() => handleCategoryClick('Sale')}>
            Sale
          </button>
        </nav>

        <div className="header-actions">
          <button className="cart-btn" onClick={() => onNavigate('cart')}>
            🛒 Cart ({cartCount})
          </button>

          {user ? (
            <div className="user-menu">
              <button className="user-btn" onClick={() => onNavigate('account')}>
                👤 {user.name}
              </button>
              <button className="logout-btn" onClick={onLogout}>
                Logout
              </button>
            </div>
          ) : (
            <button className="login-btn" onClick={() => onNavigate('account')}>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
