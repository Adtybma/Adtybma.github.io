import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Coins,
  ExternalLink,
  FileText,
  FolderGit2,
  HeartPulse,
  Minimize2,
  Music2,
  PenTool,
  Search,
  X,
} from 'lucide-react';
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { InteractiveCard } from './InteractiveCard';

const projectIconMap: Record<ProjectItem['iconKey'], typeof FileText> = {
  'file-text': FileText,
  'book-open': BookOpen,
  music: Music2,
  search: Search,
  minimize: Minimize2,
  'heart-pulse': HeartPulse,
  'bar-chart': BarChart3,
  'pen-tool': PenTool,
  coins: Coins,
};

const categories: ProjectCategory[] = [
  'All',
  'Productivity & Docs',
  'Media & Utilities',
  'Data & AI',
  'Mobile & FinTech',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    selectedCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              ZNTH Initiatives
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Click any card to inspect architecture, status, and links.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#080D1B] p-1"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const shortLabel =
                cat === 'Productivity & Docs'
                  ? 'Docs'
                  : cat === 'Media & Utilities'
                    ? 'Media'
                    : cat === 'Mobile & FinTech'
                      ? 'Mobile & FinTech'
                      : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ultra-clean 3-column minimal project cards */}
        <motion.div layout className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const Icon = projectIconMap[project.iconKey];
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, delay: index * 0.02 }}
                >
                  <InteractiveCard tiltMax={4.5}>
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="glass-surface group flex h-full w-full flex-col justify-between rounded-xl p-4 text-left transition-colors hover:border-blue-500/45 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-950/40 text-blue-400">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-3 font-display text-base font-bold text-white">
                          {project.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400 line-clamp-2">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="mt-3 border-t border-slate-800/70 pt-2.5 text-[11px] text-slate-400">
                        <span className="font-medium text-blue-400">
                          {project.status ?? project.category}
                        </span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span>
                          {project.techStack.length > 0
                            ? project.techStack[0]
                            : 'ZNTH Initiative'}
                        </span>
                      </div>
                    </button>
                  </InteractiveCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-surface-elevated relative w-full max-w-lg rounded-2xl p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="font-medium text-blue-400">
                  {activeProject.status ?? 'Status Configurable'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeProject.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-xl font-bold text-white"
              >
                {activeProject.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-300">
                {activeProject.tagline}
              </p>

              <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                {activeProject.description}
              </p>

              <div className="mt-5 border-t border-slate-800 pt-3.5">
                <p className="text-xs text-slate-400">
                  {activeProject.techStack.length > 0
                    ? activeProject.techStack.join(' · ')
                    : 'Technical implementation details configurable in src/data/portfolio.ts.'}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
                {activeProject.repoUrl ? (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">
                    Repository &amp; demo URLs configurable in portfolio.ts.
                  </span>
                )}

                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-blue-500"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
