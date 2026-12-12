import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sun } from 'lucide-react';

export type WakeMode = 'opening' | 'fast-waking' | 'sleeping' | 'awake';

interface WakeUpOverlayProps {
  mode: WakeMode;
  onCompleteWake: () => void;
  onFastWake: () => void;
  onStartWakeFromSleep: () => void;
  onPeekProgress?: (progress: number) => void;
}

export function WakeUpOverlay({
  mode,
  onCompleteWake,
  onFastWake,
  onStartWakeFromSleep,
  onPeekProgress,
}: WakeUpOverlayProps) {
  const [dragging, setDragging] = useState(false);
  const dragStartY = useRef<number | null>(null);

  // Tracks manual peek / drag openness in sleeping state (0 = closed, 1 = open)
  const rawPeek = useMotionValue(mode === 'sleeping' ? 1 : 0);
  const smoothPeek = useSpring(rawPeek, { stiffness: 180, damping: 24, mass: 0.9 });

  // Soft gaze light coordinates following cursor while waking or sleeping
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(50);
  const smoothLightX = useSpring(lightX, { stiffness: 120, damping: 24 });
  const smoothLightY = useSpring(lightY, { stiffness: 120, damping: 24 });

  const upperLidY = useTransform(smoothPeek, [0, 1], ['0%', '-108%']);
  const lowerLidY = useTransform(smoothPeek, [0, 1], ['0%', '108%']);
  const sleepVignetteOpacity = useTransform(smoothPeek, [0, 0.85], [0.85, 0.1]);
  const sleepHazeOpacity = useTransform(smoothPeek, [0, 0.9], [1, 0.12]);

  const ambientLightBg = useTransform(
    [smoothLightX, smoothLightY],
    ([x, y]) =>
      `radial-gradient(520px circle at ${x}% ${y}%, rgba(96, 165, 250, 0.16), rgba(139, 92, 246, 0.08) 42%, transparent 72%)`
  );

  // Sync pointer light & fast-wake listeners during initial 'opening'
  useEffect(() => {
    if (mode !== 'opening' && mode !== 'fast-waking') return;

    const handlePointerMove = (e: PointerEvent) => {
      lightX.set((e.clientX / window.innerWidth) * 100);
      lightY.set((e.clientY / window.innerHeight) * 100);
    };

    const triggerFastWake = () => {
      if (mode === 'opening') {
        onFastWake();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        triggerFastWake();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', triggerFastWake, { passive: true });
    window.addEventListener('wheel', triggerFastWake, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', triggerFastWake);
      window.removeEventListener('wheel', triggerFastWake);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, lightX, lightY, onFastWake]);

  // Auto-complete timer for opening and fast-waking sequences
  useEffect(() => {
    if (mode === 'opening') {
      const timer = window.setTimeout(onCompleteWake, 2150);
      return () => window.clearTimeout(timer);
    }
    if (mode === 'fast-waking') {
      const timer = window.setTimeout(onCompleteWake, 520);
      return () => window.clearTimeout(timer);
    }
  }, [mode, onCompleteWake]);

  // Droop eyelids shut smoothly on entering sleeping mode & report peek to App
  useEffect(() => {
    if (mode !== 'sleeping') {
      rawPeek.set(0);
      setDragging(false);
      dragStartY.current = null;
      return;
    }

    const droopRaf = window.requestAnimationFrame(() => {
      rawPeek.set(0);
    });

    const unsubscribe = smoothPeek.on('change', (latest) => {
      onPeekProgress?.(latest);
    });
    return () => {
      window.cancelAnimationFrame(droopRaf);
      unsubscribe();
    };
  }, [mode, rawPeek, smoothPeek, onPeekProgress]);

  // Keyboard support in sleeping mode
  useEffect(() => {
    if (mode !== 'sleeping') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        onStartWakeFromSleep();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onStartWakeFromSleep]);

  if (mode === 'awake') {
    return null;
  }

  const handleSleepPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (mode !== 'sleeping') return;
    // Ignore drag start if directly pressing the Wake up button
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartY.current = e.clientY;
    setDragging(true);
  };

  const handleSleepPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (mode !== 'sleeping') return;
    lightX.set((e.clientX / window.innerWidth) * 100);
    lightY.set((e.clientY / window.innerHeight) * 100);

    if (dragging && dragStartY.current !== null) {
      const delta = Math.abs(dragStartY.current - e.clientY);
      const progress = Math.min(1, delta / 180);
      rawPeek.set(progress);
    } else {
      // Subtle responsive eyelid flutter near center horizon on hover
      const centerDist = Math.abs(e.clientY - window.innerHeight / 2);
      const horizonProximity = Math.max(0, 1 - centerDist / (window.innerHeight * 0.35));
      rawPeek.set(horizonProximity * 0.085);
    }
  };

  const handleSleepPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (mode !== 'sleeping' || !dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const current = rawPeek.get();
    setDragging(false);
    dragStartY.current = null;

    if (current >= 0.34) {
      onStartWakeFromSleep();
    } else {
      rawPeek.set(0);
    }
  };

  const isSleeping = mode === 'sleeping';
  const isFast = mode === 'fast-waking';

  return (
    <div
      aria-hidden={!isSleeping}
      role={isSleeping ? 'dialog' : undefined}
      aria-modal={isSleeping ? true : undefined}
      aria-label={isSleeping ? 'Sleep mode screen' : undefined}
      onPointerDown={handleSleepPointerDown}
      onPointerMove={handleSleepPointerMove}
      onPointerUp={handleSleepPointerUp}
      onPointerCancel={handleSleepPointerUp}
      className={`fixed inset-0 z-50 overflow-hidden select-none ${
        isSleeping ? 'pointer-events-auto cursor-grab active:cursor-grabbing' : 'pointer-events-none'
      }`}
    >
      {/* Morning haze / eye-focus backdrop blur layer */}
      <motion.div
        style={isSleeping ? { opacity: sleepHazeOpacity } : undefined}
        initial={isFast ? { opacity: 0.4 } : { opacity: 1 }}
        animate={
          isSleeping
            ? undefined
            : isFast
              ? { opacity: 0 }
              : { opacity: [1, 0.54, 0.85, 0.3, 0.45, 0] }
        }
        transition={
          isFast
            ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            : {
                duration: 2.1,
                times: [0, 0.24, 0.4, 0.62, 0.74, 1],
                ease: 'easeOut',
              }
        }
        className="pointer-events-none absolute inset-0 bg-[#04060C]/55 backdrop-blur-md"
      />

      {/* Optical radial darkness vignette */}
      <motion.div
        style={isSleeping ? { opacity: sleepVignetteOpacity } : undefined}
        initial={isFast ? { opacity: 0.45 } : { opacity: 0.9 }}
        animate={
          isSleeping
            ? undefined
            : isFast
              ? { opacity: 0 }
              : { opacity: [0.92, 0.72, 0.85, 0.45, 0.55, 0] }
        }
        transition={
          isFast
            ? { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            : {
                duration: 2.1,
                times: [0, 0.24, 0.4, 0.62, 0.74, 1],
                ease: 'easeOut',
              }
        }
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(3,5,10,0.88)_78%,#020308_100%)]"
      />

      {/* Pointer-following morning light bloom */}
      <motion.div
        style={{ background: ambientLightBg }}
        initial={{ opacity: 0.7 }}
        animate={isSleeping ? { opacity: [0.45, 0.75, 0.45] } : { opacity: 0 }}
        transition={
          isSleeping
            ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
            : { duration: isFast ? 0.45 : 2.0, ease: 'easeOut' }
        }
        className="pointer-events-none absolute inset-0"
      />

      {/* Upper Eyelid Curtain */}
      <motion.div
        style={isSleeping ? { y: upperLidY } : undefined}
        initial={isSleeping ? false : isFast ? { y: '-42%' } : { y: '0%' }}
        animate={
          isSleeping
            ? undefined
            : isFast
              ? { y: '-115%' }
              : { y: ['0%', '-34%', '-4%', '-58%', '-42%', '-115%'] }
        }
        transition={
          isFast
            ? { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
            : {
                duration: 2.1,
                times: [0, 0.24, 0.4, 0.62, 0.74, 1],
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className="pointer-events-none absolute inset-x-0 top-0 h-[56vh] will-change-transform"
      >
        <div className="h-[calc(100%-48px)] w-full bg-[#03050A]" />
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-12 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="upperLidRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
              <stop offset="50%" stopColor="rgba(147, 197, 253, 0.32)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,26 Q720,96 0,26 Z"
            fill="#03050A"
          />
          <path
            d="M0,26 Q720,96 1440,26"
            fill="none"
            stroke="url(#upperLidRim)"
            strokeWidth="2"
          />
        </svg>
      </motion.div>

      {/* Lower Eyelid Curtain */}
      <motion.div
        style={isSleeping ? { y: lowerLidY } : undefined}
        initial={isSleeping ? false : isFast ? { y: '42%' } : { y: '0%' }}
        animate={
          isSleeping
            ? undefined
            : isFast
              ? { y: '115%' }
              : { y: ['0%', '34%', '4%', '58%', '42%', '115%'] }
        }
        transition={
          isFast
            ? { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
            : {
                duration: 2.1,
                times: [0, 0.24, 0.4, 0.62, 0.74, 1],
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[56vh] flex-col will-change-transform"
      >
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-12 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="lowerLidRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
              <stop offset="50%" stopColor="rgba(147, 197, 253, 0.28)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
            </linearGradient>
          </defs>
          <path
            d="M0,70 Q720,0 1440,70 L1440,96 L0,96 Z"
            fill="#03050A"
          />
          <path
            d="M0,70 Q720,0 1440,70"
            fill="none"
            stroke="url(#lowerLidRim)"
            strokeWidth="2"
          />
        </svg>
        <div className="flex-1 w-full bg-[#03050A]" />
      </motion.div>

      {/* Quiet opening hint (auto-fades during wake-up) */}
      {mode === 'opening' && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: [0, 0.75, 0.75, 0], y: [6, 0, 0, -4] }}
          transition={{ duration: 1.75, times: [0, 0.2, 0.68, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-8 text-center text-xs text-slate-400"
        >
          Tap or move cursor to wake
        </motion.p>
      )}

      {/* Interactive Sleep Mode UI */}
      {isSleeping && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 text-center"
        >
          <div className="max-w-xs space-y-4">
            <motion.div
              animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.97, 1.03, 0.97] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/25 bg-blue-500/10 text-blue-300"
            >
              <Sun className="h-5 w-5" aria-hidden="true" />
            </motion.div>

            <div className="space-y-1">
              <p className="font-display text-base font-semibold text-white">
                Resting
              </p>
              <p className="text-xs text-slate-400">
                Drag vertically to peek through, or tap below to wake up.
              </p>
            </div>

            <button
              type="button"
              onClick={onStartWakeFromSleep}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-colors hover:bg-blue-500 cursor-pointer"
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>Wake up</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
