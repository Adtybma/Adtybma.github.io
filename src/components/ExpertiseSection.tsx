import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BrainCircuit,
  Cloud,
  Headset,
  Network,
  Radio,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { portfolioData, type ExpertiseArea } from '../data/portfolio';
import { InteractiveCard } from './InteractiveCard';

const iconMap: Record<ExpertiseArea['iconKey'], typeof Server> = {
  server: Server,
  network: Network,
  cloud: Cloud,
  brain: BrainCircuit,
  smartphone: Smartphone,
  radio: Radio,
  headset: Headset,
  sparkles: Sparkles,
};

export function ExpertiseSection({ embedded = false }: { embedded?: boolean }) {
  const [selectedId, setSelectedId] = useState<string>(portfolioData.expertise[0].id);
  const activeArea =
    portfolioData.expertise.find((item) => item.id === selectedId) ||
    portfolioData.expertise[0];

  const content = (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioData.expertise.map((area, index) => {
          const Icon = iconMap[area.iconKey];
          const isSelected = area.id === selectedId;

          return (
            <InteractiveCard key={area.id} tiltMax={4.5}>
              <button
                type="button"
                onClick={() => setSelectedId(area.id)}
                aria-pressed={isSelected}
                className={`glass-surface flex h-full w-full flex-col justify-between rounded-xl p-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-blue-500/70 bg-[#0B142C]'
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className={`h-4 w-4 ${isSelected ? 'text-blue-300' : 'text-blue-400'}`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] text-slate-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-white">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-2 text-[11px] text-blue-400">
                  {isSelected ? 'Active Focus' : 'Inspect'}
                </p>
              </button>
            </InteractiveCard>
          );
        })}
      </div>

      <div className="glass-surface-elevated mt-4 rounded-xl p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            <h4 className="font-display text-base font-bold text-white">
              {activeArea.title}
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              {activeArea.summary}
            </p>
            <p className="mt-3 text-xs text-blue-400">
              {activeArea.focusAreas.join(' · ')}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );

  if (embedded) return content;

  return (
    <section id="expertise" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">{content}</div>
    </section>
  );
}
