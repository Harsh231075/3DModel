"use client";
import dynamic from 'next/dynamic';
import Video from '../components/Video';
import Header from '../components/Header';
import Footer from '@/components/Footer';
import Manufacturing from '@/components/Manufacturing';
import Clients from '@/components/Clients';
import Features from '@/components/Features';
import CTA from '@/components/Cta';

// Dynamically import Hero component with SSR disabled
const Hero = dynamic(() => import("../components/Hero"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-gray-700 text-xl">Loading 3D Scene...</div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'transparent' }}>
      <Header />
      <section id="home">
        <Hero />
      </section>
      <section id="features">
        <Video />
      </section>
      <Manufacturing />
      <Clients />
      <Features />
      <CTA />
      <Footer />
      {/* Add more sections for about and contact later */}
    </div>
  );
}
