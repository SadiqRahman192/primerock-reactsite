import React from 'react';
import logo from '../assets/logo.png';


const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-10 bg-transparent py-4">
      <nav className="container mx-auto flex justify-between items-center px-4">
        <div className="flex items-center">
          <img src={logo} alt="Prime Rock Logo" className="h-10 w-12 mr-2"/>
          <span className="text-white text-2xl font-bold">Prime Rock</span>
        </div>
        <ul className="flex space-x-8">
          <li><a href="#home" className="text-white hover:text-gray-300">Home</a></li>
          <li><a href="#about" className="text-white hover:text-gray-300">About</a></li>
          <li><a href="#how-we-work" className="text-white hover:text-gray-300">How We Work</a></li>
          <li><a href="#projects" className="text-white hover:text-gray-300">Projects</a></li>
          <li><a href="#contact" className="text-white hover:text-gray-300">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
