'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const projects = [
  { id: 1, title: 'Modern E-Commerce Platform', category: 'Web Development', color: 'from-blue-500 to-blue-600' },
  { id: 2, title: 'Artist Portfolio', category: 'Brand & Web Design', color: 'from-purple-500 to-purple-600' },
  { id: 3, title: 'Digital Agency Rebrand', category: 'Brand Strategy', color: 'from-pink-500 to-pink-600' },
  { id: 4, title: 'SaaS Product Launch', category: 'Full Stack Development', color: 'from-green-500 to-green-600' },
  { id: 5, title: 'Creative Studio Identity', category: 'Branding', color: 'from-orange-500 to-orange-600' },
  { id: 6, title: 'Business Website Suite', category: 'Web Design', color: 'from-indigo-500 to-indigo-600' }
];

export default function Works() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length);
    setIsAutoPlay(false);
  };

  return (
    <section id="works" className="px-6 md:px-12 py-20 md:py-32 bg-72mg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-72mg-navy">
            <span className="heading-elegant-mixed">Our </span>
            <span className="heading-elegant-italic">Portfolio</span>
          </h2>
          <p className="text-lg text-72mg-muted mt-4 max-w-2xl mx-auto">
            Showcase of projects where we turned ideas into stunning digital experiences
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className={`relative bg-gradient-to-br ${projects[currentSlide].color} rounded-2xl overflow-hidden h-80 md:h-[500px] flex items-center justify-center shadow-2xl`}
            >
              <div className="absolute inset-0 bg-black/20" />
              <motion.div 
                className="relative text-center z-10"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
                  {projects[currentSlide].title}
                </h3>
                <p className="text-white/90 text-lg">
                  {projects[currentSlide].category}
                </p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-72mg-navy text-72mg-cream p-3 rounded-full hover:bg-72mg-navy-light transition z-10 shadow-lg"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-72mg-navy text-72mg-cream p-3 rounded-full hover:bg-72mg-navy-light transition z-10 shadow-lg"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex gap-3">
            {projects.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => {
                  setCurrentSlide(idx);
                  setIsAutoPlay(false);
                }}
                className={`rounded-full transition ${
                  idx === currentSlide 
                    ? 'bg-72mg-navy w-8 h-3' 
                    : 'bg-72mg-muted/40 w-3 h-3 hover:bg-72mg-muted/60'
                }`}
                whileHover={{ scale: 1.2 }}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* View More Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/portfolio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 border-2 border-72mg-navy text-72mg-navy font-semibold rounded-full hover:bg-72mg-navy hover:text-72mg-cream transition-all duration-300 shadow-md heading-pixel-accent"
            >
              View More Projects
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
