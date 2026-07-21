import React from 'react';
import { User, Award, ShieldCheck, Brain, Code, Terminal, CheckCircle2, Sparkles } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { PERSONAL_INFO } from '../../data/portfolioData';
import profileImg from '../../assets/images/profile.jpg';

export const About: React.FC = () => {
  const statCards = [
    { label: 'Projects Built', value: PERSONAL_INFO.stats.projectsCompleted, icon: Code, color: 'text-blue-400' },
    { label: 'Programming Stack', value: PERSONAL_INFO.stats.programmingLanguages, icon: Terminal, color: 'text-cyan-400' },
    { label: 'Certificates & Credentials', value: PERSONAL_INFO.stats.certifications, icon: Award, color: 'text-amber-400' },
    { label: 'Awards & Shortlists', value: PERSONAL_INFO.stats.awardsShortlists, icon: Sparkles, color: 'text-purple-400' },
    { label: 'Internships Completed', value: '2 Roles', icon: ShieldCheck, color: 'text-emerald-400' },
  ];

  const corePillars = [
    {
      title: 'Full Stack Excellence',
      description: 'Building modern, high-performance web applications using React, TypeScript, Node.js, and modern CSS architecture.',
      icon: Code,
      glow: 'rgba(59, 130, 246, 0.2)',
    },
    {
      title: 'Cybersecurity Awareness',
      description: 'Integrating secure coding practices, vulnerability assessments, and OWASP standards right from line one.',
      icon: ShieldCheck,
      glow: 'rgba(6, 182, 212, 0.2)',
    },
    {
      title: 'AI & ML Integration',
      description: 'Deploying neural networks (CNN, LSTM), NLP models, and LLM automation for intelligent real-world apps.',
      icon: Brain,
      glow: 'rgba(139, 92, 246, 0.2)',
    },
    {
      title: 'Teamwork & Leadership',
      description: 'Proven sports captain and event committee leader with strong communication, problem solving, and adaptability.',
      icon: User,
      glow: 'rgba(16, 185, 129, 0.2)',
    },
  ];

  return (
    <section id="about" className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-cyan-400 border border-blue-500/20">
            <User className="w-3.5 h-3.5" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            PROFESSIONAL <span className="text-gradient-primary">SUMMARY</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            A detail-oriented software developer operating at the intersection of web development, AI, and cybersecurity.
          </p>
        </div>

        {/* Top Summary Card */}
        <div className="mb-12">
          <GlowingCard className="p-8 sm:p-10 border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-400 to-purple-600 p-[2px] shadow-lg shrink-0">
                    <img
                      src={profileImg}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {PERSONAL_INFO.name}
                    </h3>
                    <p className="text-xs text-cyan-400 font-mono">
                      {PERSONAL_INFO.title}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {PERSONAL_INFO.aboutSummary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Based in <strong>{PERSONAL_INFO.location}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Visa Status: <strong>{PERSONAL_INFO.visaStatus}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Immediate Start Availability</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span>Fluent Technical Communicator</span>
                  </div>
                </div>
              </div>

              {/* Recruiter Quick Snapshot Box */}
              <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Recruiter Highlights
                </h4>
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="font-bold text-cyan-400 mb-0.5">Primary Tech Stack</div>
                    <div>React, TypeScript, Python, Java, Node.js, Tailwind</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="font-bold text-purple-400 mb-0.5">Specialized Domains</div>
                    <div>AI/ML (CNN, LSTM, LLMs), Cyber Threat Auditing</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="font-bold text-emerald-400 mb-0.5">Key Credentials</div>
                    <div>IBM RDBMS Certified • YIP 6.0 Shortlisted</div>
                  </div>
                </div>
              </div>
            </div>
          </GlowingCard>
        </div>

        {/* Animated Statistics Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <GlowingCard key={idx} className="p-5 text-center border border-slate-800/80">
                <div className="flex justify-center mb-2">
                  <div className={`p-2.5 rounded-2xl bg-slate-900/80 border border-slate-800 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className={`text-xl sm:text-2xl font-extrabold font-mono mb-0.5 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">{stat.label}</div>
              </GlowingCard>
            );
          })}
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <GlowingCard key={idx} glowColor={pillar.glow} className="p-5 border border-slate-800">
                <div className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-cyan-400 w-fit mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {pillar.description}
                </p>
              </GlowingCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
