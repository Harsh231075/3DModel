'use client'

import React, { useEffect, useRef } from 'react'
import {
  Truck,
  Target,
  Shield,
  Headphones,
  Clock,
  Award,
  Zap,
  CheckCircle
} from 'lucide-react'

// Feature data with icons and content
const features = [
  {
    id: 1,
    icon: Truck,
    title: "Fast Shipping",
    description: "Parts shipped as fast as tomorrow with our express delivery network."
  },
  {
    id: 2,
    icon: Target,
    title: "High Precision",
    description: "Tolerances down to ±0.001\" with state-of-the-art CNC machining."
  },
  {
    id: 3,
    icon: Shield,
    title: "Quality Control",
    description: "ISO 9001 certified processes ensure every part meets strict quality."
  },
  {
    id: 4,
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock customer support to assist with your manufacturing needs."
  },
  {
    id: 5,
    icon: Clock,
    title: "Quick Turnaround",
    description: "From prototype to production in record time with our streamlined."
  },
  {
    id: 6,
    icon: Award,
    title: "Certified Quality",
    description: "All parts undergo rigorous testing and certification before shipment."
  },
  {
    id: 7,
    icon: Zap,
    title: "Instant Quotes",
    description: "Get accurate pricing instantly with our AI-powered quoting system."
  },
  {
    id: 8,
    icon: CheckCircle,
    title: "100% Satisfaction",
    description: "Money-back guarantee if you're not completely satisfied with your parts."
  }
]

// Individual Feature Card Component
function FeatureCard({ icon: Icon, title, description }: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  title: string
  description: string
}) {
  return (
    <div className="flex-shrink-0 w-64 md:w-80 bg-white rounded-lg md:rounded-xl shadow-md md:shadow-lg p-4 md:p-6 hover:scale-105 hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* Icon */}
      <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-3 md:mb-4">
        <Icon width={20} height={20} className="md:w-8 md:h-8 text-white" />
      </div>

      {/* Title */}
      <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 md:mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm md:text-base text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  )
}

// Main Features Component
function Features() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollPosition = 0
    const scrollSpeed = 1
    // const cardWidth = window.innerWidth >= 768 ? 320 + 24 : 256 + 16 // card width + gap

    const autoScroll = () => {
      if (!scrollContainer) return

      scrollPosition += scrollSpeed

      // Reset position when we've scrolled through all cards
      if (scrollPosition >= scrollContainer.scrollWidth - scrollContainer.clientWidth) {
        scrollPosition = 0
      }

      scrollContainer.scrollTo({
        left: scrollPosition,
        behavior: 'auto'
      })
    }

    // Start auto-scrolling
    const intervalId = setInterval(autoScroll, 30)

    return () => {
      clearInterval(intervalId)
    }
  }, [])
  return (
    <section className="py-8 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 md:mb-4">
            Our Services
          </h2>
          <p className="text-sm md:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive manufacturing solutions designed to meet your precision requirements
          </p>
        </div>

        {/* Horizontal Scrollable Container */}
        <div className="relative">
          {/* Scrollable Cards Container */}
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-hidden pb-4 scrollbar-hide"
          >
            {features.map((feature) => (
              <div key={feature.id} className="snap-start">
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </div>
            ))}
          </div>

          {/* Mobile Scroll Hint */}
          <div className="block md:hidden text-center mt-4">
            <p className="text-xs text-gray-500">
              Swipe to see more services →
            </p>
          </div>

          {/* Desktop Scroll Indicators */}
          <div className="hidden md:flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(features.length / 3) }).map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 bg-gray-300 rounded-full hover:bg-blue-500 transition-colors duration-200 cursor-pointer"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}

export default Features