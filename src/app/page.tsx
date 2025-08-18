"use client";
import dynamic from 'next/dynamic';
import Video from '../components/Video';
import Header from '../components/Header';
import Footer from '@/components/Footer';
import Manufacturing from '@/components/Manufacturing';
import Clients from '@/components/Clients';
import Features from '@/components/Features';

// Dynamically import Hero component with SSR disabled and improved loading
const Hero = dynamic(() => import("../components/Hero"), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-50 via-white to-gray-100">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 mx-auto border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="space-y-2">
          <p className="text-gray-700 text-xl font-semibold">Loading 3D Experience</p>
          <p className="text-gray-500 text-sm">Preparing Vignam Labs showcase...</p>
        </div>
      </div>
    </div>
  ),
});

// Dynamically import CTA component for better performance
const CTA = dynamic(() => import('@/components/Cta'), {
  ssr: false,
  loading: () => (
    <div className="py-12 flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 mx-auto border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        <p className="text-gray-600">Loading Contact Form...</p>
      </div>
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
