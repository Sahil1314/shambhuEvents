import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500">&copy; {new Date().getFullYear()} Shambhu Events. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-500 hover:text-royal-gold transition-colors"><Facebook size={24} /></a>
            <a href="#" className="text-gray-500 hover:text-royal-gold transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-gray-500 hover:text-royal-gold transition-colors"><Twitter size={24} /></a>
          </div>
          <div className="text-gray-500 text-center md:text-right">
            <p>info@shambhuevents.com</p>
            <p>+91 123 456 7890</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
