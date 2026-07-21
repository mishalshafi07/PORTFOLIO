import React from 'react';
import { Users, CheckCircle2, Flag } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { LEADERSHIP } from '../../data/portfolioData';

export const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-24 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Users className="w-3.5 h-3.5" />
            <span>CO-CURRICULAR & INITIATIVE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Leadership & <span className="text-gradient-primary">Team Management</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Demonstrated capability in sports captaincy, national symposium management, and technical event leadership.
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP.map((lead) => (
            <GlowingCard key={lead.id} className="p-6 border border-slate-800/80 flex flex-col justify-between">
              <div>
                {/* Header Icon */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Flag className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 font-semibold bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                    {lead.period}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">
                  {lead.role}
                </h3>
                <p className="text-xs text-slate-400 font-mono mb-4">
                  {lead.organization}
                </p>

                <ul className="space-y-2">
                  {lead.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
};
