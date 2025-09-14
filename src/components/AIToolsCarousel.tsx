import React from 'react';
import { ThreeDPhotoCarousel } from './ui/3d-carousel';

const AIToolsCarousel: React.FC = () => {
  return (
    <section className="py-12 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Powerful AI Tools & Integrations
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Explore our comprehensive suite of AI-powered tools designed to transform your business operations. 
            Drag to rotate and click to learn more about each solution.
          </p>
        </div>

        <div className="relative">
          <ThreeDPhotoCarousel />
        </div>

        <div className="text-center mt-12">
          <p className="text-white/60 mb-6">
            Seamlessly integrate with leading platforms and tools
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg">
            Explore All Integrations
          </button>
        </div>
      </div>
    </section>
  );
};

export default AIToolsCarousel;