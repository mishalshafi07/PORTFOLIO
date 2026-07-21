import React from 'react';
import { X, Download, Printer, Mail, Phone, MapPin, CheckCircle2, Award, Briefcase, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-dark-800 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col glass-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/60 bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-500/20 text-cyan-400 border border-blue-500/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-100">
                Official Curriculum Vitae
              </h3>
              <p className="text-[11px] text-cyan-400 font-mono">
                {PERSONAL_INFO.name} • Software Engineering Candidate
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print CV</span>
            </button>
            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Job%20Opportunity%20Request%20-%20Mohammed%20Mishal%20S`}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20 hover:opacity-95 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Request PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-dark-900/90 text-slate-200">
          {/* Header Info */}
          <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm text-cyan-400 font-medium mt-1">
                {PERSONAL_INFO.title}
              </p>
            </div>
            <div className="space-y-1.5 text-xs text-slate-300 font-mono">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{PERSONAL_INFO.location} ({PERSONAL_INFO.visaStatus})</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-purple-400" />
                <span>{PERSONAL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-2">
              Professional Executive Summary
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              {PERSONAL_INFO.aboutSummary}
            </p>
          </div>

          {/* Core Technical Capabilities */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-3">
              Technical Skill Matrix
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1 text-[11px]">Programming & Core</div>
                <div className="text-[11px] text-slate-400">Python, Java, JavaScript, HTML, MySQL</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1 text-[11px]">Frontend Web Stack</div>
                <div className="text-[11px] text-slate-400">React, Tailwind CSS, TypeScript, Responsive UX</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1 text-[11px]">Backend & DB</div>
                <div className="text-[11px] text-slate-400">Node.js, Express, REST APIs, MongoDB, MySQL</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1 text-[11px]">AI & Machine Learning</div>
                <div className="text-[11px] text-slate-400">ML, Deep Learning, CNN, LSTM, LLM, NLP</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1 text-[11px]">Cyber Security</div>
                <div className="text-[11px] text-slate-400">Firewalls, IDS/IPS, VPN, Threat Analysis</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-slate-100 mb-1 text-[11px]">Dev Environment & Tools</div>
                <div className="text-[11px] text-slate-400">GitHub, VS Code, Colab, Jupyter, PyCharm</div>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyan-400" />
              <span>Internship & Professional Experience</span>
            </h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xs font-bold text-white">
                    Cyber Security Analyst & Full Stack Developer Intern
                  </h3>
                  <span className="text-[10px] font-mono text-cyan-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
                    6 Months
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mb-2">Technology Solutions & Security</p>
                <ul className="space-y-1 text-[11px] text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>Engineered scalable web applications and evaluated security threat vectors.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>Conducted vulnerability assessments and implemented secure OWASP coding guidelines.</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-xs font-bold text-white">
                    Computer Operator Intern
                  </h3>
                  <span className="text-[10px] font-mono text-cyan-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/30">
                    3 Months
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mb-2">Corporate IT Operations</p>
                <ul className="space-y-1 text-[11px] text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>Managed data entry, system documentation, email routing, and tech troubleshooting.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications & Key Recognition */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>Certifications & Key Recognition</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-white">IBM Professional Certificate in RDBMS</div>
                <div className="text-[11px] text-slate-400">Database design & SQL optimization</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="font-bold text-white">YIP 6.0 State Innovation Shortlist</div>
                <div className="text-[11px] text-slate-400">Young Innovation Programme</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
