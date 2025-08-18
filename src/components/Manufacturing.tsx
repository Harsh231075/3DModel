import React, { useState } from 'react';
import { ChevronRight, Settings, Wrench, Cog, Box } from 'lucide-react';
import Image from 'next/image';


const Manufacturing = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      id: 1,
      name: "Custom Brackets",
      icon: <Settings className="w-5 h-5" />,
      images: [
        "/manufracture/b1.avif",
        "/manufracture/b2.webp",
        "/manufracture/b3.webp"
      ]
    },
    {
      id: 2,
      name: "Steel Adapters",
      icon: <Wrench className="w-5 h-5" />,
      images: [
        "/manufracture/s1.jpg",
        "/manufracture/s2.webp",
        "/manufracture/s3.jpg"
      ]
    },
    {
      id: 3,
      name: "Motor Mounts",
      icon: <Cog className="w-5 h-5" />,
      images: [
        "/manufracture/m1.jpg",
        "/manufracture/m2.jpg",
        "/manufracture/m3.jpg"
      ]
    },
    {
      id: 4,
      name: "Enclosures",
      icon: <Box className="w-5 h-5" />,
      images: [
        "/manufracture/e1.jpg",
        "/manufracture/e2.jpg",
        "/manufracture/e3.jpg"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">

        {/* Mobile Layout */}
        <div className="block md:hidden">
          {/* Mobile Header */}
          <div className="mb-6">
            <span className="inline-block bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium mb-4">
              ✓ About
            </span>
            <h1 className="text-2xl font-bold leading-tight mb-4 text-gray-900">
              Revolutionizing Manufacturing with Speed and
              <span className="italic text-blue-600"> Precision</span>
            </h1>
          </div>

          {/* Mobile Product Cards */}
          <div className="space-y-4">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`bg-white rounded-xl border-2 transition-all duration-300 ${activeProduct === index
                  ? 'border-blue-200 shadow-lg'
                  : 'border-gray-100 shadow-sm'
                  }`}
                onClick={() => setActiveProduct(index)}
              >
                {/* Product Header */}
                <div className="flex items-center space-x-3 p-4 border-b border-gray-100">
                  <div className="text-xs text-gray-500 font-mono">
                    0{index + 1}
                  </div>
                  <div className={`transition-colors duration-300 ${activeProduct === index ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                    {product.icon}
                  </div>
                  <span className={`font-medium text-sm transition-colors duration-300 ${activeProduct === index ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                    {product.name}
                  </span>
                  <ChevronRight className={`w-4 h-4 ml-auto transition-all duration-300 ${activeProduct === index
                    ? 'text-blue-600 transform rotate-90'
                    : 'text-gray-400'
                    }`} />
                </div>

                {/* Product Images - Show only when active */}
                {activeProduct === index && (
                  <div className="p-4">
                    <div className="grid grid-cols-1 gap-3">
                      {product.images.map((image, imgIndex) => (
                        <div
                          key={imgIndex}
                          className="relative overflow-hidden rounded-lg shadow-md"
                        >
                          <Image
                            width={300}
                            height={200}
                            src={image}
                            alt={`${product.name} ${imgIndex + 1}`}
                            className="w-full h-32 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-gray-900">
            <div className="mb-8">
              <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                ✓ About
              </span>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 text-gray-900">
                Revolutionizing Manufacturing with Speed and
                <span className="italic text-blue-600">Precision</span>
              </h1>
            </div>

            {/* Product List */}
            <div className="space-y-4 mb-12">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className={`flex items-center space-x-4 p-4 rounded-xl cursor-pointer transition-all duration-300 ${activeProduct === index
                    ? 'bg-blue-50 border border-blue-200 shadow-sm'
                    : 'hover:bg-gray-50'
                    }`}
                  onMouseEnter={() => setActiveProduct(index)}
                  onClick={() => setActiveProduct(index)}
                >
                  <div className="text-sm text-gray-500 font-mono">
                    0{index + 1}
                  </div>
                  <div className={`transition-colors duration-300 ${activeProduct === index ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                    {product.icon}
                  </div>
                  <span className={`font-medium transition-colors duration-300 ${activeProduct === index ? 'text-gray-900' : 'text-gray-600'
                    }`}>
                    {product.name}
                  </span>
                  <ChevronRight className={`w-4 h-4 ml-auto transition-all duration-300 ${activeProduct === index
                    ? 'text-blue-600 transform translate-x-1'
                    : 'text-gray-400 opacity-60'
                    }`} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Images */}
          <div className="relative">
            {/* Product Images */}
            <div className="grid grid-cols-2 gap-6 mt-32">
              {products[activeProduct].images.map((image, index) => (
                <div
                  key={index}
                  className={`relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-700 transform ${index === 0 ? 'col-span-2 h-48' : 'h-32'
                    } ${activeProduct !== products.findIndex(p => p.images.includes(image))
                      ? 'opacity-100 scale-100'
                      : 'opacity-100 scale-105'
                    }`}
                  style={{
                    animationDelay: `${index * 150}ms`,
                  }}
                >
                  <Image
                    width={300}
                    height={200}
                    src={image}
                    alt={`${products[activeProduct].name} ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manufacturing;