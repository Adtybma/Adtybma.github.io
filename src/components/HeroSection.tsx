import { type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Download, Eye, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { ParticleField } from './ParticleField';
import { TypingText } from './TypingText';
import { InteractiveAvatar } from './InteractiveAvatar';

interface HeroSectionProps {
  onOpenResumePreview: () => void;
  onExploreWork: () => void;
  onContact: () => void;
}

const focusPhrases = [
  'IT & Network Operations',
  'Cloud Computing & Applied AI',
  'International Event Tech Support',
  'System Testing & Infrastructure',
  'Software & Digital Initiatives',
];

export function HeroSection({
  onOpenResumePreview,
  onExploreWork,
  onContact,
}: HeroSectionProps) {
  const { profile } = portfolioData;

  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const smoothBtnX = useSpring(btnX, { stiffness: 300, damping: 20 });
  const smoothBtnY = useSpring(btnY, { stiffness: 300, damping: 20 });

  const handleMagneticMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    btnY.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const resetMagnetic = () => {
    btnX.set(0);
    btnY.set(0);
  };

  const headlineSegments = [
    'Building Technology.',
    'Connecting Innovation.',
    'Solving Real-World Problems.',
  ];

  return (
    <section
      id="top"
      className="relative flex flex-1 items-center overflow-hidden bg-[#05070D]"
    >
      {/* Subtle reactive particle field & soft radial glow */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
        <div className="absolute top-12 right-1/4 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
      </div>

      <ParticleField />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        {/* Compact Identity Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4"
        >
          <InteractiveAvatar
            src={profile.photoPath}
            alt={`${profile.name} portrait`}
            name={profile.name}
            fullName={profile.fullName}
            brand={profile.brand}
          />

          <div>
            <p className="font-display text-base font-bold text-white">
              {profile.name}
            </p>
            <p className="text-xs text-blue-400 sm:text-sm">
              {profile.brand} · {profile.location}
            </p>
          </div>
        </motion.div>

        {/* Clean Kinetic Headline */}
        <h1 className="mt-7 font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-white">
          {headlineSegments.map((segment, index) => (
            <motion.span
              key={segment}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.06 + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`block ${
                index === 2
                  ? 'bg-gradient-to-r from-white via-blue-200 to-violet-300 bg-clip-text text-transparent'
                  : ''
              }`}
            >
              {segment}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.24 }}
        >
          <TypingText phrases={focusPhrases} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.32 }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
        >
          {profile.shortIntro}
        </motion.p>

        {/* Minimal Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.38 }}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <motion.button
            type="button"
            onClick={onExploreWork}
            onMouseMove={handleMagneticMove}
            onMouseLeave={resetMagnetic}
            style={{ x: smoothBtnX, y: smoothBtnY }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore My Work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onContact}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-800 bg-[#0A1020] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <span>Contact Me</span>
          </motion.button>

          <button
            type="button"
            onClick={onOpenResumePreview}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-800/80 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-blue-500/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Preview CV</span>
          </button>

          <a
            href={profile.cvPath}
            download={profile.cvDownloadFilename}
            className="inline-flex min-h-[42px] items-center gap-1.5 px-2.5 text-xs font-medium text-slate-300 transition-colors hover:text-blue-400 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
