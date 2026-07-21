import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const SectionIndicator: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  const sections = [
    { id: 'home', label: '01 Home' },
    { id: 'about', label: '02 About' },
    { id: 'skills', label: '03 Skills' },
    { id: 'projects', label: '04 Projects' },
    { id: 'experience', label: '05 Experience' },
    { id: 'achievements', label: '06 Achievements' },
    { id: 'contact', label: '07 Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3 items-end pointer-events-auto">
      {sections.map((sec) => {
        const isActive = activeSection === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-3 cursor-pointer py-1"
            data-cursor="GOTO"
          >
            {/* Hover Tooltip Label */}
            <span
              className={`text-[11px] font-mono font-bold tracking-wider transition-all duration-300 px-2 py-0.5 rounded bg-dark-900/80 border border-slate-800 backdrop-blur-md opacity-0 group-hover:opacity-100 ${
                isActive ? 'text-cyan-400 opacity-100' : 'text-slate-400'
              }`}
            >
              {sec.label}
            </span>

            {/* Glowing Indicator Dot */}
            <motion.div
              animate={{
                scale: isActive ? 1.4 : 1,
                backgroundColor: isActive ? '#06b6d4' : 'rgba(148, 163, 184, 0.3)',
              }}
              transition={{ duration: 0.3 }}
              className={`w-2.5 h-2.5 rounded-full border transition-all ${
                isActive
                  ? 'border-cyan-400 shadow-[0_0_10px_#06b6d4]'
                  : 'border-slate-700 group-hover:border-slate-400'
              }`}
            />
          </a>
        );
      })}
    </div>
  );
};
