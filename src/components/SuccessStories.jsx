import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaPaw } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { isDark } from '../hooks/isDark';


const SuccessStories = () => {
   const { isDarkMode } = isDark();

  const stories = [
    {
      id: 1,
      quote: "Adopting Max through Pawfect Homes was the best decision we ever made. The process was so smooth and we got perfect support throughout.",
      author: "The Johnson Family",
      pet: "Golden Retriever",
      image: "https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80"
    },
    {
      id: 2,
      quote: "After losing our cat of 15 years, we weren't sure about adopting again. The team helped us find Luna, who has brought so much joy back into our home.",
      author: "Sarah & Michael",
      pet: "Domestic Shorthair",
      image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987"
    },
    {
      id: 3,
      quote: "As first-time pet owners, we appreciated how thorough the adoption process was. They matched us with the perfect senior dog who fits our lifestyle.",
      author: "David Chen",
      pet: "Beagle Mix",
      image: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6"
    }
  ];

  return (
    <section
      className={`py-16 transition-colors duration-300 ${
        isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-gradient-to-br from-primary/5 to-primary/10 text-gray-900'
      }`}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            Happy <span className="text-primary">Tails</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className={`text-lg max-w-2xl mx-auto ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Hear from families who found their perfect companions through our platform
          </p>
        </motion.div>

        {/* Swiper Stories */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 6000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="pb-12"
          >
            {stories.map((story) => (
              <SwiperSlide key={story.id}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className={`rounded-xl shadow-lg p-8 h-full flex flex-col transition-colors duration-300 ${
                    isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'
                  }`}
                >
                  <FaQuoteLeft className="text-primary text-3xl mb-4" />
                  <p className="mb-6 italic">{story.quote}</p>
                  <div className="mt-auto">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                        <img 
                          src={story.image} 
                          alt={story.author} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {story.author}
                        </h4>
                        <div className={`flex items-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <FaPaw className="mr-1 text-primary" />
                          {story.pet}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Share Button */}
        <div className="text-center mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-primary hover:bg-primary-dark transition-all"
          >
            Share Your Story
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
