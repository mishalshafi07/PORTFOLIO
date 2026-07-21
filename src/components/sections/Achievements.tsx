import React from 'react';
import { Award, Trophy, Medal } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { ACHIEVEMENTS } from '../../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Trophy className="w-3.5 h-3.5" />
            <span>HONORS & CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Key Achievements & <span className="text-gradient-primary">Awards</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Recognized by IBM, state innovation councils, intercollege tech symposiums, and competitive hackathons.
          </p>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <GlowingCard key={item.id} className="p-6 border border-slate-800/80 flex flex-col justify-between">
              <div>
                {/* Header Icon & Year */}
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-900 text-cyan-400 border border-slate-800">
                    {item.year}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                    {item.organization} • {item.category}
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Badge Footer */}
              <div className="pt-6 flex items-center gap-2 text-xs font-mono text-amber-300">
                <Medal className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                  {item.badge}
                </span>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
};
