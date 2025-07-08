import React from 'react';

const AdoptionCTA = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          {/* Text Content */}
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
              Give a Pet Their <span className="text-primary">Forever Home</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Every year, millions of pets end up in shelters. By adopting, you're not just getting a pet - 
              you're saving a life and making space for another animal in need.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <p className="text-gray-700">Save a life and reduce pet homelessness</p>
              </div>
              <div className="flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <p className="text-gray-700">Get a pet that's already vaccinated and spayed/neutered</p>
              </div>
              <div className="flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <p className="text-gray-700">Experience unconditional love and companionship</p>
              </div>
            </div>
            <button className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full text-lg transition">
              Adopt Today
            </button>
          </div>

          {/* Image Grid */}
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1552053831-71594a27632d" 
                alt="Happy dog with owner"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1561037404-61cd46aa615b" 
                alt="Cat being adopted"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1583512603805-3cc6b41f3edb" 
                alt="Family with adopted pet"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64">
              <img 
                src="https://images.unsplash.com/photo-1530281700549-e82e7bf110d6" 
                alt="Senior dog adoption"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdoptionCTA;