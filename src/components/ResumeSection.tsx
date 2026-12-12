import { useEffect, useState } from 'react';
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumeSectionProps {
  previewOpen: boolean;
  onOpenPreview: () => void;
  onClosePreview: () => void;
  modalOnly?: boolean;
}

export function ResumeSection({
  previewOpen,
  onOpenPreview,
  onClosePreview,
  modalOnly = false,
}: ResumeSectionProps) {
  const { profile, experience, expertise, projects, techStack, contact } = portfolioData;
  const [viewMode, setViewMode] = useState<'pdf' | 'summary'>('pdf');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewOpen) {
        onClosePreview();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen, onClosePreview]);

  return (
    <section id={modalOnly ? undefined : 'resume'} className={modalOnly ? '' : 'relative py-8 sm:py-10'}>
      {!modalOnly && (
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="glass-surface-elevated overflow-hidden rounded-2xl p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left summary */}
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-blue-400">Curriculum Vitae</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Curriculum Vitae — {profile.fullName}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Preview the original PDF curriculum vitae or download a direct copy covering verified internships, work history, academy programs, and national/international events.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={onOpenPreview}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>Preview CV</span>
                  </button>

                  <a
                    href={profile.cvPath}
                    download={profile.cvDownloadFilename}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0A1020] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-blue-500 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>

              {/* Right compact document sheet preview */}
              <div className="lg:col-span-5">
                <div
                  onClick={onOpenPreview}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onOpenPreview();
                    }
                  }}
                  aria-label="Open original CV preview"
                  className="group rounded-xl border border-slate-700/80 bg-[#070B16] p-5 transition-all duration-150 hover:border-blue-500/60 cursor-pointer"
                >
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span className="font-display text-sm font-bold text-white">
                        {profile.fullName}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-400">PDF · Original</span>
                  </div>

                  <div className="mt-4 space-y-3 text-xs">
                    <div>
                      <p className="font-semibold text-blue-400">Education</p>
                      <p className="mt-0.5 text-slate-300">
                        Narotama University (Informatics Engineering) · SMKN 1 Surabaya
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-blue-400">Verified Experience</p>
                      <p className="mt-0.5 text-slate-300">
                        PT. Disty Teknologi Indonesia · Ministry of Education &amp; Culture · FIFA U-17 · PEPARNAS XVII · FIVB · Formula E · ASEAN COCI
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-blue-400">Academy &amp; Programs</p>
                      <p className="mt-0.5 text-slate-300">
                        Apple Foundation Academy · Google Cloud Arcade · JuaraGCP Season 12
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-800 pt-3 text-xs font-medium text-blue-400 group-hover:text-blue-300">
                    Click to preview original CV PDF
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Original CV Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClosePreview}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#080D1B]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Toolbar */}
            <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#05070D] px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  id="resume-modal-title"
                  className="font-display text-sm font-bold text-white sm:text-base"
                >
                  CV Preview — {profile.fullName}
                </h3>

                <div
                  role="group"
                  aria-label="CV preview mode"
                  className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#080D1B] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('pdf')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === 'pdf'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Original PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('summary')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === 'summary'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Readable Summary
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.cvPath}
                  download={profile.cvDownloadFilename}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a
                  href={profile.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500 hover:text-white whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClosePreview}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white shrink-0 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            {viewMode === 'pdf' ? (
              <div className="flex flex-1 flex-col overflow-hidden bg-slate-950/80">
                <div className="relative h-[68vh] w-full sm:h-[74vh]">
                  <object
                    data={`${profile.cvPath}#view=FitH`}
                    type="application/pdf"
                    aria-label="Original Curriculum Vitae PDF"
                    className="h-full w-full"
                  >
                    <iframe
                      src={`${profile.cvPath}#view=FitH`}
                      title="Original Curriculum Vitae PDF"
                      className="h-full w-full border-0"
                    />
                  </object>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#05070D] px-4 py-2.5 text-xs text-slate-400">
                  <span>
                    Viewing original CV PDF. On mobile browsers without inline PDF support, use Download CV or Open PDF.
                  </span>
                  <button
                    type="button"
                    onClick={() => setViewMode('summary')}
                    className="font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
                  >
                    Switch to Readable Summary
                  </button>
                </div>
              </div>
            ) : (
              <div className="overflow-y-auto bg-slate-950/60 p-4 sm:p-8">
                <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 text-slate-900 shadow-2xl sm:p-10">
                  <header className="border-b border-slate-200 pb-5">
                    <h4 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                      {profile.fullName} ({profile.name})
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-blue-700">
                      {profile.brand}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {profile.location} · Languages: {profile.languages.join(', ')}
                    </p>
                    {(contact.email || contact.linkedinUrl || contact.githubUsername) && (
                      <p className="mt-2 text-xs text-slate-700">
                        {[
                          contact.email,
                          contact.linkedinUrl,
                          contact.githubUsername
                            ? `github.com/${contact.githubUsername}`
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    )}
                  </header>

                  <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700">
                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        Professional Profile
                      </h5>
                      <p className="mt-2">{profile.shortIntro}</p>
                    </section>

                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        Education
                      </h5>
                      <div className="mt-2 space-y-2 text-xs">
                        {portfolioData.education.map((edu) => (
                          <div key={edu.institution} className="flex flex-wrap justify-between gap-2">
                            <p>
                              <span className="font-semibold text-slate-950">{edu.institution}</span> — {edu.program}
                            </p>
                            <span className="font-mono text-slate-600">{edu.period}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        Core Expertise
                      </h5>
                      <p className="mt-2 text-slate-800">
                        {expertise.map((e) => e.title).join(' · ')}
                      </p>
                    </section>

                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        Experience, Internships &amp; Events
                      </h5>
                      <div className="mt-3 space-y-3">
                        {experience.map((exp) => (
                          <div key={exp.id}>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <p className="font-semibold text-slate-950">
                                {exp.organization} — {exp.role}
                              </p>
                              <span className="font-mono text-xs text-slate-600">
                                {exp.period}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        Academy &amp; Certifications
                      </h5>
                      <div className="mt-2 space-y-1.5 text-xs">
                        {portfolioData.certifications.map((cert) => (
                          <p key={cert.id}>
                            <span className="font-semibold text-slate-950">
                              {cert.title} ({cert.year}):
                            </span>{' '}
                            <span className="text-slate-700">{cert.notes}</span>
                          </p>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        ZNTH Digital Initiatives
                      </h5>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {projects.map((p) => (
                          <div key={p.id} className="text-xs">
                            <span className="font-semibold text-slate-950">{p.name}</span>{' '}
                            <span className="text-slate-500">({p.status ?? p.category})</span> —{' '}
                            <span className="text-slate-600">{p.tagline}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h5 className="font-display text-xs font-bold tracking-wider text-slate-950 uppercase">
                        Verified Capabilities &amp; Tools
                      </h5>
                      <div className="mt-2 space-y-1.5 text-xs">
                        {techStack.map((cat) => (
                          <p key={cat.id}>
                            <span className="font-semibold text-slate-950">
                              {cat.title}:
                            </span>{' '}
                            <span className="text-slate-700">
                              {cat.items.map((i) => i.name).join(', ')}
                            </span>
                          </p>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
