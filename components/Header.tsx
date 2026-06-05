'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Header() {
  return (
      <motion.header 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between px-6 md:px-12 py-4 border-b border-[#1a3d5c]/10 backdrop-blur-sm sticky top-0 z-50 bg-72mg-cream/80"
    >
      <motion.div 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        className="cursor-pointer"
      >
        <Link href="/">
          <Image 
            src="/7pixels-logo.png" 
            alt="7pixels" 
            width={140} 
            height={40}
            className="h-9 w-auto"
            priority
          />
        </Link>
      </motion.div>

      <nav className="hidden md:flex gap-10 text-72mg-navy">
        {[
          { label: 'Services', href: '/services' },
          { label: 'Our Work', href: '/our-work' },
          { label: 'Process', href: '/process' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Contact', href: '/contact' }
        ].map((item, idx) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
          >
            <Link
              href={item.href}
              className="relative group heading-pixel-accent text-sm font-bold"
            >
              {item.label}
              <motion.span 
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-72mg-navy-light group-hover:w-full transition-all duration-300"
                whileHover={{ width: '100%' }}
              />
            </Link>
          </motion.div>
        ))}
      </nav>
    </motion.header>
  );
}
