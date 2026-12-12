/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Navbar, type PortfolioTabId } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CursorAura } from './components/CursorAura';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubSection } from './components/GitHubSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WakeUpOverlay, type WakeMode } from './components/WakeUpOverlay';

export default function App() {
  const [activeTab, setActiveTab] = useState<PortfolioTabId>('home');
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [peekProgress, setPeekProgress] = useState(0);
  const [wakeMode, setWakeMode] = useState<WakeMode>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'awake';
    }
    return 'opening';
  });

  const handleSelectTab = (tab: PortfolioTabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteWake = useCallback(() => {
    setWakeMode('awake');
    setPeekProgress(0);
  }, []);

  const handleFastWake = useCallback(() => {
    setWakeMode((prev) => (prev === 'opening' ? 'fast-waking' : prev));
  }, []);

  const handleStartWakeFromSleep = useCallback(() => {
    setPeekProgress(0);
    setWakeMode('opening');
  }, []);

  const handleEnterSleep = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setWakeMode('sleeping');
      return;
    }
    setPeekProgress(1);
    setWakeMode('sleeping');
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('.glass-surface') as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      target.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Subtle scale stretch on main content during wake/peek
  const sleepScale = 0.98 + 0.02 * peekProgress;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#05070D] text-[#E6ECF8]">
        {wakeMode !== 'awake' && (
          <WakeUpOverlay
            mode={wakeMode}
            onCompleteWake={handleCompleteWake}
            onFastWake={handleFastWake}
            onStartWakeFromSleep={handleStartWakeFromSleep}
            onPeekProgress={setPeekProgress}
          />
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollProgressBar />
        <CursorAura />
        <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

        <motion.main
          id="main-content"
          initial={wakeMode === 'opening' ? { scale: 0.98 } : false}
          animate={
            wakeMode === 'awake' || wakeMode === 'fast-waking'
              ? { scale: 1 }
              : wakeMode === 'sleeping'
                ? { scale: sleepScale }
                : { scale: [0.98, 0.99, 0.984, 0.996, 0.993, 1] }
          }
          transition={
            wakeMode === 'sleeping'
              ? { duration: 0.08, ease: 'linear' }
              : wakeMode === 'fast-waking' || wakeMode === 'awake'
                ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
                : {
                    duration: 2.1,
                    times: [0, 0.24, 0.4, 0.62, 0.74, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }
          }
          className="flex flex-1 flex-col"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'home' ? (
              <motion.div
                key="home"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-1 flex-col"
              >
                <HeroSection
                  onOpenResumePreview={() => setResumePreviewOpen(true)}
                  onExploreWork={() => handleSelectTab('projects')}
                  onContact={() => handleSelectTab('contact')}
                />
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 py-4"
              >
                <div className="mx-auto max-w-4xl px-4 pt-3 sm:px-6">
                  <button
                    type="button"
                    onClick={() => handleSelectTab('home')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-blue-400 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Home</span>
                  </button>
                </div>

                {activeTab === 'projects' && <ProjectsSection />}
                {activeTab === 'about' && <AboutSection />}
                {activeTab === 'experience' && <ExperienceSection />}
                {activeTab === 'github' && <GitHubSection />}
                {activeTab === 'contact' && (
                  <ContactSection onOpenResumePreview={() => setResumePreviewOpen(true)} />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>

        <Footer
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onEnterSleep={handleEnterSleep}
        />

        {resumePreviewOpen && (
          <ResumeSection
            modalOnly
            previewOpen={resumePreviewOpen}
            onOpenPreview={() => setResumePreviewOpen(true)}
            onClosePreview={() => setResumePreviewOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}
