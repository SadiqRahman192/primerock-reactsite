import React, { useState, useEffect } from 'react';
import hero1 from '../assets/hero1.png';
import hero2 from '../assets/hero2.png';
import hero3 from '../assets/hero3.png';

const slides = [
  {
    id: 1,
    image: hero1,
    title: 'Creek Edge Excellence',
    description: 'Expert team delivering precision stonework for residential and commercial installations',
  },
  {
    id: 2,
    image: hero2,
    title: 'Building Tomorrow, Today',
    description: 'Innovative solutions for modern infrastructure and sustainable development.',
  },
  {
    id: 3,
    image: hero3,
    title: 'Quality Craftsmanship',
    description: 'Dedicated to delivering superior quality and exceeding client expectations.',
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 2500); // Change slide every 2.5 seconds
    return () => clearInterval(interval);
  }, [currentSlide]); // Re-run effect when currentSlide changes to reset interval

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${slide.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative z-10 flex flex-col items-start justify-center h-full text-white px-8 md:px-20 lg:px-32">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{slide.title}</h1>
            <p className="text-lg md:text-xl mb-8 max-w-2xl">{slide.description}</p>
            <div className="flex space-x-4">
              <a href="#contact" className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-3 px-6 rounded-md transition duration-300 flex items-center justify-center">
                Contact Us
              </a>
              <a href="https://wa.me/+971 55 977 5150" target="_blank" rel="noopener noreferrer" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-md transition duration-300 flex items-center justify-center">
                <i className="fab fa-whatsapp mr-2"></i> WhatsApp
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-75 text-white w-12 h-12 flex items-center justify-center rounded-full z-20 backdrop-blur-sm"
      >
        {'<'}
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 hover:bg-opacity-75 text-white w-12 h-12 flex items-center justify-center rounded-full z-20 backdrop-blur-sm"
      >
        {'>'}
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 w-3 rounded-full ${
              index === currentSlide ? 'bg-white' : 'bg-gray-500'
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
