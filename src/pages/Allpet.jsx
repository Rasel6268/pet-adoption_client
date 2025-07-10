import { useQuery } from '@tanstack/react-query';
import UseAxios from '../hooks/UseAxios';
import React from 'react';
import { FaHeart, FaRegHeart, FaPaw, FaMapMarkerAlt, FaUserAlt } from 'react-icons/fa';
import { ClipLoader } from 'react-spinners';
import { Link } from 'react-router';

const PetCard = () => {
  const axiosInstance = UseAxios();
  

  const { data: pets = [], isLoading } = useQuery({
    queryKey: ['allpets'],
    queryFn: async () => {
      const res = await axiosInstance.get('/all-pet');
      return res.data;
    }
  });

 

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <ClipLoader color="#3B82F6" size={50} />
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Meet Our Furry Friends</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {pets.map((pet) => (
            <div 
              key={pet._id} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              {/* Pet Image with Favorite Button */}
              <div className="relative">
                <img
                  className="w-full h-64 object-cover"
                  src={pet.image || 'https://via.placeholder.com/300'}
                  alt={pet.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300';
                  }}
                />
                
                {pet.adopted && (
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Adopted
                  </div>
                )}
              </div>

              {/* Pet Basic Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-bold text-gray-900">{pet.name}</h2>
                  <span className="flex items-center text-sm text-gray-600">
                    <FaPaw className="mr-1" />
                    {pet.age} yrs
                  </span>
                </div>

                <div className="flex items-center text-gray-600 mb-4">
                  <FaMapMarkerAlt className="mr-1 text-sm" />
                  <span className="text-sm">{pet.location}</span>
                </div>

                <p className="text-gray-700 mb-4 line-clamp-2">{pet.shortDescription}</p>

                <Link to={`/pet_details/${pet._id}`} className='py-2 px-4 bg-blue-600 text-white rounded-md'>See Details</Link>

                
              </div>
            </div>
          ))}
        </div>

        {pets.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-5xl mb-4">🐾</div>
            <h3 className="text-lg font-medium text-gray-900">No pets available</h3>
            <p className="text-gray-500 mt-1">Check back later for new furry friends!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetCard;