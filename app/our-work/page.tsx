'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MuseumGallery from '@/components/MuseumGallery';
import Link from 'next/link';
import { motion } from 'framer-motion';
import CardSwap, { Card } from '@/components/CardSwap';

export default function OurWorkPage() {
  return (
    <main className="bg-72mg-cream text-72mg-navy">
      <Header />

      {/* Museum Gallery Section */}
      <MuseumGallery />

      {/* CardSwap Showcase Section - Featured Highlights */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="px-6 md:px-12 py-6 md:py-20 bg-72mg-cream relative min-h-[600px]"
      >
        <div className="max-w-4xl mx-auto mb-8">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="heading-elegant-mixed">Featured </span>
            <span className="heading-elegant-italic">Highlights</span>
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
            className="text-lg text-72mg-muted"
          >
            Hover to explore our most impactful projects and breakthrough moments.
          </motion.p>
        </div>

        <div style={{ position: 'relative', height: '750px', width: '100%' }}>
          <CardSwap
            width={875}
            height={700}
            cardDistance={90}
            verticalDistance={55}
            delay={5000}
            pauseOnHover
            skewAmount={6}
            easing="elastic"
          >
            <Card>
              <h3>E-Commerce Success</h3>
              <p>Achieved 40% conversion increase with seamless design and optimal UX flow</p>
            </Card>
            <Card>
              <h3>Artist Showcase</h3>
              <p>Created elegant portfolio with custom animations and gallery interactions</p>
            </Card>
            <Card>
              <h3>SaaS Platform</h3>
              <p>Built scalable application with real-time features and modern architecture</p>
            </Card>
            <Card>
              <h3>Brand Identity</h3>
              <p>Comprehensive rebrand including strategy, design, and digital presence</p>
            </Card>
            <Card>
              <h3>Mobile Launch</h3>
              <p>High-impact marketing website driving app downloads and user acquisition</p>
            </Card>
            <Card>
              <h3>Digital Innovation</h3>
              <p>Cutting-edge solutions combining strategy, design, and development excellence</p>
            </Card>
          </CardSwap>
        </div>
      </motion.section>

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
            <span className="heading-elegant-mixed">Ready to start </span>
            <span className="heading-elegant-italic">your project?</span>
          </h2>
          <p className="text-lg text-72mg-muted">
            Let's discuss how we can create something amazing together.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-72mg inline-block"
            >
              Get Started
            </motion.button>
          </Link>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
