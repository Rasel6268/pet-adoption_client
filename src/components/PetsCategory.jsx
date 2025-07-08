import React from 'react';
import { FaCat, FaDog, FaFish, FaPaw, FaDove, FaChevronRight } from 'react-icons/fa';

const categories = [
  {
    name: 'Cats',
    icon: <FaCat className="text-4xl" />,
    link: '/category/cats',
    count: 124,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600'
  },
  {
    name: 'Dogs',
    icon: <FaDog className="text-4xl" />,
    link: '/category/dogs',
    count: 187,
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600'
  },
  {
    name: 'Birds',
    icon: <FaDove className="text-4xl" />,
    link: '/category/birds',
    count: 56,
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600'
  },
  {
    name: 'Fish',
    icon: <FaFish className="text-4xl" />,
    link: '/category/fish',
    count: 42,
    bgColor: 'bg-teal-50',
    textColor: 'text-teal-600'
  },
  {
    name: 'Others',
    icon: <FaPaw className="text-4xl" />,
    link: '/category/others',
    count: 35,
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600'
  },
];

const PetsCategory = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Pets by Category
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover your perfect companion from our wide variety of pets available for adoption
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-6">
          {categories.map((category, idx) => (
            <a
              key={idx}
              href={category.link}
              className={`group relative flex flex-col items-center p-6 rounded-2xl ${category.bgColor} transition-all duration-300 hover:shadow-lg hover:-translate-y-2 overflow-hidden`}
            >
              {/* Icon with background */}
              <div className={`mb-5 p-4 rounded-full ${category.textColor} bg-white shadow-md group-hover:shadow-lg transition-all`}>
                {category.icon}
              </div>
              
              {/* Category name */}
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{category.name}</h3>
              
              {/* Pets count */}
              <p className="text-sm text-gray-600">{category.count} available</p>
              
              {/* Hover arrow */}
              <div className={`absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 ${category.textColor} transition-opacity duration-300`}>
                <FaChevronRight />
              </div>
              
              {/* Decorative element */}
              <div className={`absolute -bottom-8 -right-8 w-16 h-16 rounded-full ${category.textColor} opacity-10 group-hover:opacity-20 transition-all duration-500`}></div>
            </a>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-12">
          <a 
            href="/categories" 
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary-dark transition-colors duration-300"
          >
            View All Categories
            <FaChevronRight className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PetsCategory;