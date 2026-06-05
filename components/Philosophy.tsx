'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Philosophy() {
  const values = [
    { title: 'Pixel Perfect', description: 'Every detail matters. We obsess over precision and craftsmanship.' },
    { title: 'Strategic Thinking', description: 'Design without strategy is just decoration. We solve problems with purpose.' },
    { title: 'Timeless Design', description: 'We create work that stands the test of time, not just trends.' },
    { title: 'Collaboration', description: 'Your vision + Our expertise = Something extraordinary.' }
  ];

  return (
    <section className="px-6 md:px-12 py-20 md:py-32 bg-gradient-to-br from-72mg-cream to-[#ede8df]">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Main Philosophy Text */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <h2 className="text-4xl md:text-5xl text-72mg-navy">
            <span className="heading-elegant-mixed">Our </span>
            <span className="heading-elegant-italic">Philosophy</span>
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-72mg-muted leading-relaxed max-w-3xl mx-auto"
          >
            We believe technology and design should work together seamlessly. Every line of code, every pixel, and every interaction is crafted with intention—to create digital experiences that are both beautiful and functional.
          </motion.p>
        </motion.div>

        {/* Values Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="p-6 bg-white rounded-xl border border-[#1a3d5c]/10 hover:border-[#1a3d5c]/30 transition-all duration-300 shadow-sm hover:shadow-lg"
            >
              <motion.h3 
                className="text-xl font-bold mb-3 heading-pixel-accent"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {value.title}
              </motion.h3>
              <p className="text-72mg-muted text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Divider */}
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="w-16 h-1 bg-gradient-to-r from-72mg-navy/0 via-72mg-navy to-72mg-navy/0" />
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-6"
        >
          <p className="text-xl md:text-2xl text-72mg-navy font-bold">
            <span className="heading-luxury-pixel">Ready to build something </span>
            <span className="heading-pixel-accent">remarkable?</span>
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-72mg inline-block heading-pixel-accent"
              >
                Start Project
              </motion.button>
            </Link>
            <Link href="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-72mg-navy text-72mg-navy rounded-full font-bold heading-pixel-accent hover:bg-72mg-navy hover:text-72mg-cream transition-all"
              >
                Learn More
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
