import React, { useState } from 'react';
import { ChevronRight, Settings, Wrench, Cog, Box } from 'lucide-react';

const Manufacturing = () => {
  const [activeProduct, setActiveProduct] = useState(0);

  const products = [
    {
      id: 1,
      name: "Custom Brackets",
      icon: <Settings className="w-5 h-5" />,
      images: [
        "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=300&h=200&fit=crop&crop=center"
      ]
    },
    {
      id: 2,
      name: "Steel Adapters",
      icon: <Wrench className="w-5 h-5" />,
      images: [
        "https://images.unsplash.com/photo-1581092336130-c4b71b3e4d69?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=300&h=200&fit=crop&crop=center"
      ]
    },
    {
      id: 3,
      name: "Motor Mounts",
      icon: <Cog className="w-5 h-5" />,
      images: [
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1581092336130-c4b71b3e4d69?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=300&h=200&fit=crop&crop=center"
      ]
    },
    {
      id: 4,
      name: "Enclosures",
      icon: <Box className="w-5 h-5" />,
      images: [
        "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=300&h=200&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=300&h=200&fit=crop&crop=center"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">


      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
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
                  <img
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