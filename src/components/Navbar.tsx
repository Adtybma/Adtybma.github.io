import { useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export type PortfolioTabId =
  | 'home'
  | 'projects'
  | 'about'
  | 'experience'
  | 'github'
  | 'contact';

interface NavbarProps {
  activeTab: PortfolioTabId;
  onSelectTab: (tab: PortfolioTabId) => void;
}

const navLinks: { label: string; tab: Exclude<PortfolioTabId, 'home' | 'contact'> }[] = [
  { label: 'Projects', tab: 'projects' },
  { label: 'About', tab: 'about' },
  { label: 'Experience', tab: 'experience' },
  { label: 'GitHub', tab: 'github' },
];

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isScrolled = latest > 16;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  // Pointer-reactive hairline sheen along the header
  const pointerX = useMotionValue(-300);
  const smoothPointerX = useSpring(pointerX, { stiffness: 260, damping: 28 });
  const headerSheen = useMotionTemplate`radial-gradient(240px circle at ${smoothPointerX}px 100%, rgba(96, 165, 250, 0.28), transparent 75%)`;

  // Magnetic spring for primary Contact CTA
  const ctaX = useMotionValue(0);
  const ctaY = useMotionValue(0);
  const smoothCtaX = useSpring(ctaX, { stiffness: 320, damping: 20 });
  const smoothCtaY = useSpring(ctaY, { stiffness: 320, damping: 20 });

  const handleHeaderMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
  };

  const handleCtaMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    ctaX.set((e.clientX - (rect.left + rect.width / 2)) * 0.16);
    ctaY.set((e.clientY - (rect.top + rect.height / 2)) * 0.16);
  };

  const resetCta = () => {
    ctaX.set(0);
    ctaY.set(0);
  };

  const handleNavClick = (tab: PortfolioTabId) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleHeaderMove}
      onMouseEnter={() => setHeaderHovered(true)}
      onMouseLeave={() => setHeaderHovered(false)}
      className={`no-print sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-xl ${
        scrolled
          ? 'border-slate-700/70 bg-[#05070D]/92 shadow-lg shadow-black/30'
          : 'border-slate-800/60 bg-[#05070D]/80'
      }`}
    >
      {/* Pointer-following subtle bottom rim glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: headerHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ background: headerSheen }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <motion.button
          type="button"
          onClick={() => handleNavClick('home')}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-base font-bold tracking-tight text-white transition-colors hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {portfolioData.profile.name}
        </motion.button>

        {/* Zone 2: 4 concise single-line text links with gliding hover & active underlines */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredTab(null)}
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeTab === link.tab;
            const isHovered = hoveredTab === link.tab;

            return (
              <motion.button
                key={link.tab}
                type="button"
                onClick={() => handleNavClick(link.tab)}
                onMouseEnter={() => setHoveredTab(link.tab)}
                onFocus={() => setHoveredTab(link.tab)}
                onBlur={() => setHoveredTab(null)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : isHovered
                      ? 'text-slate-100'
                      : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.label}</span>

                {isHovered && !isActive && (
                  <motion.span
                    layoutId="top-nav-hover-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-slate-400/55"
                  />
                )}

                {isActive && (
                  <motion.span
                    layoutId="top-nav-active-line"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action (Contact) + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            onClick={() => handleNavClick('contact')}
            onMouseMove={handleCtaMove}
            onMouseLeave={resetCta}
            style={{ x: smoothCtaX, y: smoothCtaY }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="group hidden items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 md:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Mail
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-rotate-6"
              aria-hidden="true"
            />
            <span>Contact</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-blue-500/50 md:hidden cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-slate-800/80 bg-[#070B16]/95 px-4 py-3 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-wrap gap-2">
              {([{ label: 'Home', tab: 'home' as PortfolioTabId }, ...navLinks]).map(
                (item, index) => (
                  <motion.button
                    key={item.tab}
                    type="button"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.18,
                      delay: index * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleNavClick(item.tab)}
                    className={`min-h-[40px] rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      activeTab === item.tab
                        ? 'bg-blue-600/20 text-blue-300'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                )
              )}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, delay: 0.16 }}
              className="mt-3 border-t border-slate-800/80 pt-3"
            >
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </button>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
