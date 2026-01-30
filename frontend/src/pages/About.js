import React from 'react';
import './About.css';

function About({ onNavigate }) {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="hero-content">
          <h1>Welcome to FashionHub</h1>
          <p className="tagline">Your Ultimate Destination for Fashion</p>
        </div>
      </div>

      <div className="about-container">
        <section className="about-section">
          <h2>About Us</h2>
          <p>
            FashionHub is your one-stop destination for the latest fashion trends and styles. We believe 
            that fashion is a form of self-expression, and we're committed to bringing you the best 
            collection of clothing and accessories from around the world.
          </p>
          <p>
            With over a decade of experience in the fashion industry, we've built a reputation for quality, 
            style, and customer service. Our mission is to make fashion accessible to everyone while 
            maintaining the highest standards of quality.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            To empower individuals to express themselves through fashion while providing exceptional 
            quality products at competitive prices. We believe everyone deserves to look and feel their best.
          </p>
        </section>

        <section className="about-section">
          <h2>Why Choose FashionHub?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Curated Collection</h3>
              <p>Handpicked items from the best brands and designers worldwide</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Shipping</h3>
              <p>Quick and reliable delivery to your doorstep</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Secure Payment</h3>
              <p>Safe and encrypted payment methods for your peace of mind</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>Hassle-free 30-day return policy on all items</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Customer Support</h3>
              <p>24/7 customer support to help with any questions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Quality Assured</h3>
              <p>Every product meets our strict quality standards</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <div className="values-list">
            <div className="value-item">
              <h3>Quality</h3>
              <p>We never compromise on quality. Every item is carefully selected and inspected.</p>
            </div>
            <div className="value-item">
              <h3>Sustainability</h3>
              <p>We're committed to sustainable fashion practices and ethical sourcing.</p>
            </div>
            <div className="value-item">
              <h3>Innovation</h3>
              <p>We constantly innovate to bring you the latest trends and technologies.</p>
            </div>
            <div className="value-item">
              <h3>Customer First</h3>
              <p>Your satisfaction is our top priority. We listen and adapt to your needs.</p>
            </div>
          </div>
        </section>

        <section className="about-section contact-section">
          <h2>Get in Touch</h2>
          <div className="contact-info">
            <div className="contact-item">
              <h3>📧 Email</h3>
              <p>support@fashionhub.com</p>
            </div>
            <div className="contact-item">
              <h3>📱 Phone</h3>
              <p>+1 (800) 123-4567</p>
            </div>
            <div className="contact-item">
              <h3>📍 Location</h3>
              <p>123 Fashion Street, New York, NY 10001</p>
            </div>
            <div className="contact-item">
              <h3>🕐 Hours</h3>
              <p>Monday - Sunday: 9 AM - 6 PM EST</p>
            </div>
          </div>
        </section>

        <section className="about-section cta-section">
          <h2>Start Shopping Today</h2>
          <p>Explore our amazing collection and find your perfect style!</p>
          <button className="cta-btn" onClick={() => onNavigate('home')}>
            Browse Products
          </button>
        </section>
      </div>
    </div>
  );
}

export default About;
