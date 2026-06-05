import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Web Design',
    description: 'Beautiful, responsive websites that capture your brand essence and engage your audience across all devices.',
    features: ['UI/UX Design', 'Responsive Layout', 'Brand Integration', 'Interactive Elements']
  },
  {
    title: 'Web Development',
    description: 'Powerful, scalable web applications built with modern technologies for speed, security, and seamless performance.',
    features: ['Full Stack Development', 'Performance Optimization', 'Security Implementation', 'Database Design']
  },
  {
    title: 'Brand Strategy',
    description: 'Strategic brand development that defines your identity, messaging, and digital positioning in the market.',
    features: ['Brand Identity', 'Logo Design', 'Style Guides', 'Market Positioning']
  },
  {
    title: 'Online Presence',
    description: 'Complete digital ecosystem solutions—from domain setup to SEO optimization and content strategy.',
    features: ['SEO Optimization', 'Content Strategy', 'Analytics Setup', 'Domain Management']
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-72mg-cream text-72mg-navy">
      <Header />
      
      {/* Hero Section */}
      <section className="px-6 md:px-12 py-20 md:py-32 min-h-[60vh] flex items-center">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="heading-luxury-pixel">Our </span>
            <span className="heading-pixel-accent">Services</span>
          </h1>
          <p className="text-xl text-72mg-muted max-w-2xl mx-auto">
            Comprehensive solutions tailored to elevate your digital presence and grow your business.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-12 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-xl border border-[#1a3d5c]/10 hover:border-[#1a3d5c]/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-[#1a3d5c]/10 mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-72mg-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  <span className="heading-pixel-accent">{service.title}</span>
                </h3>
                <p className="text-72mg-muted mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <span className="text-72mg-navy font-bold">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-block px-6 py-2 bg-72mg-navy text-72mg-cream rounded-full font-bold heading-pixel-accent text-sm hover:bg-72mg-navy-light transition-colors"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 py-20 md:py-32 bg-gradient-to-br from-72mg-navy to-72mg-navy-light text-72mg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-72mg-cream/90">
            Let&apos;s discuss which services are right for your project.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-72mg-cream text-72mg-navy rounded-full font-bold heading-pixel-accent text-lg hover:bg-white transition-colors shadow-lg"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
