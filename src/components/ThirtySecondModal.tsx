import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, ExternalLink, Linkedin, Mail, Phone, X, Zap } from 'lucide-react';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { awards } from '../data/awards';
import { track } from '../utils/analytics';

export function ThirtySecondModal() {
  const [open, setOpen] = useState(false);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const featuredAwards = awards.filter((a) => a.featured).slice(0, 3);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleOpen = () => {
    setOpen(true);
    track('thirty_second_version_opened');
  };

  return (
    <>
      {/* Floating gently wobbling corner button */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open 30-second version summary"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 animate-wobble brutal-btn bg-[#FF1777] text-[#FAF6F0] px-4 py-2.5 sm:px-5 sm:py-3 font-mono-label text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 no-print"
      >
        <Zap className="w-4 h-4 fill-[#D4FF1E] text-[#D4FF1E]" aria-hidden="true" />
        <span>30-Second Version</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="thirty-sec-title"
          className="fixed inset-0 z-[100] bg-[#120D16]/80 backdrop-blur-sm flex items-center justify-center p-4 no-print"
          onClick={() => setOpen(false)}
        >
          <div
            className="brutal-card bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="font-mono-label text-xs uppercase tracking-widest text-[#FF1777] font-bold">
                  Executive Summary
                </span>
                <h2
                  id="thirty-sec-title"
                  className="font-display text-2xl sm:text-3xl uppercase leading-tight mt-1"
                >
                  In a hurry? Here’s the quick version
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close quick summary"
                className="w-10 h-10 rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#D4FF1E] text-[#120D16] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 rounded-md bg-[#B2ECEE] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] border-2 border-[#120D16] dark:border-[#FF1777] mb-6">
              <p className="font-display text-lg uppercase text-[#120D16] dark:text-[#D4FF1E]">
                {site.tagline}
              </p>
              <p className="text-sm mt-1 opacity-95">{site.heroIntro}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              {/* Top 3 Featured Projects */}
              <div>
                <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest mb-3 text-[#6600FF] dark:text-[#D4FF1E]">
                  Top Featured Projects
                </h3>
                {featuredProjects.length === 0 ? (
                  <p className="text-sm opacity-75 italic">Coming soon</p>
                ) : (
                  <ul className="space-y-2.5">
                    {featuredProjects.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to={`/projects/${p.slug}`}
                          onClick={() => setOpen(false)}
                          className="block p-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16] dark:hover:bg-[#D4FF1E] dark:hover:text-[#120D16] transition-colors"
                        >
                          <div className="font-bold text-sm">{p.title}</div>
                          <div className="text-xs opacity-75 mt-0.5">
                            {p.type} · {p.year}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Top 3 Featured Awards */}
              <div>
                <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest mb-3 text-[#FF1777]">
                  Top Featured Awards
                </h3>
                {featuredAwards.length === 0 ? (
                  <p className="text-sm opacity-75 italic">Coming soon</p>
                ) : (
                  <ul className="space-y-2.5">
                    {featuredAwards.map((a) => (
                      <li key={a.slug}>
                        <Link
                          to={`/awards/${a.slug}`}
                          onClick={() => setOpen(false)}
                          className="block p-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16] dark:hover:bg-[#D4FF1E] dark:hover:text-[#120D16] transition-colors"
                        >
                          <div className="font-bold text-sm">
                            {a.emoji} {a.title}
                          </div>
                          <div className="text-xs opacity-75 mt-0.5">
                            {a.issuer} · {a.result}
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Download Resume + Direct Contact Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#120D16]/15 dark:border-[#FAF6F0]/15">
              <div className="flex flex-wrap items-center gap-2">
                {site.contact.resumePath ? (
                  <a
                    href={site.contact.resumePath}
                    download="Hiba_Salim_Resume.pdf"
                    onClick={() => track('resume_download', { source: '30s_modal' })}
                    className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <Link
                    to="/resume"
                    onClick={() => {
                      setOpen(false);
                      track('resume_download', { source: '30s_modal' });
                    }}
                    className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download Resume</span>
                  </Link>
                )}
                <Link
                  to="/resume"
                  onClick={() => setOpen(false)}
                  className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-4 py-2 text-xs font-bold"
                >
                  View Resume Page
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-mono-label">
                {site.contact.phone && (
                  <a
                    href={`tel:${site.contact.phone}`}
                    onClick={() => track('contact_phone_click', { source: '30s_modal' })}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] hover:bg-[#B2ECEE] hover:text-[#120D16]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                )}
                {site.contact.email ? (
                  <a
                    href={`mailto:${site.contact.email}`}
                    onClick={() => track('contact_email_click', { source: '30s_modal' })}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] hover:bg-[#D4FF1E] hover:text-[#120D16]"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] hover:bg-[#D4FF1E] hover:text-[#120D16]"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Contact</span>
                  </Link>
                )}
                {site.contact.linkedin.startsWith('http') && (
                  <a
                    href={site.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track('contact_linkedin_click', { source: '30s_modal' })}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] hover:bg-[#FF1777] hover:text-[#FAF6F0]"
                  >
                    <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
