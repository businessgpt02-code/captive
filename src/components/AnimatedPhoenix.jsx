import React from 'react';
import { motion } from 'framer-motion';
import './AnimatedPhoenix.css';

const AnimatedPhoenix = () => {
  // Generate random floating ember sparks
  const embers = Array.from({ length: 30 });

  return (
    <div className="phoenix-container">
      {/* Layered Nebula Glow Orbs for luxury depth */}
      <motion.div 
        className="nebula-glow nebula-gold"
        animate={{
          scale: [1, 1.15, 1.05, 1],
          x: [0, -30, 20, 0],
          y: [0, 20, -10, 0],
          opacity: [0.3, 0.45, 0.35, 0.3],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="nebula-glow nebula-orange"
        animate={{
          scale: [1, 1.25, 0.95, 1],
          x: [0, 40, -30, 0],
          y: [0, -20, 30, 0],
          opacity: [0.25, 0.4, 0.3, 0.25],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="nebula-glow nebula-dark"
        animate={{
          scale: [1, 1.1, 1.2, 1],
          opacity: [0.15, 0.3, 0.2, 0.15],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Floating Phoenix Silhouette (Stylized Line Art / Glow) */}
      <motion.div 
        className="phoenix-silhouette"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.12, scale: 1 }}
        transition={{ duration: 3.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 20C100 20 120 60 160 80C160 80 130 90 100 150C70 90 40 80 40 80C80 60 100 20 100 20Z" fill="url(#phoenixGlowGrad)"/>
          <path d="M100 45C100 45 112 72 138 80C138 80 120 88 100 125C80 88 62 80 62 80C88 72 100 45 100 45Z" fill="url(#phoenixInnerGrad)" opacity="0.6"/>
          <defs>
            <linearGradient id="phoenixGlowGrad" x1="100" y1="20" x2="100" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--color-gold-bright)" />
              <stop offset="1" stopColor="var(--color-orange)" />
            </linearGradient>
            <linearGradient id="phoenixInnerGrad" x1="100" y1="45" x2="100" y2="125" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--color-orange)" />
              <stop offset="1" stopColor="var(--color-gold)" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Floating Sparks/Embers */}
      <div className="embers-layer">
        {embers.map((_, i) => {
          const size = Math.random() * 4 + 1.5;
          const initialX = Math.random() * 100 - 50 + "vw";
          const initialY = Math.random() * 100 - 30 + "vh";
          const duration = Math.random() * 12 + 8;
          const delay = Math.random() * -10; // Negative delay so sparks are already moving on load

          return (
            <motion.div
              key={i}
              className="phoenix-ember"
              style={{
                width: size,
                height: size,
                x: initialX,
                y: initialY,
              }}
              animate={{
                y: [initialY, `calc(${initialY} - 40vh)`],
                x: [initialX, `calc(${initialX} + ${Math.random() * 20 - 10}vw)`],
                opacity: [0, 0.7, 0],
                scale: [0.5, 1.2, 0.5]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

export default AnimatedPhoenix;
