'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We start by understanding your business, goals, target audience, and competitive landscape through in-depth research and consultation.'
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Based on our findings, we develop a comprehensive strategy that outlines the direction, messaging, and digital approach for your project.'
  },
  {
    number: '03',
    title: 'Design',
    description: 'Our design team creates beautiful, user-centered designs that reflect your brand identity and provide an excellent user experience.'
  },
  {
    number: '04',
    title: 'Development',
    description: 'We build your project using modern technologies, ensuring performance, security, and scalability for long-term success.'
  },
  {
    number: '05',
    title: 'Testing',
    description: 'Rigorous testing across devices and browsers ensures everything works perfectly and meets the highest quality standards.'
  },
  {
    number: '06',
    title: 'Launch & Support',
    description: 'We deploy your project and provide ongoing support, maintenance, and analytics to ensure continued success and growth.'
  }
];

export default function ProcessPage() {
  return (
    <main className="bg-72mg-cream text-72mg-navy">
      <Header />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="px-6 md:px-12 py-20 md:py-32 min-h-[60vh] flex items-center relative overflow-hidden"
      >
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#1a3d5c]/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            <span className="heading-elegant-mixed">Our </span>
            <span className="heading-elegant-italic">Process</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-72mg-muted max-w-2xl mx-auto"
          >
            A systematic approach to delivering exceptional results from concept to completion.
          </motion.p>
        </div>
      </motion.section>

      {/* Process Steps */}
      <section className="px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}
              >
                <div className="flex-1">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1a3d5c] to-[#2A5080] flex items-center justify-center mb-6">
                    <span className="text-3xl font-bold text-72mg-cream heading-pixel-accent">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 heading-elegant-mixed">
                    {step.title}
                  </h3>
                  <p className="text-lg text-72mg-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="flex-1">
                  <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-[#1a3d5c]/10 to-[#2A5080]/10" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="px-6 md:px-12 py-20 md:py-32 bg-gradient-to-br from-72mg-cream to-[#ede8df]"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="heading-elegant-mixed">Ready to get </span>
            <span className="heading-elegant-italic">started?</span>
          </h2>
          <p className="text-lg text-72mg-muted">
            Let's discuss your project and see how our process can help you succeed.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-72mg inline-block"
            >
              Start Project
            </motion.button>
          </Link>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
