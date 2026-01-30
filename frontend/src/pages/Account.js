import React, { useState } from 'react';
import './Account.css';

function Account({ user, onLogin, onNavigate }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      if (formData.email && formData.password) {
        onLogin({
          name: formData.email.split('@')[0],
          email: formData.email,
          id: Math.random(),
        });
      }
    } else {
      if (formData.name && formData.email && formData.password && formData.password === formData.confirmPassword) {
        onLogin({
          name: formData.name,
          email: formData.email,
          id: Math.random(),
        });
      } else {
        alert('Please fill in all fields correctly');
      }
    }
  };

  return (
    <div className="account-page">
      <div className="account-container">
        <div className="account-card">
          {user ? (
            <div className="user-profile">
              <h1>Welcome, {user.name}!</h1>
              <div className="profile-info">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Member since:</strong> January 2026</p>
              </div>

              <div className="profile-sections">
                <div className="profile-section">
                  <h3>My Orders</h3>
                  <p>You have no orders yet.</p>
                  <button className="section-btn" onClick={() => onNavigate('home')}>
                    Start Shopping
                  </button>
                </div>

                <div className="profile-section">
                  <h3>My Wishlist</h3>
                  <p>You have 0 items in your wishlist.</p>
                </div>

                <div className="profile-section">
                  <h3>My Addresses</h3>
                  <p>No saved addresses yet.</p>
                  <button className="section-btn">Add Address</button>
                </div>

                <div className="profile-section">
                  <h3>Account Settings</h3>
                  <button className="section-btn">Edit Profile</button>
                  <button className="section-btn">Change Password</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="auth-form">
              <h1>{isLogin ? 'Login' : 'Create Account'}</h1>

              <form onSubmit={handleSubmit}>
                {!isLogin && (
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                )}

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                {!isLogin && (
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                )}

                <button type="submit" className="auth-btn">
                  {isLogin ? 'Login' : 'Create Account'}
                </button>
              </form>

              <div className="auth-toggle">
                <p>
                  {isLogin ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    className="toggle-btn"
                    onClick={() => {
                      setIsLogin(!isLogin);
                      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                    }}
                  >
                    {isLogin ? 'Sign Up' : 'Login'}
                  </button>
                </p>
              </div>

              <div className="demo-info">
                <h3>Demo Credentials</h3>
                <p>Email: demo@example.com</p>
                <p>Password: demo123</p>
              </div>
            </div>
          )}
        </div>

        <div className="benefits-card">
          <h2>Member Benefits</h2>
          <div className="benefits-list">
            <div className="benefit-item">
              <span className="benefit-icon">🚚</span>
              <h4>Free Shipping</h4>
              <p>On orders above ₹500</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">💳</span>
              <h4>Secure Payments</h4>
              <p>100% secure transactions</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">↩️</span>
              <h4>Easy Returns</h4>
              <p>30-day return policy</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🎁</span>
              <h4>Exclusive Deals</h4>
              <p>Special member offers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Account;
