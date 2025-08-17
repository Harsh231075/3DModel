'use client'

import React, { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Typing Animation Component
function TypingText() {
  const [displayText, setDisplayText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)

  const fullText = "Precision CNC Parts Shipped as Fast as Tomorrow"

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 80)
      return () => clearTimeout(timer)
    } else {
      setIsComplete(true)
    }
  }, [currentIndex, fullText])

  return (
    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
      <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
        {displayText}
      </span>
      {!isComplete && <span className="animate-pulse text-gray-600">|</span>}
    </h1>
  )
}

// 3D Model Component
function Model() {
  const modelRef = useRef<THREE.Group>(null!)
  const { scene } = useGLTF('/model/landing_page_motor.glb')

  useFrame((_, delta) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += delta * 0.3
    }
  })

  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach((material) => {
              if (material instanceof THREE.MeshStandardMaterial) {
                material.metalness = 0.8
                material.roughness = 0.2
              }
            })
          } else if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.metalness = 0.8
            child.material.roughness = 0.2
          }
        }
      })
    }
  }, [scene])

  return (
    <group ref={modelRef}>
      <primitive object={scene} scale={1.5} /> {/* Larger scale */}
    </group>
  )
}

// Main Hero Section
function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-r from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">

        {/* Left Content - hidden on mobile */}
        <div className="hidden md:flex flex-col space-y-6 text-left">
          <TypingText />

          <p className="text-gray-600 text-lg md:text-xl">
            High precision CNC parts with fastest delivery in the industry. <br />
            Trusted by <strong>500+ manufacturers</strong> worldwide.
          </p>

          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow hover:bg-blue-700">
              Get a Quote
            </button>
            <button className="px-6 py-3 rounded-lg border border-gray-400 text-gray-700 font-semibold shadow hover:bg-gray-100">
              Learn More
            </button>
          </div>

          <div className="flex gap-6 text-gray-700 mt-6">
            <div>
              <p className="text-2xl font-bold">500+</p>
              <p className="text-sm">Clients</p>
            </div>
            <div>
              <p className="text-2xl font-bold">10k+</p>
              <p className="text-sm">Parts Delivered</p>
            </div>
            <div>
              <p className="text-2xl font-bold">ISO</p>
              <p className="text-sm">Certified</p>
            </div>
          </div>
        </div>

        {/* Right Side - Model always visible */}
        <div className="h-80 md:h-[600px] w-full">
          <Canvas camera={{ position: [0, 0, 7], fov: 60 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <Suspense fallback={null}>
              <Model />
            </Suspense>
          </Canvas>
        </div>

      </div>
    </section>
  )
}

export default Hero
