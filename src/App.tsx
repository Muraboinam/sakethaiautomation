import React from 'react';
import { SplashCursor } from './components/ui/splash-cursor';
import { LampDemo } from './components/ui/lamp';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Benefits from './components/Benefits';
import AIToolsCarousel from './components/AIToolsCarousel';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <SplashCursor />
      <Header />
      <Hero />
      <Services />
      <Benefits />
      <AIToolsCarousel />
      <Testimonials />
      <LampDemo />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;