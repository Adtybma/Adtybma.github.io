import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Briefcase, Calendar, Globe2, Trophy } from 'lucide-react';
import { portfolioData, type ExperienceItem } from '../data/portfolio';
import { InteractiveCard } from './InteractiveCard';

type FilterType = 'All' | ExperienceItem['category'];

const filters: FilterType[] = [
  'All',
  'Work & Internship',
  'International Event',
  'National Event',
];

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const filtered =
    activeFilter === 'All'
      ? portfolioData.experience
      : portfolioData.experience.filter((item) => item.category === activeFilter);

  const getCategoryIcon = (category: ExperienceItem['category']) => {
    switch (category) {
      case 'International Event':
        return Globe2;
      case 'National Event':
        return Trophy;
      case 'Work & Internship':
        return Briefcase;
    }
  };

  return (
    <section id="experience" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              Experience &amp; Event Operations
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Verified work history, internships, and national/international events ({filtered.length} entries).
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter experience by context"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#080D1B] p-1"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              const shortLabel =
                filter === 'International Event'
                  ? 'International'
                  : filter === 'National Event'
                    ? 'National'
                    : filter === 'Work & Internship'
                      ? 'Work & Intern'
                      : 'All';
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="experience-filter-indicator"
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

        <motion.div layout className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const Icon = getCategoryIcon(item.category);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, delay: Math.min(idx * 0.02, 0.2) }}
                >
                  <InteractiveCard
                    tiltMax={3}
                    className="glass-surface flex h-full flex-col justify-between rounded-xl p-4 transition-colors hover:border-blue-500/40"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-300">
                          <Calendar className="h-3 w-3 text-slate-500" aria-hidden="true" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-base font-bold text-white">
                        {item.organization}
                      </h3>
                      <p className="text-xs font-medium text-blue-400">{item.role}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 border-t border-slate-800/70 pt-2 text-[11px] text-slate-500">
                      {item.verifiedContext}
                    </div>
                  </InteractiveCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
