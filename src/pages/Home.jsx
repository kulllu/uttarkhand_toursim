import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import UttarakhandMap from '../components/UttarakhandMap';
import './Home.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Home page component - Main landing page with hero section and interactive map
 * Features smooth scroll animations and modern travel website design
 */
const Home = () => {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);

  // Parallax effects for hero section
  useEffect(() => {
    const heroContent = heroRef.current?.querySelector('.hero-content');
    const heroVisual = heroRef.current?.querySelector('.hero-visual');
    const floatingElements = heroRef.current?.querySelectorAll('.floating-element');

    // Initial hero animations (flat)
    gsap.fromTo(heroContent,
      {
        y: 50,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: 0.3
      }
    );

    gsap.fromTo(heroVisual,
      {
        opacity: 0
      },
      {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        delay: 0.6
      }
    );

    floatingElements.forEach((element, index) => {
      gsap.fromTo(element,
        {
          opacity: 0,
          y: 20
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: 0.9 + index * 0.1,
          ease: "power2.out"
        }
      );
    });

    // Features section animations (flat)
    const featureCards = featuresRef.current?.querySelectorAll('.feature-card');
    if (featureCards) {
      featureCards.forEach((card, index) => {
        gsap.fromTo(card,
          {
            y: 30,
            opacity: 0
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: featuresRef.current,
              start: "top 80%",
              once: true
            }
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" ref={heroRef}>
        <div className="hero-content">
          <h1 className="hero-title">
            Discover the <span className="highlight">Land of Gods</span>
          </h1>
          <p className="hero-subtitle">
            Explore the breathtaking beauty of Uttarakhand - Where Himalayas meet spirituality
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">13</div>
              <div className="stat-label">Districts</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100+</div>
              <div className="stat-label">Destinations</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">∞</div>
              <div className="stat-label">Experiences</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-elements">
            <div className="floating-element element-1">🏔️</div>
            <div className="floating-element element-2">🌸</div>
            <div className="floating-element element-3">🚁</div>
            <div className="floating-element element-4">🙏</div>
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section className="map-section">
        <UttarakhandMap />
        {/* Extra content for scroll space */}
        <div className="scroll-spacer">
          <h2>Keep Scrolling to See the Magic!</h2>
          <p>The districts will separate as you scroll down the page...</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" ref={featuresRef}>
        <div className="container">
          <h2 className="section-title">Why Visit Uttarakhand?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏔️</div>
              <h3>Himalayan Paradise</h3>
              <p>Experience the majestic Himalayas with snow-capped peaks and pristine valleys</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🙏</div>
              <h3>Spiritual Journey</h3>
              <p>Discover ancient temples and sacred rivers that have been pilgrim destinations for centuries</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌲</div>
              <h3>Nature's Wonderland</h3>
              <p>Explore dense forests, wildlife sanctuaries, and the famous Valley of Flowers</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎿</div>
              <h3>Adventure Sports</h3>
              <p>From skiing in Auli to river rafting in Rishikesh, satisfy your adrenaline rush</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="cta-title">Start Your Journey</h2>
          <p className="cta-subtitle">
            Plan your perfect trip to the land where gods reside
          </p>
          <div className="cta-buttons">
            <button className="cta-button primary">
              Explore Districts
            </button>
            <button className="cta-button secondary">
              Travel Guide
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Explore Uttarakhand</h4>
              <p>Your gateway to the divine land of the Himalayas</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#map">Interactive Map</a></li>
                <li><a href="#destinations">Destinations</a></li>
                <li><a href="#travel-guide">Travel Guide</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Connect</h4>
              <div className="social-links">
                <a href="#" aria-label="Facebook">📘</a>
                <a href="#" aria-label="Instagram">📷</a>
                <a href="#" aria-label="Twitter">🐦</a>
                <a href="#" aria-label="YouTube">📺</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Explore Uttarakhand. Made with ❤️ for travelers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
