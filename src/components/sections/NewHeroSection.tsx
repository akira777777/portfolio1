import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "" }) => {
  const [glitchKey, setGlitchKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchKey(prev => prev + 1);
    }, 3000 + Math.random() * 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative ${className}`}>
      <span className="relative z-10 inline-block">{text}</span>
      <span 
        key={glitchKey}
        className="absolute top-0 left-0 w-full h-full text-red-500 opacity-70 animate-glitch-1"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)'
        }}
      >
        {text}
      </span>
      <span 
        key={glitchKey + 1}
        className="absolute top-0 left-0 w-full h-full text-cyan-400 opacity-70 animate-glitch-2"
        style={{
          clipPath: 'polygon(0 80%, 100% 20%, 100% 100%, 0 100%)'
        }}
      >
        {text}
      </span>
    </div>
  );
};

const TypewriterText: React.FC<{ text: string; delay?: number }> = ({ 
  text, 
  delay = 100 
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, text, delay]);

  return (
    <span>
      {displayedText}
      {currentIndex < text.length && (
        <span className="animate-pulse text-white">|</span>
      )}
    </span>
  );
};

const NewHeroSection: React.FC = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col justify-center items-center text-white relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] animate-pulse"></div>
      
      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-6xl">
        {/* Greeting */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-lg md:text-xl text-gray-300 mb-4">
            <TypewriterText text="Halo, I'm" delay={150} />
          </p>
        </motion.div>

        {/* Main name with glitch effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mb-8"
        >
          <GlitchText 
            text="Felix" 
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-wider pixelated"
          />
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="mb-12 max-w-2xl mx-auto"
        >
          <h2 className="text-xl md:text-2xl text-gray-300 mb-4">
            Digital Product Designer & Developer
          </h2>
          <p className="text-base md:text-lg text-gray-400 leading-relaxed">
            Creating pixel-perfect digital experiences with a passion for clean design, 
            innovative solutions, and cutting-edge technology.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors transform hover:scale-105 active:scale-95">
            View My Work
          </button>
          <button className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-all transform hover:scale-105 active:scale-95">
            Get In Touch
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-3 bg-white rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default NewHeroSection;