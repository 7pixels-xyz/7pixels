'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Our Work', href: '/our-work' },
    { label: 'Process', href: '/process' },
    { label: 'Team', href: '/team' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' }
  ];

  const socialLinks = [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Twitter', href: 'https://twitter.com' }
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

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="px-6 md:px-12 py-16 bg-72mg-navy text-72mg-cream border-t border-[#2A5080]/30">
      <div className="max-w-7xl mx-auto">
        {/* Footer Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="h-8 w-24">
              <Image 
                src="/7pixels-text-logo.png" 
                alt="7pixels" 
                width={120} 
                height={32}
                className="h-full w-auto invert"
              />
            </div>
            <p className="text-sm text-72mg-cream/80 leading-relaxed">
              Crafting beautiful digital experiences for businesses and artists worldwide.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-bold">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <motion.li key={link.href} whileHover={{ x: 5 }}>
                  <Link
                    href={link.href} 
                    className="text-sm text-72mg-cream/80 hover:text-72mg-cream transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Connect Section */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-bold">Connect</h3>
            <div className="flex gap-6">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-72mg-cream/80 hover:text-72mg-cream transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-lg font-bold">Get In Touch</h3>
            <div className="space-y-2 text-sm text-72mg-cream/80">
              <p>hello@7pixels.dev</p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ x: 3 }}
                  className="inline-block text-72mg-cream hover:text-white font-semibold transition-colors"
                >
                  Start a Project →
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-[#2A5080]/30 py-8 origin-left"
        />

        {/* Copyright */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-sm text-72mg-cream/60"
        >
          <p>© {currentYear} 7pixels. Crafting digital excellence.</p>
          <p className="mt-2">Designed and built with care.</p>
        </motion.div>
      </div>
    </footer>
  );
}
