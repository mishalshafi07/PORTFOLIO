import React from 'react';
import { FolderGit2, ExternalLink, Eye, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { GlowingCard } from '../ui/GlowingCard';
import { PROJECTS } from '../../data/portfolioData';
import type { Project } from '../../types/portfolio';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>FEATURED PORTFOLIO WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight uppercase">
            <span className="text-gradient-primary">PROJECTS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
            A curated collection of intelligent AI models, secure software architectures, and production-ready applications.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <GlowingCard key={project.id} className="border border-slate-800/80 flex flex-col h-full group">
              {/* Project Image Box */}
              <div
                className="relative h-48 overflow-hidden bg-slate-900 cursor-pointer"
                data-cursor="EXPLORE"
                onClick={() => onSelectProject(project)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-dark-900/80 backdrop-blur-md text-cyan-400 border border-cyan-500/30">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-purple-500/20 backdrop-blur-md text-purple-300 border border-purple-500/30 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      Featured
                    </span>
                  )}
                </div>

                {/* Quick Hover Action Overlay */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-900 font-bold text-xs shadow-lg transition-transform transform hover:scale-105"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Explore Details</span>
                  </button>
                </div>
              </div>

              {/* Project Card Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="cursor-pointer" onClick={() => onSelectProject(project)}>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Technologies Badges */}
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900 text-cyan-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Footer Buttons - Details Trigger & GitHub Code Link */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs font-bold font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                      data-cursor="VIEW"
                    >
                      <span>Explore Details</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-blue-600 text-xs font-semibold text-slate-200 hover:text-white transition-colors border border-slate-700"
                      title="View GitHub Code"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                      <span>GitHub Code</span>
                    </a>
                  </div>
                </div>
              </div>
            </GlowingCard>
          ))}
        </div>
      </div>
    </section>
  );
};
