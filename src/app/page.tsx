'use client';

import dynamic from 'next/dynamic';
import Video from '../components/Video';
import Header from '../components/Header';
import Footer from '@/components/Footer';
import Manufacturing from '@/components/Manufacturing';
import Clients from '@/components/Clients';
import Features from '@/components/Features';

// Dynamically import Hero component with SSR disabled.
// The custom 'loading' component has been removed to allow the
// internal Suspense fallback in Hero.js to handle the loading state.
const Hero = dynamic(() => import("../components/Hero"), {
  ssr: false,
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
      <Footer />
    </div>
  );
}