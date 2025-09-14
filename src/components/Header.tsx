import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-2">
            <img 
              src="/Screenshot 2025-09-14 110034.png" 
              alt="Saketh AI Logo" 
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-white hover:text-blue-300 hover:underline hover:underline-offset-4 transition-colors">Services</a>
            <a href="#benefits" className="text-white hover:text-blue-300 hover:underline hover:underline-offset-4 transition-colors">Benefits</a>
            <a href="#testimonials" className="text-white hover:text-blue-300 hover:underline hover:underline-offset-4 transition-colors">Testimonials</a>
            <a href="https://web.classplusapp.com/login?orgCode=novyjt" className="bg-white/20 text-white px-8 py-3 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/20">
              Get Started
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/80 backdrop-blur-sm border-t border-white/20 py-4 rounded-b-lg">
            <nav className="flex flex-col space-y-4">
              <a href="#services" className="text-white hover:text-blue-300 transition-colors px-4">Services</a>
              <a href="#benefits" className="text-white hover:text-blue-300 transition-colors px-4">Benefits</a>
              <a href="#testimonials" className="text-white hover:text-blue-300 transition-colors px-4">Testimonials</a>
              <a href="https://web.classplusapp.com/login?orgCode=novyjt" className="bg-white/20 text-white px-8 py-3 rounded-lg hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/20 mx-4 text-center">
                Get Started
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;