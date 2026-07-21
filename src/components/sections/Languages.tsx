import React from 'react';
import { Globe, Languages as LanguagesIcon } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { LANGUAGES } from '../../data/portfolioData';

export const Languages: React.FC = () => {
  return (
    <section id="languages" className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Globe className="w-3.5 h-3.5" />
            <span>GLOBAL COMMUNICATION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Linguistic <span className="text-gradient-primary">Proficiency</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Multilingual capabilities enabling efficient communication across multinational teams in Qatar and worldwide.
          </p>
        </div>

        {/* Languages Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {LANGUAGES.map((lang) => (
            <GlowingCard key={lang.name} className="p-6 text-center border border-slate-800/80">
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-2xl bg-slate-900 text-cyan-400 border border-slate-800">
                  <LanguagesIcon className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                {lang.name}
              </h3>
              <p className="text-xs text-cyan-400 font-mono font-semibold">
                {lang.proficiency}
              </p>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
};
