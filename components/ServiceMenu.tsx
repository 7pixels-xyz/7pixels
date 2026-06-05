'use client';

import { motion } from 'framer-motion';

const serviceCategories = [
  {
    category: 'Web Services',
    services: [
      'Website Design & Development',
      'E-commerce Solutions',
      'Web Application Development',
      'Responsive Design',
      'Performance Optimization'
    ]
  },
  {
    category: 'Branding',
    services: [
      'Logo & Identity Design',
      'Brand Strategy & Guidelines',
      'Visual System Development',
      'Marketing Collateral',
      'Print & Digital Assets'
    ]
  },
  {
    category: 'Digital Presence',
    services: [
      'SEO Optimization',
      'Content Strategy',
      'Social Media Integration',
      'Analytics & Tracking',
      'Domain & Hosting Setup'
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const categoryVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6 },
  },
};

export default function ServiceMenu() {
  return (
    <section className="px-6 md:px-12 py-20 md:py-32 bg-72mg-cream">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-72mg-navy">
            Our Service Offerings
          </h2>
          <p className="text-lg text-72mg-muted mt-4 max-w-2xl mx-auto">
            Comprehensive solutions tailored to your specific needs
          </p>
        </motion.div>

        {/* Service Categories Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {serviceCategories.map((cat, index) => (
            <motion.div 
              key={index} 
              variants={categoryVariants}
              className="group"
            >
              <motion.div
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <h3 className="text-2xl font-bold text-72mg-navy border-b-2 border-[#1a3d5c]/20 pb-4 group-hover:border-[#1a3d5c]/50 transition-colors duration-300">
                  {cat.category}
                </h3>
                <ul className="space-y-3">
                  {cat.services.map((service, idx) => (
                    <motion.li 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.4 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3 text-72mg-muted hover:text-72mg-navy transition-colors duration-300 cursor-pointer group/item"
                    >
                      <span className="text-72mg-navy font-bold mt-1 group-hover/item:scale-150 transition-transform duration-300">•</span>
                      <span className="font-medium">{service}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
