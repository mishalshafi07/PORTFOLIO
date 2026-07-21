import React, { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { GlowingCard } from '../ui/GlowingCard';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="w-full">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Mail className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight uppercase">
            Get In <span className="text-gradient-primary">Touch</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Currently available for Software Engineering, Cyber Security Analysis, and AI Development opportunities in Doha, Qatar, GCC, and Remote.
          </p>
        </div>

        {/* Vertical Stack: Contact Info UP, Map DOWN */}
        <div className="flex flex-col gap-6">
          {/* Direct Contact Information (Top) */}
          <GlowingCard className="p-6 sm:p-8 border border-slate-800">
            <h3 className="text-base font-bold text-white mb-5 flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Direct Contact Information</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Email Box */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-cyan-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[10px] text-slate-400 font-mono">Direct Email</div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-xs font-bold text-white hover:text-cyan-400 transition-colors truncate block">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                  title="Copy Email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone Box */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">Phone Number</div>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-xs font-bold text-white hover:text-purple-400 transition-colors font-mono">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location Box */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-mono">Location & Visa</div>
                  <div className="text-xs font-bold text-white">
                    {PERSONAL_INFO.location} • <span className="text-emerald-400">{PERSONAL_INFO.visaStatus}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="pt-4 border-t border-slate-800 flex items-center gap-4">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-xs font-semibold text-slate-200 hover:text-white border border-slate-800 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-xs font-semibold text-slate-200 hover:text-white border border-slate-800 transition-colors"
              >
                <FaLinkedin className="w-4 h-4" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </GlowingCard>

          {/* Doha Google Maps Frame (Downside) */}
          <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-xl h-48 bg-slate-900 relative">
            <iframe
              title="Location Map Doha Qatar"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115458.12567220023!2d51.45037320478148!3d25.2861058091807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45c534ffdce87f%3A0x44d9319f78cfd4b1!2sDoha%2C%20Qatar!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.2)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-3 left-3 bg-dark-900/90 px-3 py-1 rounded-xl border border-slate-800 text-[11px] font-mono text-cyan-400 flex items-center gap-2 backdrop-blur-md shadow-lg">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Doha, State of Qatar</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
