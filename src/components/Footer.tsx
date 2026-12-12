import { useState, type MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { Moon } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { type PortfolioTabId } from './Navbar';

interface FooterProps {
  activeTab: PortfolioTabId;
  onSelectTab: (tab: PortfolioTabId) => void;
  onEnterSleep?: () => void;
}

const footerItems: { label: string; tab: PortfolioTabId }[] = [
  { label: 'Home', tab: 'home' },
  { label: 'Projects', tab: 'projects' },
  { label: 'About', tab: 'about' },
  { label: 'Experience', tab: 'experience' },
  { label: 'GitHub', tab: 'github' },
  { label: 'Contact', tab: 'contact' },
];

export function Footer({ activeTab, onSelectTab, onEnterSleep }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [footerHovered, setFooterHovered] = useState(false);

  const pointerX = useMotionValue(-300);
  const smoothPointerX = useSpring(pointerX, { stiffness: 260, damping: 28 });
  const footerSheen = useMotionTemplate`radial-gradient(240px circle at ${smoothPointerX}px 0%, rgba(96, 165, 250, 0.24), transparent 75%)`;

  const handleFooterMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - rect.left);
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleFooterMove}
      onMouseEnter={() => setFooterHovered(true)}
      onMouseLeave={() => setFooterHovered(false)}
      className="no-print relative border-t border-slate-800/60 bg-[#05070D] py-6"
    >
      {/* Pointer-following subtle top rim glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: footerHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ background: footerSheen }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <p className="text-xs text-slate-500">
          <span className="font-display font-semibold text-slate-300">
            {portfolioData.profile.name}
          </span>{' '}
          · {portfolioData.profile.brand} · &copy; {currentYear}
        </p>

        <nav
          aria-label="Footer Navigation"
          onMouseLeave={() => setHoveredItem(null)}
          className="flex flex-wrap items-center gap-5 text-xs text-slate-400"
        >
          {footerItems.map((item) => {
            const isActive = activeTab === item.tab;
            const isHovered = hoveredItem === item.tab;

            return (
              <motion.button
                key={item.tab}
                type="button"
                onClick={() => onSelectTab(item.tab)}
                onMouseEnter={() => setHoveredItem(item.tab)}
                onFocus={() => setHoveredItem(item.tab)}
                onBlur={() => setHoveredItem(null)}
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'font-medium text-white'
                    : isHovered
                      ? 'text-slate-100'
                      : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>{item.label}</span>

                {isHovered && !isActive && (
                  <motion.span
                    layoutId="footer-nav-hover-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-slate-400/55"
                  />
                )}

                {isActive && (
                  <motion.span
                    layoutId="footer-nav-active-line"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                  />
                )}
              </motion.button>
            );
          })}

          {onEnterSleep && (
            <motion.button
              type="button"
              onClick={onEnterSleep}
              onMouseEnter={() => setHoveredItem('sleep')}
              onFocus={() => setHoveredItem('sleep')}
              onBlur={() => setHoveredItem(null)}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Enter sleep mode"
              className="group relative inline-flex items-center gap-1.5 py-1 text-slate-400 transition-colors hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Moon
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>Sleep</span>

              {hoveredItem === 'sleep' && (
                <motion.span
                  layoutId="footer-nav-hover-line"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-blue-400/70"
                />
              )}
            </motion.button>
          )}
        </nav>
      </div>
    </motion.footer>
  );
}
