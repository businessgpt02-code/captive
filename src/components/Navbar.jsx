import React from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.header 
      className="navbar-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <div className="navbar-container">
        <div className="navbar-logo-wrapper">
          <img src="/logo.png" alt="Captive Events Logo" className="navbar-logo-img" />
        </div>

        <motion.a 
          href="https://wa.me/971581732763"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cta"
          style={{ textDecoration: 'none' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>WhatsApp</span>
          <div className="navbar-cta-dot" />
        </motion.a>
      </div>
      <div className="navbar-border-line" />
    </motion.header>
  );
};

export default Navbar;
