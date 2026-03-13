import React, { useState } from 'react';
import UttarakhandMap from './components/UttarakhandMap';
import Map3D from './components/Map3D';
import './App.css';

/**
 * Main App component - Entry point of application
 * Renders a beautiful travel website homepage
 */
function App() {
  const [show3DMap, setShow3DMap] = useState(false);

  if (show3DMap) {
    return (
      <div className="App">
        <Map3D />
        <button className="back-to-main" onClick={() => setShow3DMap(false)}>
          ← Back to Main Site
        </button>
      </div>
    );
  }

  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover Uttarakhand</h1>
          <p className="hero-subtitle">Land of the Gods • Himalayan Paradise • Adventure Awaits</p>
          <div className="hero-buttons">
            <button className="hero-cta">Explore Destinations</button>
            <button className="hero-cta-3d" onClick={() => setShow3DMap(true)}>
              🎯 Try 3D Map Experience
            </button>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Destinations Section */}
      <section className="destinations">
        <div className="container">
          <h2 className="section-title">Popular Destinations</h2>
          <div className="destinations-grid">
            <div className="destination-card">
              <div className="destination-image">
                <div className="destination-overlay">
                  <span className="destination-category">Hill Stations</span>
                </div>
              </div>
              <div className="destination-info">
                <h3>Nainital</h3>
                <p>Lake District of India</p>
                <span className="destination-price">₹5,999</span>
              </div>
            </div>
            
            <div className="destination-card">
              <div className="destination-image">
                <div className="destination-overlay">
                  <span className="destination-category">Adventure</span>
                </div>
              </div>
              <div className="destination-info">
                <h3>Rishikesh</h3>
                <p>Yoga Capital of the World</p>
                <span className="destination-price">₹4,999</span>
              </div>
            </div>
            
            <div className="destination-card">
              <div className="destination-image">
                <div className="destination-overlay">
                  <span className="destination-category">Pilgrimage</span>
                </div>
              </div>
              <div className="destination-info">
                <h3>Haridwar</h3>
                <p>Gateway to God</p>
                <span className="destination-price">₹3,999</span>
              </div>
            </div>
            
            <div className="destination-card">
              <div className="destination-image">
                <div className="destination-overlay">
                  <span className="destination-category">Wildlife</span>
                </div>
              </div>
              <div className="destination-info">
                <h3>Jim Corbett</h3>
                <p>Tiger Reserve National Park</p>
                <span className="destination-price">₹7,999</span>
              </div>
            </div>
            
            <div className="destination-card">
              <div className="destination-image">
                <div className="destination-overlay">
                  <span className="destination-category">Hill Stations</span>
                </div>
              </div>
              <div className="destination-info">
                <h3>Mussoorie</h3>
                <p>Queen of Hill Stations</p>
                <span className="destination-price">₹6,999</span>
              </div>
            </div>
            
            <div className="destination-card">
              <div className="destination-image">
                <div className="destination-overlay">
                  <span className="destination-category">Adventure</span>
                </div>
              </div>
              <div className="destination-info">
                <h3>Auli</h3>
                <p>Skiing Paradise</p>
                <span className="destination-price">₹8,999</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title">Explore Uttarakhand Map</h2>
          <p className="map-description">Interactive map showing all districts and tourist destinations across Uttarakhand</p>
          <div className="map-container">
            <UttarakhandMap />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Uttarakhand</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏔️</div>
              <h3>Majestic Himalayas</h3>
              <p>Experience the breathtaking beauty of snow-capped peaks and pristine valleys</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏛️</div>
              <h3>Ancient Temples</h3>
              <p>Discover spiritual heritage at sacred pilgrimage sites</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌿</div>
              <h3>Wildlife Safari</h3>
              <p>Encounter exotic animals in their natural habitat</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🥾</div>
              <h3>Adventure Sports</h3>
              <p>Trekking, rafting, skiing, and paragliding adventures</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Travelers Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Amazing trekking experience in the Himalayas! The views were breathtaking and our guide was very knowledgeable."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👤</div>
                <div className="author-info">
                  <h4>Rahul Sharma</h4>
                  <span>Mumbai</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The spiritual journey to Char Dham was life-changing. Beautiful temples and peaceful environment."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👩</div>
                <div className="author-info">
                  <h4>Priya Patel</h4>
                  <span>Ahmedabad</span>
                </div>
              </div>
            </div>
            
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Jim Corbett National Park was incredible! Saw tigers and the resort was amazing."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👨</div>
                <div className="author-info">
                  <h4>Amit Kumar</h4>
                  <span>Delhi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready for Your Uttarakhand Adventure?</h2>
            <p>Join thousands of travelers who have discovered the magic of the Himalayas</p>
            <button className="cta-button">Start Planning Your Trip</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Uttarakhand Travel</h3>
              <p>Your gateway to the Land of Gods. Discover, explore, and experience the magic of the Himalayas.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#destinations">Destinations</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#testimonials">Reviews</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Contact</h4>
              <p>📧 info@uttarakhandtravel.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Dehradun, Uttarakhand</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Uttarakhand Travel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
