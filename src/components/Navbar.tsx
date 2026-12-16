import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Brain, Download, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { ConfettiBurst } from './ConfettiBurst';
import { HiringQuizModal } from './HiringQuizModal';
import { site } from '../data/site';
import { track } from '../utils/analytics';

const NAV_LINKS = [
  { to: '/about', label: 'About' },
  { to: '/toolkit', label: 'Toolkit' },
  { to: '/projects', label: 'Projects' },
  { to: '/teardown', label: 'Teardown Lab' },
  { to: '/awards', label: 'Awards' },
  { to: '/sticker-board', label: 'Sticker Board' },
  { to: '/blog', label: 'Hot Takes' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { isDark, toggleTheme, modeLabel } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [easterToast, setEasterToast] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleLogoClick = () => {
    const next = logoClicks + 1;
    if (next >= 5) {
      setLogoClicks(0);
      setConfettiTrigger((c) => c + 1);
      setEasterToast(true);
      track('confetti_easter_egg');
      setTimeout(() => setEasterToast(false), 3200);
    } else {
      setLogoClicks(next);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#D4FF1E] focus:text-[#120D16] focus:font-bold focus:rounded-md focus:border-2 focus:border-[#120D16]"
      >
        Skip to content
      </a>

      <ConfettiBurst triggerCount={confettiTrigger} />

      {easterToast && (
        <div
          role="status"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[90] px-5 py-2.5 bg-[#D4FF1E] text-[#120D16] border-[3px] border-[#120D16] shadow-[4px_4px_0px_#FF1777] rounded-md font-mono-label text-xs font-bold uppercase tracking-wider"
        >
          🎉 Plot twist unlocked: 5x Hiba energy!
        </div>
      )}

      <header className="sticky top-0 z-50 w-full bg-[#FAF6F0]/95 dark:bg-[#0E0A14]/95 backdrop-blur-md border-b-[3px] border-[#120D16] dark:border-[#FF1777] no-print">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-5 h-16 md:h-[72px] flex items-center justify-between gap-2.5">
          {/* Logo */}
          <Link
            to="/"
            onClick={handleLogoClick}
            title="Hiba — click 5 times for a surprise"
            className="font-display text-2xl md:text-3xl tracking-tight text-[#120D16] dark:text-[#FAF6F0] hover:text-[#FF1777] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <span>Hiba</span>
            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-[#FF1777] border-2 border-[#120D16] dark:border-[#FAF6F0]" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1 text-xs font-bold"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 px-2 py-1 rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#FF1777] text-[#FAF6F0] border-2 border-[#120D16] dark:border-[#FAF6F0]'
                      : 'text-[#120D16] dark:text-[#FAF6F0] hover:text-[#FF1777] dark:hover:text-[#D4FF1E]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setQuizOpen(true);
                track('nav_quiz_click');
              }}
              className="group hidden md:inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#6600FF] text-[#FAF6F0] shadow-[3px_3px_0px_#120D16] dark:shadow-[3px_3px_0px_#D4FF1E] hover:bg-[#D4FF1E] hover:text-[#120D16] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Brain className="w-3.5 h-3.5 text-[#D4FF1E] group-hover:text-[#120D16] shrink-0" aria-hidden="true" />
              <span>Which Hiba are you hiring?</span>
            </button>

            <a
              href={
                site.contact.resumePath ||
                '/assets/aistudio/P2622027-GLIMG_00915625.pdf'
              }
              download="Hiba_Salim_Resume.pdf"
              onClick={() => track('resume_download', { source: 'header' })}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#D4FF1E] text-[#120D16] shadow-[3px_3px_0px_#120D16] dark:shadow-[3px_3px_0px_#FF1777] hover:bg-[#FAF6F0] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Download My Resume</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch theme, currently ${modeLabel}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono-label font-bold uppercase tracking-wider rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16] dark:hover:bg-[#FF1777] dark:hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {isDark ? (
                <Moon className="w-3.5 h-3.5 text-[#D4FF1E]" aria-hidden="true" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-[#FF1777]" aria-hidden="true" />
              )}
              <span className="hidden 2xl:inline">{modeLabel}</span>
            </button>

            <Link
              to="/contact"
              onClick={() => track('nav_hire_me_click')}
              className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-3.5 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 min-h-[40px]"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Hire me</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#D4FF1E] text-[#120D16] shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Pink Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[100] bg-[#FF1777] text-[#FAF6F0] flex flex-col justify-between p-6 overflow-y-auto no-print"
        >
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="font-display text-3xl text-[#FAF6F0]"
            >
              Hiba
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-12 h-12 rounded-md bg-[#FAF6F0] text-[#120D16] border-[3px] border-[#120D16] shadow-[4px_4px_0px_#120D16] flex items-center justify-center"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-8 flex flex-col gap-3" aria-label="Mobile links">
            <NavLink
              to="/"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-display text-3xl sm:text-4xl uppercase tracking-tight py-1 ${
                  isActive ? 'text-[#D4FF1E] underline decoration-4' : 'text-[#FAF6F0]'
                }`
              }
            >
              Home
            </NavLink>
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `font-display text-3xl sm:text-4xl uppercase tracking-tight py-1 ${
                    isActive ? 'text-[#D4FF1E] underline decoration-4' : 'text-[#FAF6F0]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/resume"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-display text-3xl sm:text-4xl uppercase tracking-tight py-1 ${
                  isActive ? 'text-[#D4FF1E] underline decoration-4' : 'text-[#FAF6F0]'
                }`
              }
            >
              Resume
            </NavLink>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-[#120D16]/30">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setQuizOpen(true);
                track('nav_quiz_click', { source: 'mobile_menu' });
              }}
              className="brutal-btn bg-[#6600FF] text-[#FAF6F0] px-4 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Brain className="w-3.5 h-3.5 text-[#D4FF1E]" aria-hidden="true" />
              <span>Which Hiba are you hiring?</span>
            </button>
            <a
              href={
                site.contact.resumePath ||
                '/assets/aistudio/P2622027-GLIMG_00915625.pdf'
              }
              download="Hiba_Salim_Resume.pdf"
              onClick={() => {
                setMobileOpen(false);
                track('resume_download', { source: 'mobile_menu' });
              }}
              className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-4 py-2.5 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download My Resume</span>
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-4 py-2.5 text-xs font-mono-label font-bold uppercase"
            >
              {modeLabel}
            </button>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold"
            >
              Hire me →
            </Link>
          </div>
        </div>
      )}

      <HiringQuizModal open={quizOpen} onClose={() => setQuizOpen(false)} />
    </>
  );
}
