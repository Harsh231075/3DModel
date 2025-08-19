'use client'

import React, { useRef, useEffect, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Html, useProgress, Environment } from '@react-three/drei'
import * as THREE from 'three'

// Simple Loader Component (outside Canvas)
function SimpleLoader() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <div className="flex flex-col items-center justify-center space-y-3">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-700 font-semibold">Loading 3D Model...</p>
      </div>
    </div>
  )
}

// Progress Loader Component (inside Canvas)
function ProgressLoader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center space-y-3">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-700 font-semibold">{progress.toFixed(0)}%</p>
      </div>
    </Html>
  )
}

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
  const { scene } = useGLTF('/model/landing_page_motor-compressed.glb')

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
      <primitive object={scene} scale={1.5} />
    </group>
  )
}

// Main Hero Section
function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-gray-50 via-white to-gray-100">

      {/* Mobile Layout */}
      <div className="block md:hidden min-h-screen">
        <div className="min-h-screen flex flex-col">
          {/* Mobile 3D Model Section */}
          <div className="h-[45vh] w-full relative flex items-center justify-center">
            <Suspense fallback={<SimpleLoader />}>
              <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <ambientLight intensity={0.3} />
                <directionalLight position={[3, 3, 3]} intensity={0.8} />
                <Environment files="/textures/forest.exr" />
                <Suspense fallback={<ProgressLoader />}>
                  <Model />
                </Suspense>
              </Canvas>
            </Suspense>
          </div>

          {/* Mobile Content Section */}
          <div className="h-[55vh] px-4 py-6 flex flex-col justify-between">
            <div className="flex-1 flex flex-col justify-center items-center text-center space-y-5">
              <div className="space-y-3">
                <h1 className="text-2xl font-bold leading-tight px-2">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text text-transparent">
                    Precision CNC Parts Shipped Fast
                  </span>
                </h1>

                <p className="text-gray-600 text-sm max-w-xs leading-relaxed mx-auto">
                  High precision CNC parts with fastest delivery.
                  Trusted by <strong>500+ manufacturers</strong> worldwide.
                </p>
              </div>

              <div className="flex flex-col gap-3 w-full max-w-xs">
                <button className="w-full px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 text-sm">
                  Get a Quote
                </button>
                <button className="w-full px-5 py-3 rounded-lg border border-gray-400 text-gray-700 font-semibold shadow hover:bg-gray-100 text-sm">
                  Learn More
                </button>
              </div>
            </div>

            <div className="flex justify-around w-full max-w-sm mx-auto text-center py-4">
              <div>
                <p className="text-lg font-bold text-blue-600">500+</p>
                <p className="text-xs text-gray-600">Clients</p>
              </div>
              <div>
                <p className="text-lg font-bold text-blue-600">10k+</p>
                <p className="text-xs text-gray-600">Parts</p>
              </div>
              <div>
                <p className="text-lg font-bold text-blue-600">ISO</p>
                <p className="text-xs text-gray-600">Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center min-h-screen">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">

          {/* Left Content */}
          <div className="flex flex-col space-y-6 text-left">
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

          {/* Right Side - Model */}
          <div className="h-[600px] w-full">
            <Suspense fallback={<SimpleLoader />}>
              <Canvas camera={{ position: [0, 0, 7], fov: 60 }}>
                <ambientLight intensity={0.3} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <Environment files="/textures/forest.exr" />
                <Suspense fallback={<ProgressLoader />}>
                  <Model />
                </Suspense>
              </Canvas>
            </Suspense>
          </div>
        </div>
      </div>
    </section >
  )
}
export default Hero