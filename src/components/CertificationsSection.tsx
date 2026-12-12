import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function CertificationsSection({ embedded = false }: { embedded?: boolean }) {
  const content = (
    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
      {portfolioData.certifications.map((item) => (
        <article
          key={item.id}
          className="glass-surface flex flex-col justify-between rounded-xl p-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                {item.domain}
              </span>
              <span className="font-mono text-violet-300">
                {item.status} · {item.year}
              </span>
            </div>
            <h3 className="mt-2 font-display text-sm font-bold text-white">
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs text-blue-400">{item.provider}</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.notes}</p>
          </div>

          {item.credentialUrl && (
            <div className="mt-3 flex items-center justify-end border-t border-slate-800/70 pt-2.5 text-[11px]">
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300"
              >
                <span>Verify</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          )}
        </article>
      ))}
    </div>
  );

  if (embedded) return content;

  return (
    <section id="certifications" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">{content}</div>
    </section>
  );
}
