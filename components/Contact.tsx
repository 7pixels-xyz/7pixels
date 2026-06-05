'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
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

  const inputVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (idx: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: idx * 0.05, duration: 0.4 }
    })
  };

  return (
    <section id="contact" className="px-6 md:px-12 py-20 md:py-32 bg-72mg-cream relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#1a3d5c]/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-4 text-72mg-navy">
            <span className="heading-elegant-mixed">Let&apos;s Build Something </span>
            <span className="heading-elegant-italic">Amazing</span>
          </h2>
          <p className="text-xl text-72mg-muted max-w-2xl mx-auto">
            Ready to elevate your digital presence? Let&apos;s discuss your project and turn your vision into reality.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form 
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6 bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-[#1a3d5c]/10"
        >
          {/* Name & Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={inputVariants} initial="hidden" whileInView="visible" custom={0} viewport={{ once: true }}>
              <label className="block text-sm font-semibold text-72mg-navy mb-2">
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
            <motion.div variants={inputVariants} initial="hidden" whileInView="visible" custom={1} viewport={{ once: true }}>
              <label className="block text-sm font-semibold text-72mg-navy mb-2">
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
            <motion.div variants={inputVariants} initial="hidden" whileInView="visible" custom={2} viewport={{ once: true }}>
              <label className="block text-sm font-semibold text-72mg-navy mb-2">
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
            <motion.div variants={inputVariants} initial="hidden" whileInView="visible" custom={3} viewport={{ once: true }}>
              <label className="block text-sm font-semibold text-72mg-navy mb-2">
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
          <motion.div variants={inputVariants} initial="hidden" whileInView="visible" custom={4} viewport={{ once: true }}>
            <label className="block text-sm font-semibold text-72mg-navy mb-2">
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
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center pt-4"
          >
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-72mg"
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
              className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-center font-medium"
            >
              Thank you for reaching out! We&apos;ll get back to you shortly.
            </motion.div>
          )}
        </motion.form>
      </div>
    </section>
  );
}
