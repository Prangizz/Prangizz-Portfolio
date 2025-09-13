import React from 'react';
import { User } from 'lucide-react';

const About = () => {
  return (
    <section id="about-me" className="py-20 bg-slate-800/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Icon Circle */}
          <div className="w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-8 border border-cyan-400/30 backdrop-blur-sm relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/20 via-purple-400/20 to-cyan-400/20 animate-spin" style={{ animationDuration: '8s' }}></div>
            <User className="w-16 h-16 text-cyan-400 relative z-10" />
          </div>

          {/* About Text */}
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold text-white mb-8 font-orbitron">
              About <span className="text-cyan-400">Me</span>
            </h2>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm <span className="text-cyan-400 font-semibold">Prangizz</span>, a 17-year-old developer with two years of active programming experience. I started my journey with the goal of creating cool and unique games, and my dream has always been to lead a successful game that players truly enjoy. Over time, I've built strong skills in scripting, UI design, and working with frameworks like Knit and suphisDataStore. I'm constantly learning and improving, driven by creativity and the passion to turn ideas into real experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;