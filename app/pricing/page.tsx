'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Starter',
    price: '$2,500',
    description: 'Perfect for small projects and businesses just getting online.',
    features: [
      'Single page website',
      'Responsive design',
      'Contact form',
      'Basic SEO setup',
      '1 month support'
    ],
    cta: 'Get Started'
  },
  {
    name: 'Professional',
    price: '$5,000',
    description: 'Ideal for growing businesses needing a comprehensive online presence.',
    features: [
      '5-10 page website',
      'Advanced design',
      'CMS integration',
      'SEO optimization',
      'Analytics setup',
      '3 months support'
    ],
    cta: 'Get Started',
    featured: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Full custom solutions for complex projects and large organizations.',
    features: [
      'Custom web application',
      'E-commerce integration',
      'Database design',
      'Advanced analytics',
      'Custom features',
      '6+ months support'
    ],
    cta: 'Contact Us'
  }
];

export default function PricingPage() {
  return (
    <main className="bg-72mg-cream text-72mg-navy">
      <Header />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-6 md:px-12 py-20 md:py-32 min-h-[60vh] flex items-center"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="heading-elegant-mixed">Transparent </span>
            <span className="heading-elegant-italic">Pricing</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-72mg-muted max-w-2xl mx-auto"
          >
            Choose the plan that's right for your project. All plans include ongoing support and updates.
          </motion.p>
        </div>
      </motion.section>

      {/* Pricing Plans */}
      <section className="px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className={`rounded-xl border transition-all duration-300 ${
                  plan.featured
                    ? 'border-[#1a3d5c] bg-[#1a3d5c]/5 p-8 md:scale-105 shadow-lg'
                    : 'border-[#1a3d5c]/10 bg-white p-8 hover:border-[#1a3d5c]/30 hover:shadow-lg'
                }`}
              >
                <h3 className="text-3xl font-bold mb-2 heading-elegant-mixed">
                  {plan.name}
                </h3>
                <p className="text-4xl font-bold text-[#1a3d5c] mb-4 heading-pixel-accent">
                  {plan.price}
                </p>
                <p className="text-72mg-muted mb-8">
                  {plan.description}
                </p>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-[#1a3d5c] mt-1 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-72mg-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-3 rounded-full font-bold transition-all duration-300 heading-pixel-accent ${
                      plan.featured
                        ? 'bg-[#1a3d5c] text-72mg-cream hover:bg-[#2A5080]'
                        : 'border-2 border-[#1a3d5c] text-[#1a3d5c] hover:bg-[#1a3d5c] hover:text-72mg-cream'
                    }`}
                  >
                    {plan.cta}
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="px-6 md:px-12 py-20 md:py-32 bg-gradient-to-br from-72mg-cream to-[#ede8df]"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            <span className="heading-elegant-mixed">Common </span>
            <span className="heading-elegant-italic">Questions</span>
          </h2>
          <div className="space-y-6">
            {[
              { q: 'Can I customize the plan?', a: 'Yes, all plans can be customized to fit your specific needs. Contact us to discuss your project.' },
              { q: 'Do you offer payment plans?', a: 'We offer flexible payment arrangements. Let\'s discuss what works best for your budget.' },
              { q: 'What\'s included in support?', a: 'Support includes bug fixes, minor updates, and technical assistance based on your plan.' }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="p-6 bg-white rounded-lg border border-[#1a3d5c]/10"
              >
                <h3 className="font-bold text-lg mb-2 heading-elegant-mixed">{item.q}</h3>
                <p className="text-72mg-muted">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
