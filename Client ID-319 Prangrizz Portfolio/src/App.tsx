import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ProjectCarousel from './components/ProjectCarousel';
import Showcase from './components/Showcase';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ProjectCarousel />
      <Showcase />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;