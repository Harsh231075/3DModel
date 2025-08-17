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
    description: "Parts shipped as fast as tomorrow with our express delivery network worldwide."
  },
  {
    id: 2,
    icon: Target,
    title: "High Precision",
    description: "Tolerances down to ±0.001\" with state-of-the-art CNC machining technology."
  },
  {
    id: 3,
    icon: Shield,
    title: "Quality Control",
    description: "ISO 9001 certified processes ensure every part meets strict quality standards."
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
    description: "From prototype to production in record time with our streamlined workflow."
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
    <div className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg p-6 hover:scale-105 hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* Icon */}
      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
        <Icon width={32} height={32} className="text-white" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-gray-800 mb-3">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed">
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

    let scrollDirection = 1 // 1 for right, -1 for left
    let isScrolling = true

    const smoothScroll = () => {
      if (!isScrolling || !scrollContainer) return

      const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth

      // Auto scroll smoothly
      scrollContainer.scrollLeft += scrollDirection * 1 // 1px per frame for smooth scroll

      // Change direction when reaching ends
      if (scrollContainer.scrollLeft >= maxScroll) {
        scrollDirection = -1
      } else if (scrollContainer.scrollLeft <= 0) {
        scrollDirection = 1
      }
    }

    // Start auto-scrolling
    const intervalId = setInterval(smoothScroll, 16) // ~60fps for smooth animation

    // Pause on hover
    const handleMouseEnter = () => {
      isScrolling = false
    }

    const handleMouseLeave = () => {
      isScrolling = true
    }

    scrollContainer.addEventListener('mouseenter', handleMouseEnter)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      clearInterval(intervalId)
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter)
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [])
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive manufacturing solutions designed to meet your precision requirements
          </p>
        </div>

        {/* Horizontal Scrollable Container */}
        <div className="relative">
          {/* Scrollable Cards Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide"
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

          {/* Scroll Indicators (optional dots) */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(features.length / 3) }).map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 bg-gray-300 rounded-full hover:bg-blue-500 transition-colors duration-200 cursor-pointer"
              />
            ))}
          </div>
        </div>

        {/* Mobile/Tablet Instructions */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Scroll horizontally to view all services →
          </p>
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