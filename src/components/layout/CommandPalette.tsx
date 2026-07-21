import React, { useEffect, useState } from 'react';
import { Search, X, Folder, User, Code, Award, Mail, FileText, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onToggleTheme: () => void;
  isDarkMode: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'sec-about',
      title: 'Go to About Section',
      category: 'Navigation',
      icon: User,
      action: () => {
        window.location.href = '#about';
        onClose();
      },
    },
    {
      id: 'sec-skills',
      title: 'Go to Technical Skills',
      category: 'Navigation',
      icon: Code,
      action: () => {
        window.location.href = '#skills';
        onClose();
      },
    },
    {
      id: 'sec-projects',
      title: 'Explore Projects',
      category: 'Navigation',
      icon: Folder,
      action: () => {
        window.location.href = '#projects';
        onClose();
      },
    },
    {
      id: 'sec-achievements',
      title: 'View Achievements & Awards',
      category: 'Navigation',
      icon: Award,
      action: () => {
        window.location.href = '#achievements';
        onClose();
      },
    },
    {
      id: 'sec-contact',
      title: 'Contact Mohammed Mishal',
      category: 'Navigation',
      icon: Mail,
      action: () => {
        window.location.href = '#contact';
        onClose();
      },
    },
    {
      id: 'action-resume',
      title: 'Download Resume PDF',
      category: 'Actions',
      icon: FileText,
      action: () => {
        window.open('/resume.pdf', '_blank');
        onClose();
      },
    },
    {
      id: 'action-copy-email',
      title: `Copy Email (${PERSONAL_INFO.email})`,
      category: 'Quick Contact',
      icon: Mail,
      action: () => {
        navigator.clipboard.writeText(PERSONAL_INFO.email);
        alert(`Copied ${PERSONAL_INFO.email} to clipboard!`);
        onClose();
      },
    },
    ...PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      title: `Project: ${proj.title}`,
      category: 'Projects',
      icon: Folder,
      action: () => {
        window.location.href = '#projects';
        onClose();
      },
    })),
  ];

  const filteredActions = actions.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl bg-dark-800 rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden glass-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3 border-b border-slate-700/60 bg-slate-900/50">
          <Search className="w-5 h-5 text-cyan-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search sections..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-400">
              No matching commands or projects found.
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {filteredActions.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="w-full flex items-center justify-between p-3 rounded-xl text-left hover:bg-slate-700/50 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-800 border border-slate-700/60 text-cyan-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-200 group-hover:text-white">
                          {item.title}
                        </div>
                        <div className="text-[10px] text-slate-400">{item.category}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transform group-hover:translate-x-0.5 transition-all" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2.5 border-t border-slate-700/60 bg-dark-900/60 flex items-center justify-between text-[11px] text-slate-400">
          <span>
            Use <kbd className="px-1 py-0.5 bg-slate-800 text-slate-300 rounded font-mono">ESC</kbd> to exit
          </span>
          <span className="font-mono text-cyan-400">{PERSONAL_INFO.name} Portfolio</span>
        </div>
      </div>
    </div>
  );
};
