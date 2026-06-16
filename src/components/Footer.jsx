import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-border-line" />
      <div className="footer-content">
        <div className="footer-brand">
          <div className="footer-logo-container">
            <img src="/logo.png" alt="Captive Events Logo" className="footer-logo-img" />
          </div>
          <p className="footer-tagline">Seize The Moment</p>
          <p className="footer-location">Dubai, UAE &bull; Global Events</p>
        </div>
        
        <div className="footer-socials">
          <motion.a 
            href="https://www.instagram.com/captiveevents/" 
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            whileHover={{ y: -5, color: "var(--color-gold-bright)" }}
            aria-label="Instagram"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
            </svg>
          </motion.a>
          <motion.a 
            href="https://www.facebook.com/Captiveeventsdubai/" 
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            whileHover={{ y: -5, color: "var(--color-gold-bright)" }}
            aria-label="Facebook"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </motion.a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Captive Events. Crafted for Unforgettable Memories.</p>
      </div>
    </footer>
  );
};

export default Footer;
