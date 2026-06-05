'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const services = [
  {
    title: 'Web Design',
    description: 'Stunning, responsive websites that capture your brand essence and engage your audience across all devices.',
  },
  {
    title: 'Web Development',
    description: 'Powerful, scalable web applications built with modern technologies for speed, security, and seamless performance.',
  },
  {
    title: 'Brand Strategy',
    description: 'Strategic brand development that defines your identity, messaging, and digital positioning in the market.',
  },
  {
    title: 'Online Presence',
    description: 'Complete digital ecosystem solutions—from domain setup to SEO optimization and content strategy.',
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
  hover: {
    y: -8,
    transition: { duration: 0.3 },
  },
};

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-12 py-20 md:py-32 bg-72mg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 text-72mg-navy">
            <span className="heading-elegant-mixed">What We </span>
            <span className="heading-elegant-italic">Create</span>
          </h2>
          <p className="text-lg text-72mg-muted max-w-2xl mx-auto">
            From concept to launch, we deliver digital solutions that elevate businesses and artists to new heights.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover="hover"
              className="group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a3d5c]/5 to-[#2A5080]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative p-8 bg-white rounded-xl border border-[#1a3d5c]/10 hover:border-[#1a3d5c]/30 transition-all duration-300">
                {/* Icon Background */}
                <motion.div 
                  className="w-12 h-12 rounded-lg bg-[#1a3d5c]/10 mb-6 flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg className="w-6 h-6 text-72mg-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </motion.div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#2A5080] transition-colors heading-pixel-accent">
                  {service.title}
                </h3>
                <p className="text-72mg-muted leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Services Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/services"
            className="inline-block px-8 py-3 border-2 border-72mg-navy text-72mg-navy rounded-full font-bold heading-pixel-accent hover:bg-72mg-navy hover:text-72mg-cream transition-all duration-300"
          >
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
