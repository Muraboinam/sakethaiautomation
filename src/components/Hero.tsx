import React from 'react';
import { ParticleTextEffect } from './ui/particle-text-effect';
import { BubbleText } from './ui/bubble-text';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="opacity-70">
          <ParticleTextEffect words={["AI", "AUTOMATION", "TRANSFORM", "BUSINESS", "FUTURE"]} />
        </div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-500/60 to-purple-600/60 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-indigo-500/60 to-cyan-500/60 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-between">
        {/* Top Content Area - Main headline, subtext, and buttons */}
        <div className="flex-1 flex flex-col justify-center text-center pt-32">
          <div className="mb-4">
            <BubbleText 
              text="Transform Your Business with"
              className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight drop-shadow-2xl mb-2"
            />
            <BubbleText 
              text="AI Automation"
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-lg leading-tight tracking-tight"
            />
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors shadow-lg opacity-0">
              {/* Invisible spacer to maintain layout */}
            </div>
            <div className="border-2 border-white/30 px-8 py-4 rounded-lg opacity-0">
              {/* Invisible spacer to maintain layout */}
            </div>
          </div>
        </div>

        {/* Bottom Content Area - Testimonials, stats, logos, etc. */}
        <div className="relative z-10 text-center pb-0 bg-black/20 backdrop-blur-sm rounded-2xl p-8 mx-4 mt-64">
          <blockquote className="text-2xl md:text-3xl font-light text-white/90 italic mb-4 max-w-4xl mx-auto leading-relaxed">
            "The future belongs to organizations that can harness the power of AI to work smarter, not harder."
          </blockquote>
          <p className="text-lg text-blue-300 font-medium mb-6">
            — Transform your business today
          </p>
          
          {/* Stats or Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-sm text-gray-400">Companies Transformed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">85%</div>
              <div className="text-sm text-gray-400">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-sm text-gray-400">AI Support</div>
            </div>
          </div>
          
          <p className="text-base text-gray-400">
            Join 500+ companies already transforming their operations
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;