import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './SeizeTheMoment.css';

const SeizeTheMoment = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.5, 1], [0.75, 1.2]);
  const opacity = useTransform(scrollYProgress, [0.6, 0.95], [0.03, 0.12]);

  return (
    <section className="seize-section">
      {/* Dynamic Background Watermark */}
      <motion.div 
        className="seize-watermark"
        style={{ scale, opacity }}
      >
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="watermark-svg">
          <path d="M100 20C100 20 120 60 160 80C160 80 130 90 100 150C70 90 40 80 40 80C80 60 100 20 100 20Z" fill="url(#watermarkGradient)"/>
          <defs>
            <linearGradient id="watermarkGradient" x1="100" y1="20" x2="100" y2="150" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--color-gold)" />
              <stop offset="1" stopColor="var(--color-orange)" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="seize-content">
        <div className="seize-text-container">
          <motion.h2 
            className="seize-title animated-gradient-text"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            SEIZE THE MOMENT
          </motion.h2>
        </div>

        <motion.p 
          className="seize-subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.4 }}
        >
          "Every event tells a story. Ours begins soon."
        </motion.p>
      </div>
    </section>
  );
};

export default SeizeTheMoment;
