import { portfolioData } from '../data/portfolio';

export function TechStackSection({ embedded = false }: { embedded?: boolean }) {
  const content = (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {portfolioData.techStack.map((category) => (
        <div key={category.id} className="glass-surface rounded-xl p-5">
          <h3 className="font-display text-sm font-bold text-white">
            {category.title}
          </h3>
          <div className="mt-3 divide-y divide-slate-800/70 border-t border-slate-800/70">
            {category.items.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center justify-between gap-3 py-2 text-xs"
              >
                <span className="font-medium text-slate-200">{tech.name}</span>
                <span className="text-slate-400">{tech.role}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  if (embedded) return content;

  return (
    <section id="tech-stack" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">{content}</div>
    </section>
  );
}
