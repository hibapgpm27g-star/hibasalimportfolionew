import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Linkedin, Mail, Youtube } from 'lucide-react';
import { site } from '../data/site';
import { MarqueeTicker } from './MarqueeTicker';
import { track } from '../utils/analytics';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print mt-16">
      <MarqueeTicker />

      <div className="bg-[#120D16] text-[#FAF6F0] dark:bg-[#1A1324] border-t-[3px] border-[#120D16] dark:border-[#FF1777]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <Link
                to="/"
                className="font-display text-4xl sm:text-5xl text-[#FF1777] inline-block mb-3"
              >
                HIBA.
              </Link>
              <p className="font-serif-accent italic text-xl sm:text-2xl text-[#FAF6F0]">
                {site.tagline}{' '}
                <span className="text-[#D4FF1E] not-italic font-sans font-bold text-base">
                  — {site.supportingLines[0]}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/resume"
                className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-4 py-2 text-xs font-mono-label font-bold uppercase"
              >
                Resume
              </Link>
              <Link
                to="/contact"
                className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-4 py-2 text-xs font-mono-label font-bold uppercase"
              >
                Let’s talk
              </Link>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2 text-xs font-mono-label font-bold uppercase inline-flex items-center gap-1.5"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Top</span>
              </button>
            </div>
          </div>

          <div className="h-[2px] w-full bg-[#FAF6F0]/15" />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-[#FAF6F0]/85">
              <span className="font-bold text-[#FF1777]">{site.footerNote}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span>© {new Date().getFullYear()} {site.brandName}</span>
            </div>

            <div className="flex items-center gap-3">
              {site.contact.email && (
                <a
                  href={`mailto:${site.contact.email}`}
                  onClick={() => track('footer_contact_email')}
                  aria-label="Email Hiba"
                  className="w-10 h-10 rounded-md border-2 border-[#FAF6F0]/40 hover:border-[#FF1777] hover:bg-[#FF1777] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {site.contact.linkedin.startsWith('http') && (
                <a
                  href={site.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('footer_contact_linkedin')}
                  aria-label="Hiba on LinkedIn"
                  className="w-10 h-10 rounded-md border-2 border-[#FAF6F0]/40 hover:border-[#FF1777] hover:bg-[#FF1777] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {site.contact.instagram.startsWith('http') && (
                <a
                  href={site.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('footer_contact_instagram')}
                  aria-label="Hiba on Instagram"
                  className="w-10 h-10 rounded-md border-2 border-[#FAF6F0]/40 hover:border-[#FF1777] hover:bg-[#FF1777] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {site.contact.youtube.startsWith('http') && (
                <a
                  href={site.contact.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('footer_contact_youtube')}
                  aria-label="Hiba on YouTube"
                  className="w-10 h-10 rounded-md border-2 border-[#FAF6F0]/40 hover:border-[#FF1777] hover:bg-[#FF1777] flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {!site.contact.email && (
                <Link
                  to="/contact"
                  onClick={() => track('footer_contact_email')}
                  aria-label="Contact Hiba"
                  className="w-10 h-10 rounded-md border-2 border-[#FAF6F0]/40 hover:border-[#FF1777] hover:bg-[#FF1777] flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
