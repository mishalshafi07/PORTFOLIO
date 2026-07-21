import React, { useState, useEffect } from 'react';
import { MapPin, ShieldCheck, Code2 } from 'lucide-react';
import { ParticleCanvas } from '../ui/ParticleCanvas';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface HeroProps {
  onOpenResume?: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = PERSONAL_INFO.roles;

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 40 : 80;
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles]);

  return (
    <section id="home" className="snap-page-section min-h-screen flex items-center justify-center py-16 overflow-hidden bg-dark-900">
      {/* Background Particle Mesh Canvas */}
      <ParticleCanvas />

      {/* Ambient background light gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          {/* Top Location & Visa Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-slate-900/80 border border-slate-800 text-cyan-300 shadow-md backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              {PERSONAL_INFO.location}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-slate-900/80 border border-slate-800 text-purple-300 shadow-md backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              {PERSONAL_INFO.visaStatus}
            </span>
          </div>

          {/* Main Greeting & Name */}
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <p className="text-xs sm:text-sm font-semibold font-mono uppercase tracking-widest text-cyan-400">
              Hello, I'm
            </p>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
                {PERSONAL_INFO.name}
              </span>
            </h1>
          </div>

          {/* Animated Cycling Role Typing Effect */}
          <div className="h-12 flex items-center justify-center animate-in fade-in duration-700">
            <div className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl backdrop-blur-xl">
              <Code2 className="w-5 h-5 text-cyan-400 shrink-0" />
              <span className="text-lg sm:text-2xl font-bold font-mono text-gradient-primary">
                {displayText}
              </span>
              <span className="w-0.5 h-6 bg-cyan-400 animate-pulse inline-block ml-0.5"></span>
            </div>
          </div>

          {/* Tagline Subtitle */}
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-normal">
            Bridging <span className="text-cyan-400 font-semibold">Full Stack Web Engineering</span>,{' '}
            <span className="text-blue-400 font-semibold">Cybersecurity Vulnerability Assessments</span>, and{' '}
            <span className="text-purple-400 font-semibold">Artificial Intelligence Solutions</span> into secure, high-performance software.
          </p>

          {/* Quick Stats Banner under Hero */}
          <div className="pt-6 w-full grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md text-center">
              <div className="text-2xl font-extrabold text-white font-mono">{PERSONAL_INFO.stats.projectsCompleted}</div>
              <div className="text-xs text-slate-400 font-medium">Projects Built</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md text-center">
              <div className="text-2xl font-extrabold text-cyan-400 font-mono">{PERSONAL_INFO.stats.programmingLanguages}</div>
              <div className="text-xs text-slate-400 font-medium">Programming Stack</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md text-center">
              <div className="text-2xl font-extrabold text-purple-400 font-mono">{PERSONAL_INFO.stats.awardsShortlists}</div>
              <div className="text-xs text-slate-400 font-medium">Awards & Shortlists</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md text-center">
              <div className="text-2xl font-extrabold text-blue-400 font-mono">{PERSONAL_INFO.stats.internshipMonths}</div>
              <div className="text-xs text-slate-400 font-medium">Internship Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
