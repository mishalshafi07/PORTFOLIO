import React from 'react';
import { Code2, BrainCircuit, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { SERVICES } from '../../data/portfolioData';

export const Services: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'BrainCircuit': return BrainCircuit;
      default: return ShieldCheck;
    }
  };

  return (
    <section id="services" className="py-20 bg-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Services Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-cyan-400 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOLUTIONS & OFFERINGS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Specialized <span className="text-gradient-primary">Engineering Services</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
            Delivering end-to-end full stack web development, artificial intelligence model integration, and cybersecurity audits.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = getServiceIcon(service.icon);
            return (
              <GlowingCard key={service.id} className="p-8 border border-slate-800/80 flex flex-col justify-between">
                <div>
                  <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-cyan-400 w-fit mb-6 shadow-md">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400 mb-3">
                    Core Deliverables
                  </div>
                  <ul className="space-y-2">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowingCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
