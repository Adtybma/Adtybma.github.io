import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface TypingTextProps {
  phrases: string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  startDelayMs?: number;
}

export function TypingText({
  phrases,
  typingSpeedMs = 52,
  deletingSpeedMs = 26,
  pauseMs = 1700,
  startDelayMs = 700,
}: TypingTextProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPausedOnHover, setIsPausedOnHover] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setReducedMotion(true);
      return;
    }

    const startTimer = window.setTimeout(() => {
      setStarted(true);
    }, startDelayMs);

    return () => window.clearTimeout(startTimer);
  }, [startDelayMs]);

  const currentPhrase = phrases[phraseIndex % phrases.length] ?? '';

  useEffect(() => {
    if (reducedMotion || !started || phrases.length === 0) return;

    if (isPausedOnHover && !isDeleting && charCount === currentPhrase.length) {
      return;
    }

    let timeoutId: number;

    if (!isDeleting && charCount < currentPhrase.length) {
      timeoutId = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, typingSpeedMs);
    } else if (!isDeleting && charCount === currentPhrase.length) {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && charCount > 0) {
      timeoutId = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, deletingSpeedMs);
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 220);
    }

    return () => window.clearTimeout(timeoutId);
  }, [
    reducedMotion,
    started,
    phrases.length,
    currentPhrase,
    charCount,
    isDeleting,
    isPausedOnHover,
    typingSpeedMs,
    deletingSpeedMs,
    pauseMs,
  ]);

  const handleCycleNext = () => {
    if (reducedMotion || phrases.length <= 1) return;
    setStarted(true);
    setIsDeleting(false);
    setPhraseIndex((prev) => (prev + 1) % phrases.length);
    setCharCount(0);
  };

  if (reducedMotion) {
    return (
      <p className="mt-4 min-h-[3.25rem] sm:min-h-[1.75rem] text-sm font-medium text-slate-300 sm:text-base">
        Focused on <span className="font-mono text-blue-300">{phrases[0]}</span>
      </p>
    );
  }

  const visibleText = currentPhrase.slice(0, charCount);

  return (
    <p className="mt-4 min-h-[3.25rem] sm:min-h-[1.75rem] text-sm font-medium text-slate-400 sm:text-base">
      <span>Focused on </span>
      <button
        type="button"
        onClick={handleCycleNext}
        onMouseEnter={() => setIsPausedOnHover(true)}
        onMouseLeave={() => setIsPausedOnHover(false)}
        aria-label={`Focused on ${currentPhrase}. Click to switch topic`}
        className="inline-flex items-center text-left font-mono font-medium text-blue-300 transition-colors hover:text-blue-200 cursor-pointer"
      >
        <span>{visibleText}</span>
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            times: [0, 0.45, 0.5, 0.95],
            ease: 'linear',
          }}
          className="ml-0.5 inline-block h-[1.1em] w-[2px] align-middle bg-blue-400"
        />
      </button>
    </p>
  );
}
