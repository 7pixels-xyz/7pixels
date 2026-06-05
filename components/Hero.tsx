'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function Hero() {
  return (
    <section className="px-6 md:px-12 py-20 md:py-32 flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#1a3d5c]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#1a3d5c]/3 rounded-full blur-3xl" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center space-y-8"
      >
        {/* Logo */}
        <motion.div 
          variants={itemVariants}
          className="flex justify-center mb-8"
        >
          <Image 
            src="/7pixels-icon.png" 
            alt="7pixels icon" 
            width={120} 
            height={120}
            className="drop-shadow-lg"
          />
        </motion.div>

        {/* Main Headline */}
        <motion.div variants={itemVariants} className="space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-72mg-navy">
            <span className="block heading-elegant-mixed">Your Digital</span>
            <span className="block heading-elegant-italic">Presence</span>
            <span className="block heading-elegant-mixed">Matters</span>
          </h1>
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-72mg-muted max-w-3xl mx-auto leading-relaxed"
          >
            We craft beautiful, high-performance websites for businesses and artists. Build your online presence with pixel-perfect design and seamless functionality.
          </motion.p>
        </motion.div>

        {/* CTA Button */}
        <motion.div 
          variants={itemVariants}
          className="pt-8"
        >
          <Link href="/contact">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(26, 61, 92, 0.2)' }}
              whileTap={{ scale: 0.95 }}
              className="btn-72mg inline-block text-lg md:text-xl font-semibold heading-pixel-accent"
            >
              Start Your Project
            </motion.button>
          </Link>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div 
          variants={itemVariants}
          className="pt-20 flex justify-center"
        >
          <motion.div
            animate={{ 
              y: [0, 10, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="flex flex-col items-center gap-4 text-72mg-navy/40"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14m0 0l-7-7m7 7l7-7" />
            </svg>
            <span className="text-sm font-medium">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
