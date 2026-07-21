import React, { useState } from 'react';
import { Mail, Phone, Heart, Check, Copy } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer className="relative bg-dark-900 border-t border-slate-800/80 py-10 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-blue-600/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800/60">
          {/* Contact Details (Email & Phone) */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* Email - Copy on click */}
            <button
              onClick={handleEmailClick}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-xs text-slate-200 hover:text-cyan-400 transition-all duration-200 cursor-pointer shadow-md group"
              title="Click to copy email"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span className="font-mono font-medium">{PERSONAL_INFO.email}</span>
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-emerald-400 ml-1" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 ml-1" />
              )}
            </button>

            {/* Phone */}
            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 text-xs text-slate-200 hover:text-purple-400 transition-all duration-200 shadow-md font-mono"
            >
              <Phone className="w-4 h-4 text-purple-400" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-700/60 shadow-md transition-all duration-200"
              aria-label="GitHub Profile"
            >
              <FaGithub className="w-4.5 h-4.5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-blue-600 text-slate-300 hover:text-white border border-slate-700/60 shadow-md transition-all duration-200"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-4 text-center text-xs text-slate-400 font-mono">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline mx-0.5" /> in Doha, Qatar.
        </div>
      </div>
    </footer>
  );
};
