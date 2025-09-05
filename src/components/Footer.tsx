import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#18355f] text-white font-sans">
      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Top Section */}
        {/* Left Main Column: Key Information & Links */}
        <div className="flex justify-between gap-8">
          {/* Column 1: Key Information */}
          <div className="w-full md:w-1/2">
            <h2 className="text-4xl font-light text-white mb-4">
              Key <br /> Information
            </h2>
            {/* Add any key info text here if needed */}
          </div>

          {/* Column 2: Links */}
          <div className="w-full md:w-1/2 text-left md:text-right">
            <ul className="list-none space-y-2 text-white">
              <li className="flex items-center justify-start md:justify-end">
                <span className="text-green-500 mr-2">•</span>
                <a href="#home" className="text-white hover:text-green-500">
                  Home
                </a>
              </li>
              <li className="flex items-center justify-start md:justify-end">
                <span className="text-green-500 mr-2">•</span>
                <a href="#about" className="text-white hover:text-green-500">
                  About
                </a>
              </li>
              <li className="flex items-center justify-start md:justify-end">
                <span className="text-green-500 mr-2">•</span>
                <a href="#how-we-work" className="text-white hover:text-green-500">
                  How We Work
                </a>
              </li>
              <li className="flex items-center justify-start md:justify-end">
                <span className="text-green-500 mr-2">•</span>
                <a href="#projects" className="text-white hover:text-green-500">
                  Projects
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* Separator Line */}
        <hr className="border-t border-green-500 my-8" />

        {/* Right Main Column: Contact Information & Google Map */}
        <div className="flex gap-8">
          {/* Column 3: Contact Information */}
          <div className="w-full md:w-1/2">
            <h3 className="text-2xl font-bold text-white mb-4">Contact Us</h3>
            <div className="space-y-2">
              <p className="text-gray-200">
                <strong>Address:</strong> <a href="https://www.google.com/maps/search/123+Stone+Street,+Rock+City,+ST+98765" target="_blank" rel="noopener noreferrer" className="hover:text-green-500">Al Ain Industrial Area,
                  UAE</a>
              </p>
              <p className="text-gray-200">
                <strong>Phone:</strong> <a href="tel:+15551234567" className="hover:text-green-500">+971 55 977 5150</a>
              </p>
              <p className="text-gray-200">
                <strong>WhatsApp:</strong> <a href="https://wa.me/+971 55 977 5150" target="_blank" rel="noopener noreferrer" className="hover:text-green-500">+971 55 977 5150</a>
              </p>
              <p className="text-gray-200">
                <strong>Email:</strong> <a href="mailto:info@stonewebsite.com" className="hover:text-green-500">primerockcontractingllc@gmail.com</a>
              </p>
            </div>
          </div>

          {/* Column 4: Google Map */}
          <div className="w-full md:w-1/2">
            <h3 className="text-2xl font-bold text-white mb-4">Our Location</h3>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116488.78983348206!2d55.73859057650207!3d24.16209767359175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e8ab73581049de3%3A0x856146611d9b26b2!2sIndustrial%20Area%20-%20Abu%20Dhabi%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1757069964521!5m2!1sen!2s"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-md shadow-sm"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Copyright and Legal Section */}
      <div className="bg-gray-500 text-white py-4">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row justify-between items-center relative">
          <p className="text-sm text-center lg:text-left mb-4 lg:mb-0">
            ©{new Date().getFullYear()} primerock. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
