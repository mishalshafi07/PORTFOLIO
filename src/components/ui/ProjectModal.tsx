import React, { useState } from 'react';
import { X, Cpu, CheckCircle2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { Project } from '../../types/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'features'>('overview');

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-dark-800 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col glass-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/60 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-blue-500/20 text-cyan-400 border border-blue-500/30">
              {project.category}
            </span>
            <h3 className="text-base font-bold text-slate-100 truncate max-w-md">
              {project.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Banner Image */}
          <div className="relative rounded-xl overflow-hidden border border-slate-700/60 h-64 bg-slate-900 group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-300 bg-black/60 px-3 py-1 rounded-full backdrop-blur-md border border-slate-700">
                Mohammed Mishal S • Flagship Project
              </span>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-700/60 gap-4">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-3 text-xs font-semibold font-mono transition-colors border-b-2 cursor-pointer ${
                activeTab === 'overview'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('architecture')}
              className={`pb-3 text-xs font-semibold font-mono transition-colors border-b-2 cursor-pointer ${
                activeTab === 'architecture'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              System Architecture
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`pb-3 text-xs font-semibold font-mono transition-colors border-b-2 cursor-pointer ${
                activeTab === 'features'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Key Capabilities
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.fullDescription}
              </p>

              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Technologies Utilized
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800 text-cyan-300 border border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/60 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs font-mono">
                  <Cpu className="w-4 h-4" />
                  <span>Technical Engineering Highlights</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {project.architectureDetails}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-3 animate-in fade-in duration-150">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200">{feature}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer - Single Button for GitHub Source Code */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-700/60 bg-slate-900/80">
          <div className="text-[11px] text-slate-400 font-mono">
            Type: <span className="text-cyan-400">{project.category}</span>
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:opacity-95 text-xs font-bold text-white shadow-lg shadow-blue-500/20 transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <FaGithub className="w-4 h-4 text-white" />
            <span>GitHub Source Code</span>
          </a>
        </div>
      </div>
    </div>
  );
};
