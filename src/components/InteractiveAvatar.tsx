import { useEffect, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { X } from 'lucide-react';

interface InteractiveAvatarProps {
  src: string;
  alt: string;
  name: string;
  fullName: string;
  brand: string;
}

export function InteractiveAvatar({
  src,
  alt,
  name,
  fullName,
  brand,
}: InteractiveAvatarProps) {
  const [imageError, setImageError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Small avatar 3D tilt & parallax
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const imgX = useMotionValue(0);
  const imgY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 280, damping: 22 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 280, damping: 22 });
  const smoothImgX = useSpring(imgX, { stiffness: 260, damping: 24 });
  const smoothImgY = useSpring(imgY, { stiffness: 260, damping: 24 });
  const smoothGlareX = useSpring(glareX, { stiffness: 260, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 260, damping: 26 });

  const glareBg = useMotionTemplate`radial-gradient(120px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.34), rgba(96, 165, 250, 0.14) 45%, transparent 72%)`;

  // Lightbox larger card tilt
  const modalRotateX = useMotionValue(0);
  const modalRotateY = useMotionValue(0);
  const modalGlareX = useMotionValue(50);
  const modalGlareY = useMotionValue(50);

  const smoothModalRotateX = useSpring(modalRotateX, { stiffness: 220, damping: 24 });
  const smoothModalRotateY = useSpring(modalRotateY, { stiffness: 220, damping: 24 });
  const smoothModalGlareX = useSpring(modalGlareX, { stiffness: 220, damping: 26 });
  const smoothModalGlareY = useSpring(modalGlareY, { stiffness: 220, damping: 26 });

  const modalGlareBg = useMotionTemplate`radial-gradient(280px circle at ${smoothModalGlareX}% ${smoothModalGlareY}%, rgba(255, 255, 255, 0.24), rgba(96, 165, 250, 0.12) 45%, transparent 72%)`;

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const handleAvatarMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * 20);
    rotateY.set((px - 0.5) * 20);
    imgX.set((0.5 - px) * 6);
    imgY.set((0.5 - py) * 6);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const resetAvatar = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    imgX.set(0);
    imgY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  const handleModalMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    modalRotateX.set((0.5 - py) * 12);
    modalRotateY.set((px - 0.5) * 12);
    modalGlareX.set(px * 100);
    modalGlareY.set(py * 100);
  };

  const resetModalTilt = () => {
    modalRotateX.set(0);
    modalRotateY.set(0);
    modalGlareX.set(50);
    modalGlareY.set(50);
  };

  return (
    <>
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative shrink-0"
        style={{ perspective: 700 }}
      >
        {/* Subtle reactive ambient aura behind portrait */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: hovered ? 0.85 : 0.3,
            scale: hovered ? 1.12 : 0.96,
          }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-blue-500/40 via-cyan-400/20 to-violet-500/40 blur-md"
        />

        <motion.button
          type="button"
          onClick={() => setLightboxOpen(true)}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleAvatarMove}
          onMouseLeave={resetAvatar}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          style={{
            rotateX: smoothRotateX,
            rotateY: smoothRotateY,
            transformStyle: 'preserve-3d',
          }}
          aria-label={`Open interactive portrait preview of ${name}`}
          className="relative h-16 w-16 overflow-hidden rounded-2xl border border-slate-700/80 bg-[#080D1B] shadow-lg shadow-blue-950/40 transition-colors hover:border-blue-400/70 sm:h-20 sm:w-20 cursor-pointer"
        >
          {!imageError ? (
            <motion.img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              style={{
                x: smoothImgX,
                y: smoothImgY,
                scale: hovered ? 1.1 : 1.02,
              }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center font-display text-[11px] font-bold text-blue-300">
              {name}
            </div>
          )}

          {/* Pointer-following specular sheen */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.16 }}
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0"
          />
        </motion.button>
      </motion.div>

      {/* Interactive Portrait Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${fullName} portrait preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm"
              style={{ perspective: 900 }}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close portrait preview"
                className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0A1020]/90 text-slate-200 transition-colors hover:border-blue-400 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <motion.div
                onMouseMove={handleModalMove}
                onMouseLeave={resetModalTilt}
                style={{
                  rotateX: smoothModalRotateX,
                  rotateY: smoothModalRotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-[#080D1B] shadow-2xl shadow-blue-950/60"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  {!imageError ? (
                    <img
                      src={src}
                      alt={alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-blue-300">
                      {name}
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                  <motion.div
                    aria-hidden="true"
                    style={{ background: modalGlareBg }}
                    className="pointer-events-none absolute inset-0"
                  />

                  <div className="absolute right-4 bottom-4 left-4">
                    <p className="font-display text-base font-bold text-white">
                      {name} · {fullName}
                    </p>
                    <p className="text-xs text-blue-300">{brand}</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
