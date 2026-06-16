import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Camera, Heart, ArrowUpRight } from 'lucide-react';
import './WhatToExpect.css';

const services = [
  {
    num: "01",
    icon: <Sparkles size={24} />,
    title: "Event Experiences",
    description: "Luxury weddings, corporate events, and immersive celebrations designed to amaze.",
    bgGlow: "radial-gradient(circle, rgba(195,155,86,0.12) 0%, transparent 70%)"
  },
  {
    num: "02",
    icon: <Camera size={24} />,
    title: "Creative Productions",
    description: "Bespoke photography, cinema-grade videography, and dramatic visual storytelling.",
    bgGlow: "radial-gradient(circle, rgba(255,78,0,0.1) 0%, transparent 70%)"
  },
  {
    num: "03",
    icon: <Heart size={24} />,
    title: "Memorable Moments",
    description: "Impeccable coordination and emotional resonance that stays with guests forever.",
    bgGlow: "radial-gradient(circle, rgba(236,159,5,0.08) 0%, transparent 70%)"
  }
];

const WhatToExpect = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="wte-section" id="what-to-expect">
      <div className="wte-container">
        <motion.div 
          className="wte-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="wte-pretitle">Excellence Defined</span>
          <h2 className="wte-title">
            WHAT TO <span className="text-gold-gradient italic-serif">EXPECT</span>
          </h2>
        </motion.div>

        {/* Editorial Accordion List */}
        <div className="wte-list">
          {services.map((service, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={index}
                className="wte-row"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
              >
                {/* Background Glow Reveal */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div 
                      className="row-hover-bg"
                      style={{ background: service.bgGlow }}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </AnimatePresence>

                {/* Content Row Container */}
                <div className="row-content">
                  <span className="row-number">{service.num}</span>

                  <div className="row-title-block">
                    <motion.div 
                      className="row-icon-wrapper"
                      animate={{ 
                        color: isHovered ? 'var(--color-gold-bright)' : '#ffffff',
                        scale: isHovered ? 1.1 : 1
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      {service.icon}
                    </motion.div>
                    
                    <motion.h3 
                      className="row-title"
                      animate={{ 
                        x: isHovered ? 15 : 0,
                        color: isHovered ? '#ffffff' : 'rgba(255,255,255,0.85)',
                        fontStyle: isHovered ? 'italic' : 'normal'
                      }}
                      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    >
                      {service.title}
                    </motion.h3>
                  </div>

                  <p className="row-description">{service.description}</p>

                  <motion.div 
                    className="row-arrow-wrapper"
                    animate={{ 
                      rotate: isHovered ? 45 : 0,
                      color: isHovered ? 'var(--color-gold-bright)' : 'rgba(255,255,255,0.3)'
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <ArrowUpRight size={24} />
                  </motion.div>
                </div>

                <div className="row-border-line" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatToExpect;
