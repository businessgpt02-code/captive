import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import AnimatedPhoenix from './AnimatedPhoenix';

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="hero-section">
      {/* Cinematic ambient layers */}
      <div className="hero-bg-overlay" />
      <div className="smoke-effect" />
      <div className="light-rays" />
      <div className="hero-glow-orb" />
      
      <AnimatedPhoenix />

      <div className="hero-content-wrapper">
        <motion.div 
          className="hero-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Editorial Text Column */}
          <div className="hero-text-col">
            <motion.span className="hero-pretitle" variants={itemVariants}>
              Brand Launch &bull; Dubai 2026
            </motion.span>
            
            <motion.h1 className="hero-editorial-title" variants={itemVariants}>
              <span className="hero-line">SOMETHING</span>
              <span className="hero-line text-gold-gradient italic-serif">EXTRAORDINARY</span>
              <span className="hero-line">IS COMING SOON</span>
            </motion.h1>

            <motion.p className="hero-editorial-description" variants={itemVariants}>
              Captive Events is preparing a new era of unforgettable experiences, 
              immersive productions, and exceptional celebrations. We design with purpose 
              and execute with absolute precision.
            </motion.p>
          </div>

          {/* Luxury Countdown & Registration Column */}
          <div className="hero-interactive-col">
            {/* Elegant Serif Countdown */}
            <motion.div className="luxury-countdown" variants={itemVariants}>
              <div className="countdown-item">
                <span className="count-num">{timeLeft.days.toString().padStart(2, '0')}</span>
                <span className="count-unit">Days</span>
              </div>
              <div className="countdown-divider" />
              <div className="countdown-item">
                <span className="count-num">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="count-unit">Hours</span>
              </div>
              <div className="countdown-divider" />
              <div className="countdown-item">
                <span className="count-num">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="count-unit">Mins</span>
              </div>
              <div className="countdown-divider" />
              <div className="countdown-item">
                <span className="count-num">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="count-unit">Secs</span>
              </div>
            </motion.div>

            {/* Refined Layout spacing spacer */}
            <div className="hero-interactive-spacer" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
