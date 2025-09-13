import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Showcase = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  
  const videos = [
    {
      title: "RPG Combat System Demo",
      description: "Advanced combat mechanics with skill trees and spell casting",
      thumbnail: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg",
      videoUrl: "#"
    },
    {
      title: "Tycoon Automation",
      description: "Fully automated production lines and resource management",
      thumbnail: "https://images.pexels.com/photos/159644/art-supplies-brushes-rulers-scissors-159644.jpeg",
      videoUrl: "#"
    },
    {
      title: "Racing Physics Engine",
      description: "Realistic car physics and dynamic track generation",
      thumbnail: "https://images.pexels.com/photos/270557/pexels-photo-270557.jpeg",
      videoUrl: "#"
    },
    {
      title: "UI Animation Framework",
      description: "Smooth transitions and interactive interface elements",
      thumbnail: "https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg",
      videoUrl: "#"
    },
    {
      title: "Multiplayer Networking",
      description: "Low-latency multiplayer with custom replication system",
      thumbnail: "https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg",
      videoUrl: "#"
    }
  ];

  const nextVideo = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
  };

  useEffect(() => {
    const interval = setInterval(nextVideo, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="showcase" className="py-20 bg-slate-800/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-4xl font-bold text-center text-white mb-16 font-orbitron">
          Video <span className="text-cyan-400">Showcase</span>
        </h2>

        <div className="relative bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-2xl overflow-hidden border border-cyan-500/20 backdrop-blur-sm">
          {/* Main video display */}
          <div className="relative aspect-video bg-slate-900/50">
            <img 
              src={videos[currentVideo].thumbnail}
              alt={videos[currentVideo].title}
              className="w-full h-full object-cover"
            />
            
            {/* Play overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group cursor-pointer hover:bg-black/20 transition-all duration-300">
              <div className="w-20 h-20 bg-cyan-500/20 rounded-full flex items-center justify-center group-hover:bg-cyan-500/30 transition-all duration-300 backdrop-blur-sm border border-cyan-400/50">
                <div className="w-0 h-0 border-l-[16px] border-l-cyan-400 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
              </div>
            </div>

            {/* Navigation buttons */}
            <button
              onClick={prevVideo}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 text-cyan-400 p-2 rounded-full hover:bg-slate-800/70 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextVideo}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900/50 backdrop-blur-sm border border-cyan-500/30 text-cyan-400 p-2 rounded-full hover:bg-slate-800/70 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Video info */}
          <div className="p-6">
            <h3 className="text-2xl font-bold text-white mb-2 font-orbitron">
              {videos[currentVideo].title}
            </h3>
            <p className="text-slate-300 mb-4">
              {videos[currentVideo].description}
            </p>

            {/* Video thumbnails */}
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {videos.map((video, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentVideo(index)}
                  className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                    index === currentVideo 
                      ? 'border-cyan-400 opacity-100' 
                      : 'border-slate-600 opacity-60 hover:opacity-80'
                  }`}
                >
                  <img 
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Progress indicators */}
          <div className="flex justify-center space-x-2 pb-4">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentVideo(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentVideo 
                    ? 'bg-cyan-400 shadow-lg shadow-cyan-400/50' 
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;