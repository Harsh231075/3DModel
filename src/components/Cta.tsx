'use client'

import React, { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { Crown, Sparkles } from 'lucide-react'

// Advanced Chess King Loader Component  
function ChessKingLoader() {
  const [loadingStage, setLoadingStage] = useState(0)
  const [dots, setDots] = useState('')

  useEffect(() => {
    const stages = ['Loading King Model', 'Applying Royal Materials', 'Preparing Scene', 'Ready to Interact']
    const stageInterval = setInterval(() => {
      setLoadingStage(prev => (prev + 1) % stages.length)
    }, 800)

    const dotsInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.')
    }, 300)

    return () => {
      clearInterval(stageInterval)
      clearInterval(dotsInterval)
    }
  }, [])

  const stages = ['Loading King Model', 'Applying Royal Materials', 'Preparing Scene', 'Ready to Interact']

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl">
      <div className="text-center space-y-4 p-4">
        {/* Animated Crown Icon */}
        <div className="relative mx-auto w-12 h-12 mb-3">
          <Crown className="w-12 h-12 text-purple-600 animate-bounce" strokeWidth={1.5} />
          <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500 animate-ping" />
        </div>

        {/* Loading Text */}
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-700">{stages[loadingStage]}{dots}</p>
          <p className="text-xs text-gray-500">Crafting Excellence</p>
        </div>

        {/* Rotating Loading Ring */}
        <div className="w-8 h-8 mx-auto">
          <div className="w-8 h-8 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  )
}

// Optimized Chess King Model with Preloading
function OptimizedChessKing() {
  const modelRef = useRef<THREE.Group>(null!)
  const [isModelReady, setIsModelReady] = useState(false)

  // Preload with optimizations
  const { scene } = useGLTF('/model/chess_king_-_steampunk.glb', true)

  // Smooth rotation animation
  useFrame((state, delta) => {
    if (modelRef.current && isModelReady) {
      modelRef.current.rotation.y += delta * 0.3
      modelRef.current.position.set(0, 0, 0)
    }
  })

  // Optimize materials and mark as ready
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          // Performance optimizations
          child.frustumCulled = true
          child.castShadow = false
          child.receiveShadow = false

          if (Array.isArray(child.material)) {
            child.material.forEach((material) => {
              if (material instanceof THREE.MeshStandardMaterial) {
                material.metalness = 0.7
                material.roughness = 0.3
                material.needsUpdate = true
              }
            })
          } else if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.metalness = 0.7
            child.material.roughness = 0.3
            child.material.needsUpdate = true
          }
        }
      })

      // Delay to simulate loading and ensure smooth transition
      setTimeout(() => setIsModelReady(true), 600)
    }
  }, [scene])

  return (
    <group ref={modelRef} visible={isModelReady}>
      <primitive
        object={scene}
        scale={2}
        position={[0, -1, 0]}
        userData={{ optimized: true }}
      />
    </group>
  )
}

// Preload chess king model
useGLTF.preload('/model/chess_king_-_steampunk.glb')

// 3D Model Component
function ChessKingModel() {
  return <OptimizedChessKing />
}

// Loading fallback
function ModelFallback() {
  return <ChessKingLoader />
}

// Contact Form Component
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    console.log('Form submitted:', formData)
    alert('Thank you! We will get back to you soon.')

    setFormData({ name: '', email: '', message: '' })
    setIsSubmitting(false)
  }

  return (
    <div className="bg-gray-50 rounded-lg md:rounded-xl shadow-md md:shadow-lg p-4 md:p-6 lg:p-8 border border-gray-200">
      <div className="mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 md:mb-3">
          Get Your CNC Parts Quote
        </h2>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          Free quote in 24 hours
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg md:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white text-sm md:text-base"
            placeholder="Your name"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg md:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white text-sm md:text-base"
            placeholder="your@email.com"
          />
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-xs md:text-sm font-medium text-gray-700 mb-1 md:mb-2">
            Project Details
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg md:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white resize-none text-sm md:text-base"
            placeholder="Describe your project..."
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 md:py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm md:text-base"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-4 w-4 md:h-5 md:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </span>
          ) : (
            'Get Quote'
          )}
        </button>
      </form>
    </div>
  )
}

// Main CTA Component
function CTA() {
  return (
    <section className="py-8 md:py-12 px-4 md:px-6 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Mobile Layout */}
        <div className="block md:hidden">
          {/* Mobile 3D Model */}
          <div className="h-48 w-full relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl blur-xl"></div>
            <Canvas
              camera={{ position: [0, 0, 4], fov: 60 }}
              performance={{ min: 0.5 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
              className="h-full w-full relative z-10"
            >
              <Suspense fallback={<ModelFallback />}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[3, 3, 3]} intensity={0.8} />
                <pointLight position={[0, 3, 0]} intensity={0.4} color="#8b5cf6" />
                <ChessKingModel />
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  enableRotate={true}
                  autoRotate={true}
                  autoRotateSpeed={2}
                />
              </Suspense>
            </Canvas>
          </div>

          {/* Mobile Form */}
          <div>
            <ContactForm />
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - 3D Model */}
          <div className="order-2 lg:order-1">
            <div className="h-64 lg:h-96 w-full relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl"></div>
              <Canvas
                camera={{ position: [0, 0, 6], fov: 50 }}
                performance={{ min: 0.5 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
                className="h-full w-full relative z-10"
              >
                <Suspense fallback={<ModelFallback />}>
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
                  <directionalLight position={[-5, 5, -5]} intensity={0.8} />
                  <pointLight position={[0, 5, 0]} intensity={0.6} color="#8b5cf6" />
                  <pointLight position={[0, -5, 0]} intensity={0.3} color="#3b82f6" />
                  <ChessKingModel />
                  <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    enableRotate={true}
                    autoRotate={false}
                    maxPolarAngle={Math.PI / 1.5}
                    minPolarAngle={Math.PI / 3}
                  />
                </Suspense>
              </Canvas>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA