import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation } from 'swiper/modules';
import { FaPaw, FaArrowRight } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

const HeroBanner = () => {
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80',
      badge: 'Adoption Campaign',
      title: 'Find Your Perfect Pet Companion',
      highlight: 'Perfect',
      subtitle: 'Over 1000 loving pets waiting for their forever homes',
      cta: 'Browse Pets',
      secondaryCta: 'How Adoption Works',
      stats: [
        { value: '1,000+', label: 'Pets Saved' },
        { value: '95%', label: 'Happy Families' }
      ]
    },
    {
      image: 'https://images.unsplash.com/photo-1544568100-847a948585b9',
      badge: 'Special Needs',
      title: 'Adopt a Senior Pet',
      highlight: 'Senior',
      subtitle: 'They deserve love too - consider giving an older pet a home',
      cta: 'Meet Senior Pets',
      secondaryCta: 'Learn Benefits',
      stats: [
        { value: '200+', label: 'Senior Pets' },
        { value: 'Calmer', label: 'Temperament' }
      ]
    }
  ];

  return (
    <div className="relative h-[calc(100vh-65px)] w-full">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation]}
        effect="fade"
        speed={800}
        autoplay={{
          delay: 7000,
          disableOnInteraction: false,
        }}
        loop={true}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
           
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt=""
                  className="w-full h-full object-cover"

                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 to-gray-900/30"></div>
              </div>

            
              <div className="container mx-auto h-full flex items-center px-6 relative z-10">
                <div className="max-w-2xl text-white">
                
                  <div className="inline-flex items-center bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                    <FaPaw className="mr-2 text-primary" />
                    <span className="font-semibold">{slide.badge}</span>
                  </div>

                
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                    {slide.title.split(slide.highlight)[0]}
                    <span className="text-primary"> {slide.highlight} </span>
                    {slide.title.split(slide.highlight)[1]}
                  </h1>

                 
                  <p className="text-xl md:text-2xl mb-8 max-w-lg">
                    {slide.subtitle}
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-8 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-lg">
                      {slide.cta} <FaArrowRight className="ml-2" />
                    </button>
                    <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold py-4 px-8 rounded-full border border-white/20 transition-all duration-300 transform hover:scale-105">
                      {slide.secondaryCta}
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="mt-12 flex flex-wrap gap-6">
                    {slide.stats.map((stat, i) => (
                      <div key={i} className="flex items-center">
                        <div className="text-3xl font-bold text-primary">{stat.value}</div>
                        <div className="ml-3 text-white/80">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      <div className="swiper-button-prev !left-6 !text-white after:!text-2xl hover:!scale-125 !transition-transform"></div>
      <div className="swiper-button-next !right-6 !text-white after:!text-2xl hover:!scale-125 !transition-transform"></div>

      {/* Scrolling Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white mt-2 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;