import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';

function Clients() {
  const [clients, setClients] = useState([
    { id: 1, name: 'Client 1', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+1' },
    { id: 2, name: 'Client 2', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+2' },
    { id: 3, name: 'Client 3', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+3' },
    { id: 4, name: 'Client 4', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+4' },
    { id: 5, name: 'Client 5', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+5' },
    { id: 6, name: 'Client 6', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+6' },
    { id: 7, name: 'Client 7', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+7' },
    { id: 8, name: 'Client 8', logo: 'https://dummyimage.com/140x60/000/fff&text=Client+8' }
  ]);

  const [isAddingClient, setIsAddingClient] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', logo: '' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const addClient = () => {
    if (newClient.name && newClient.logo) {
      const newId = Math.max(...clients.map(c => c.id)) + 1;
      setClients([...clients, { ...newClient, id: newId }]);
      setNewClient({ name: '', logo: '' });
      setIsAddingClient(false);
    }
  };

  const removeClient = (id: number) => {
    setClients(clients.filter(client => client.id !== id));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.max(1, clients.length - 3));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + Math.max(1, clients.length - 3)) % Math.max(1, clients.length - 3));
  };

  // Duplicate clients for infinite scroll effect
  const duplicatedClients = [...clients, ...clients, ...clients];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Trusted by <span className="text-gray-800">Leading Companies</span>
          </h2>
          <p className="text-gray-600 text-lg">Join thousands of companies that trust our services</p>
        </div>

        {/* Manual Slider with Controls */}
        <div className="relative mb-16">
          <div className="overflow-hidden rounded-2xl bg-white shadow-lg p-8">
            <div
              className="flex transition-transform duration-500 ease-in-out gap-8"
              style={{ transform: `translateX(-${currentIndex * 25}%)` }}
            >
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="flex-shrink-0 w-1/4 group"
                >
                  <div className="bg-gray-50 rounded-xl p-6 hover:bg-white hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-blue-200 relative">
                    <button
                      onClick={() => removeClient(client.id)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                    >
                      <X size={12} />
                    </button>
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="w-full h-16 object-contain mx-auto opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <p className="text-center text-sm text-gray-600 mt-3 font-medium">{client.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          {clients.length > 4 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-blue-50 transition-colors duration-200 border border-gray-200"
              >
                <ChevronLeft className="text-blue-600" size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-blue-50 transition-colors duration-200 border border-gray-200"
              >
                <ChevronRight className="text-blue-600" size={20} />
              </button>
            </>
          )}
        </div>

        {/* Infinite Auto-Scroll Animation */}
        <div className="relative mb-12">
          <h3 className="text-xl font-semibold text-center mb-6 text-gray-700">Continuous Partnership</h3>
          <div className="overflow-hidden">
            <div className="flex animate-scroll">
              {duplicatedClients.map((client, index) => (
                <div
                  key={`${client.id}-${index}`}
                  className="flex-shrink-0 mx-8"
                >
                  <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="w-32 h-12 object-contain opacity-60 hover:opacity-90 transition-opacity duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add New Client Section */}
        <div className="text-center">
          {!isAddingClient ? (
            <button
              onClick={() => setIsAddingClient(true)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Plus size={20} />
              Add New Client
            </button>
          ) : (
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 max-w-md mx-auto">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Add New Client</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Client Name"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                />
                <input
                  type="url"
                  placeholder="Logo URL"
                  value={newClient.logo}
                  onChange={(e) => setNewClient({ ...newClient, logo: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                />
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={addClient}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                  >
                    Add Client
                  </button>
                  <button
                    onClick={() => {
                      setIsAddingClient(false);
                      setNewClient({ name: '', logo: '' });
                    }}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

export default Clients;