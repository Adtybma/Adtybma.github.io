import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CursorAura() {
  const [visible, setVisible] = useState(false);
  const [interactiveHover, setInteractiveHover] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 32, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 32, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setInteractiveHover(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 left-0 z-30 hidden lg:block"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      {/* Outer soft ambient glow */}
      <motion.div
        animate={{
          scale: interactiveHover ? 1.25 : 1,
          opacity: interactiveHover ? 0.55 : 0.35,
        }}
        transition={{ duration: 0.2 }}
        className="h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,rgba(139,92,246,0.08)_42%,transparent_72%)]"
      />
      {/* Crisp precision ring */}
      <motion.div
        animate={{
          scale: interactiveHover ? 1.6 : 1,
          borderColor: interactiveHover
            ? 'rgba(96, 165, 250, 0.55)'
            : 'rgba(96, 165, 250, 0.25)',
        }}
        transition={{ duration: 0.16 }}
        className="absolute top-1/2 left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
    </motion.div>
  );
}
