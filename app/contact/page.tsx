'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', company: '', phone: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="bg-72mg-cream text-72mg-navy">
      <Header />
      
      {/* Hero Section */}
      <section className="px-6 md:px-12 py-20 md:py-32 min-h-[60vh] flex items-center">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="heading-luxury-pixel">Let&apos;s Build Something </span>
            <span className="heading-pixel-accent">Amazing</span>
          </h1>
          <p className="text-xl text-72mg-muted max-w-2xl mx-auto">
            Ready to elevate your digital presence? Get in touch and let&apos;s discuss your project.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="px-6 md:px-12 py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#1a3d5c]/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.form 
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="space-y-6 bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-[#1a3d5c]/10"
          >
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              >
                <label className="block text-sm font-bold heading-pixel-accent mb-2">
                  Your Name
                </label>
                <motion.input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border border-[#1a3d5c]/20 rounded-lg text-72mg-navy focus:outline-none focus:border-72mg-navy focus:ring-2 focus:ring-[#1a3d5c]/20 transition-all"
                  placeholder="John Doe"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
              >
                <label className="block text-sm font-bold heading-pixel-accent mb-2">
                  Email Address
                </label>
                <motion.input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border border-[#1a3d5c]/20 rounded-lg text-72mg-navy focus:outline-none focus:border-72mg-navy focus:ring-2 focus:ring-[#1a3d5c]/20 transition-all"
                  placeholder="your@email.com"
                />
              </motion.div>
            </div>

            {/* Company & Phone Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <label className="block text-sm font-bold heading-pixel-accent mb-2">
                  Company Name
                </label>
                <motion.input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border border-[#1a3d5c]/20 rounded-lg text-72mg-navy focus:outline-none focus:border-72mg-navy focus:ring-2 focus:ring-[#1a3d5c]/20 transition-all"
                  placeholder="Your company"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
              >
                <label className="block text-sm font-bold heading-pixel-accent mb-2">
                  Phone Number
                </label>
                <motion.input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  whileFocus={{ scale: 1.02 }}
                  className="w-full px-4 py-3 border border-[#1a3d5c]/20 rounded-lg text-72mg-navy focus:outline-none focus:border-72mg-navy focus:ring-2 focus:ring-[#1a3d5c]/20 transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </motion.div>
            </div>

            {/* Message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              <label className="block text-sm font-bold heading-pixel-accent mb-2">
                Project Details
              </label>
              <motion.textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                whileFocus={{ scale: 1.01 }}
                className="w-full px-4 py-3 border border-[#1a3d5c]/20 rounded-lg text-72mg-navy focus:outline-none focus:border-72mg-navy focus:ring-2 focus:ring-[#1a3d5c]/20 transition-all resize-none"
                placeholder="Tell us about your project, goals, and timeline..."
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="flex justify-center pt-4"
            >
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-72mg-navy text-72mg-cream rounded-full font-bold heading-pixel-accent text-lg hover:bg-72mg-navy-light transition-all shadow-md"
              >
                Send Message
              </motion.button>
            </motion.div>

            {/* Success Message */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center font-medium heading-pixel-accent"
              >
                Thank you! We&apos;ll get back to you shortly.
              </motion.div>
            )}
          </motion.form>
        </div>
      </section>

      {/* Info Section */}
      <section className="px-6 md:px-12 py-20 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="heading-pixel-accent">Other Ways to Connect</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl bg-72mg-cream text-center">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-xl font-bold mb-2 heading-pixel-accent">Email</h3>
              <p className="text-72mg-muted">hello@7pixels.dev</p>
            </div>
            <div className="p-8 rounded-xl bg-72mg-cream text-center">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-bold mb-2 heading-pixel-accent">Location</h3>
              <p className="text-72mg-muted">Available Worldwide</p>
            </div>
            <div className="p-8 rounded-xl bg-72mg-cream text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold mb-2 heading-pixel-accent">Response Time</h3>
              <p className="text-72mg-muted">Within 24 Hours</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
