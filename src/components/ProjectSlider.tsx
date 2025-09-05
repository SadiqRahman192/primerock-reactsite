import React, { useState, useEffect } from 'react';

import projectImage1 from '../assets/projectImage.jpg';
import projectImage2 from '../assets/projectImage2.jpg';
import projectImage3 from '../assets/projectImage3.jpg';
import projectImage4 from '../assets/projectImage4.jpg';
import projectImage5 from '../assets/projectImage5.jpg';
import projectImage6 from '../assets/projectImage6.jpg';

const projects = [
  { id: 1, image: projectImage1, title: 'Luxury Marble Villa' },
  { id: 2, image: projectImage2, title: 'Granite Commercial Lobby' },
  { id: 3, image: projectImage3, title: 'Sandstone Facade Project' },
  { id: 4, image: projectImage4, title: 'Limestone Flooring Installation' },
  { id: 5, image: projectImage5, title: 'Custom Artificial Stone Design' },
  { id: 6, image: projectImage6, title: 'Complete Stone Cladding Project' },
];

const ProjectSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsPerPage = 5;
  const totalProjects = projects.length;

  // Duplicate projects to create an infinite loop effect
  const duplicatedProjects = [...projects, ...projects.slice(0, cardsPerPage)];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        // If we are at the end of the original projects (before duplicates),
        // smoothly transition to the start of the duplicated set, then reset instantly
        if (prevIndex >= totalProjects) {
          return 1; // Move to the first duplicated project
        }
        return prevIndex + 1;
      });
    }, 2000); // Slide every 2 seconds

    return () => clearInterval(interval);
  }, [totalProjects]);

  const handleTransitionEnd = () => {
    if (currentIndex >= totalProjects) {
      setCurrentIndex(0); // Reset instantly to the beginning of the original set
    }
  };

  return (
    <section id="projects" className="py-16 bg-gray-50 w-full">
      <div className="w-full overflow-hidden">
        <p className="relative left-89 text-xl font-bold text-green-600 text-left mb-5 border-r-2 border-r-red-900">- SECTORS</p>
        <h2 className="relative left-89 text-3xl md:text-4xl font-bold text-gray-800 text-left mb-12">Excellence in every <br /> stone project</h2>
        <div className="relative">
          <div
            className="flex transition-transform ease-in-out duration-500"
            style={{ transform: `translateX(-${(currentIndex * (100 / cardsPerPage))}%)` }}
            onTransitionEnd={handleTransitionEnd}
          >
            {duplicatedProjects.map((project, index) => (
              <div key={index} className="flex-none w-1/5 p-4">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-96 object-cover" />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSlider;
