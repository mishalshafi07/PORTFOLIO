import React from 'react';
import { Code, Cpu, Shield, Wrench, Award } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { SKILLS_DATA } from '../../data/portfolioData';

export const Skills: React.FC = () => {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Code': return Code;
      case 'Cpu': return Cpu;
      case 'Shield': return Shield;
      case 'Wrench': return Wrench;
      default: return Award;
    }
  };

  return (
    <section id="skills" className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Code className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-gradient-primary">Technology Stack</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Core technical stack spanning Full Stack Web Development, Artificial Intelligence, Cybersecurity Defense, and Developer Tools.
          </p>
        </div>

        {/* Skills Categories Grid - Clean Name Badges Only */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS_DATA.map((category) => {
            const IconComponent = getIconComponent(category.icon);
            return (
              <GlowingCard key={category.categoryName} className="p-6 border border-slate-800/80">
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-800">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-cyan-400 shadow-sm">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white font-sans">
                    {category.categoryName}
                  </h3>
                </div>

                {/* Skill Name Pills Grid */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900/90 text-slate-200 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition-all duration-200 shadow-sm"
                      data-cursor="SKILL"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </GlowingCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
