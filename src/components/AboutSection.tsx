import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { portfolioData } from '../data/portfolio';
import { ExpertiseSection } from './ExpertiseSection';
import { TechStackSection } from './TechStackSection';
import { CertificationsSection } from './CertificationsSection';

type AboutSubTab = 'bio' | 'expertise' | 'stack' | 'certifications';

const subTabs: { id: AboutSubTab; label: string }[] = [
  { id: 'bio', label: 'Biography' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'certifications', label: 'Certifications' },
];

export function AboutSection() {
  const [subTab, setSubTab] = useState<AboutSubTab>('bio');
  const { about } = portfolioData;

  return (
    <section id="about" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="font-display text-lg font-bold text-white sm:text-xl">
            Profile &amp; Capabilities
          </h2>

          <div
            role="group"
            aria-label="About sub-sections"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-[#080D1B] p-1"
          >
            {subTabs.map((item) => {
              const isActive = subTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSubTab(item.id)}
                  className={`relative min-h-[32px] rounded-lg px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-subtab-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-blue-600"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {subTab === 'bio' && (
            <motion.div
              key="bio"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 space-y-6"
            >
              <div className="glass-surface rounded-2xl p-6">
                <h3 className="font-display text-base font-bold text-white sm:text-lg">
                  {about.heading}
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300">
                  {about.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {about.pillars.map((pillar) => (
                  <div key={pillar.label} className="glass-surface rounded-xl p-4">
                    <p className="font-display text-sm font-semibold text-white">
                      {pillar.label}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="glass-surface rounded-xl p-5">
                  <p className="font-display text-sm font-semibold text-white">
                    Education
                  </p>
                  <div className="mt-3 space-y-3">
                    {portfolioData.education.map((edu) => (
                      <div key={edu.institution} className="border-t border-slate-800/70 pt-2.5 first:border-t-0 first:pt-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="text-xs font-semibold text-slate-100">
                            {edu.institution}
                          </p>
                          <span className="font-mono text-[11px] text-slate-400 shrink-0">
                            {edu.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-blue-400">
                          {edu.program} · {edu.level}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-surface rounded-xl p-5">
                  <p className="font-display text-sm font-semibold text-white">
                    Languages &amp; Base
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                    {portfolioData.profile.languages.join(' · ')}
                  </p>
                  <p className="mt-3 border-t border-slate-800/70 pt-3 text-xs text-slate-400">
                    {portfolioData.profile.location}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {subTab === 'expertise' && (
            <motion.div
              key="expertise"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              <ExpertiseSection embedded />
            </motion.div>
          )}

          {subTab === 'stack' && (
            <motion.div
              key="stack"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              <TechStackSection embedded />
            </motion.div>
          )}

          {subTab === 'certifications' && (
            <motion.div
              key="certifications"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              <CertificationsSection embedded />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
