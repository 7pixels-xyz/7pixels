'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import ServiceMenu from '@/components/ServiceMenu';
import Works from '@/components/Works';
import Philosophy from '@/components/Philosophy';
import Contact from '@/components/Contact';
import CurvedLoop from '@/components/CurvedLoop';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-72mg-cream text-72mg-navy">
      <Header />
      <Hero />
      <Services />
      <ServiceMenu />
      <Works />
      <Philosophy />
      <Contact />
      <CurvedLoop 
        marqueeText="Let's Create Something Amazing ✦ Let's Create Something Amazing ✦"
        speed={2}
        curveAmount={-90}
        direction="left"
        interactive={true}
        className="curved-loop-text"
      />
      <Footer />
    </main>
  );
}
