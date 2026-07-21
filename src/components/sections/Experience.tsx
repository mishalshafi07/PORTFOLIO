import React, { useState } from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2, ShieldCheck, Award, FileText, X } from 'lucide-react';
import { GlowingCard } from '../ui/GlowingCard';
import { EXPERIENCES } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<{
    title: string;
    company: string;
    imageUrl: string;
  } | null>(null);

  return (
    <section id="experience" className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-cyan-400 border border-blue-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER TRACK & INTERNSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Work Experience & <span className="text-gradient-primary">Internships</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            Practical industry exposure in vulnerability assessments, cybersecurity audit, software engineering, and computer operational systems.
          </p>
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-6 max-w-4xl mx-auto">
          {EXPERIENCES.map((exp) => (
            <GlowingCard key={exp.id} className="p-6 sm:p-8 border border-slate-800">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {exp.type}
                    </span>
                    <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {exp.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>

                  <div className="text-sm font-semibold text-cyan-400 flex items-center gap-1.5 font-mono">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                {/* View Certificate Button */}
                {exp.certificateUrl && (
                  <button
                    onClick={() =>
                      setSelectedCertificate({
                        title: exp.role,
                        company: exp.company,
                        imageUrl: exp.certificateUrl!,
                      })
                    }
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:opacity-95 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all cursor-pointer transform hover:-translate-y-0.5 shrink-0"
                    data-cursor="CERTIFICATE"
                  >
                    <Award className="w-4 h-4 text-cyan-200" />
                    <span>View Certificate</span>
                    <FileText className="w-3.5 h-3.5 text-white/80" />
                  </button>
                )}
              </div>

              {/* Key Achievements & Bullet Points */}
              <div className="space-y-3 mb-5">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Key Responsibilities & Deliverables
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {exp.responsibilities.map((resp, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Used Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.skillsUsed.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-3xl bg-dark-800 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/60 bg-slate-900/80">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Official Certificate of Completion
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {selectedCertificate.company} • {selectedCertificate.title}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedCertificate(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Image Frame */}
            <div className="p-6 bg-slate-950 flex items-center justify-center min-h-[350px]">
              <img
                src={selectedCertificate.imageUrl}
                alt={`${selectedCertificate.title} Certificate`}
                className="max-h-[75vh] w-auto object-contain rounded-xl border border-slate-800 shadow-2xl"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-700/60 bg-slate-900/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                Verified Credential • Mohammed Mishal S
              </span>
              <a
                href={selectedCertificate.imageUrl}
                download={`${selectedCertificate.company}_Certificate.png`}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:opacity-90 transition-opacity"
              >
                Download Certificate
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
