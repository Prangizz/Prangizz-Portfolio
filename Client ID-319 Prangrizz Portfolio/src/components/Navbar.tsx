import React from 'react';

const Navbar = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          Prangizz
        </div>
        
        <div className="flex space-x-8">
          {['about', 'about-me', 'skills', 'projects', 'showcase', 'reviews', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-slate-300 hover:text-cyan-400 transition-colors duration-300 capitalize font-medium"
            >
              {item === 'about-me' ? 'About Me' : item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;