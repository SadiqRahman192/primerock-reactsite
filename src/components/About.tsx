import React, { useState, useEffect, useRef } from 'react';
import hero from '../assets/hero1.png'

const Counter = ({ end, suffix, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 10);

      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 10);

      return () => clearInterval(timer);
    }
  }, [end, isVisible]);

  return (
    <div
      ref={ref}
      className={`text-left flex flex-col relative pb-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        }`}
    >
      <h2 className="text-3xl md:text-4xl font-extrabold text-green-600 mb-1  border-b-2 border-green-600s w-6">{count}{suffix}</h2>
      <p className="text-gray-600 md:text-base text-2xl">{label}</p>
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2"></div>
    </div>
  );
};

const About = () => {
  return (
    <section id="about" className="relative py-12 bg-white w-full font-sans overflow-hidden">
      {/* Gray triangular background */}
      <div className="absolute top-0 rounded-4xl mb-2.5 right-0 w-[400px] h-52 bg-gray-100 transform -skew-y-8 translate-y-10/12 origin-top-right z-0"></div>
      <div className="absolute top-10 rounded-4xl mt-2 right-0 w-[300px] h-52 bg-gray-100 transform -skew-y-12                                                     translate-x-1/3 origin-top-right z-0"></div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="flex gap-6 lg:gap-10">
          {/* Image Section */}
          <div className="w-0.5 lg:w-1/2">
            <img src={hero} alt="About Us Hero" className="w-full h- rounded-lg shadow-lg" />
          </div>

          {/* Content Section */}
          <div className="w-0.5 lg:w-1/2 flex flex-col text-start">
            <h2 className="text-2xl md:text-3xl font-bold text-shadow-blue-950 mb-4">
              How We Are
            </h2>
            <h2 className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
              Prime Rock General Contracting LLC has
              been serving the UAE construction industry
              for over 10 years, specializing in the supply,
              manufacturing, and installation of premium
              natural and artificial stone. Our experienced
              team delivers high-quality solutions for both
              residential and commercial projects.            </h2>
            <div className="grid grid-cols-2 gap-4 border-b-green-600">
              <Counter end={10} suffix="+" label="Years Experience" />
              <Counter end={50} suffix="+" label="Projects Completed" />
            </div>
          </div>
        </div>
      </div>
    </section>

  );
};

export default About;
