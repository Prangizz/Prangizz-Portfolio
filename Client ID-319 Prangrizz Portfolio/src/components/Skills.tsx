import React from 'react';
import { Code, Database, Zap, Settings, Palette, FileText, HardDrive, Radio, TrendingUp } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'Lua', icon: Code },
    { name: 'Roblox Studio', icon: Settings },
    { name: 'Knit Framework', icon: Zap },
    { name: 'suphisDataStore', icon: Database },
    { name: 'UI Design', icon: Palette },
    { name: 'ModuleScripts', icon: FileText },
    { name: 'Datastores', icon: HardDrive },
    { name: 'RemoteEvents / RemoteFunctions', icon: Radio },
    { name: 'Game Optimization', icon: TrendingUp }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-800/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16 font-orbitron">
          Technical <span className="text-cyan-400">Arsenal</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <div
                key={skill.name}
                className="group relative bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-xl p-6 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-sm"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-white font-medium text-sm leading-tight">
                    {skill.name}
                  </h3>
                </div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;