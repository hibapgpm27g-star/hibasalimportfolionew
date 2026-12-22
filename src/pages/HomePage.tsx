import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  Check,
  Download,
  ExternalLink,
  Flame,
  Sparkles,
  Sticker,
} from 'lucide-react';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { teardowns } from '../data/teardowns';
import { awards, leadershipRoles } from '../data/awards';
import { buildStickerBoard } from '../data/stickers';
import { blogPosts } from '../data/blog';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { CountUp } from '../components/CountUp';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { ScrollReveal } from '../components/ScrollReveal';
import { HiringQuizModal } from '../components/HiringQuizModal';
import {
  ArticleReaderModal,
  ThinkingArticle,
} from '../components/ArticleReaderModal';
import { ErrorBoundary } from '../components/ErrorBoundary';

let hasPlayedIntroInMemory = false;

const FUNNEL_STAGES = [
  { id: 'awareness', label: 'AWARENESS' },
  { id: 'interest', label: 'INTEREST' },
  { id: 'desire', label: 'DESIRE' },
  { id: 'action', label: 'ACTION' },
];

export function HomePage() {
  usePageMeta({
    title: 'Aesthetic Eye. Strategic Mind.',
    description: site.seo.defaultDescription,
    path: '/',
  });

  const [introVisible, setIntroVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || hasPlayedIntroInMemory) return false;
    return true;
  });
  const [introFrame, setIntroFrame] = useState(0);
  const [quizOpen, setQuizOpen] = useState(false);
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(null);
  const [activeFunnel, setActiveFunnel] = useState('awareness');

  // 1.5s first-load stop-motion photo intro
  useEffect(() => {
    if (!introVisible) return;
    hasPlayedIntroInMemory = true;
    const frameInterval = setInterval(() => {
      setIntroFrame((f) => (f + 1) % site.heroPhotos.length);
    }, 240);
    const doneTimer = setTimeout(() => {
      setIntroVisible(false);
    }, 1500);

    return () => {
      clearInterval(frameInterval);
      clearTimeout(doneTimer);
    };
  }, [introVisible]);

  // Funnel progress scroll spy
  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      for (let i = FUNNEL_STAGES.length - 1; i >= 0; i--) {
        const el = document.getElementById(FUNNEL_STAGES[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActiveFunnel(FUNNEL_STAGES[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const featuredProjects = projects;
  const featuredTeardowns = teardowns;
  const featuredAwards = awards;
  const latestPosts = blogPosts as ThinkingArticle[];
  const previewStickers = useMemo(
    () => buildStickerBoard(awards, 0, false).slice(0, 6),
    []
  );

  const hasResumeFile =
    Boolean(site.contact.resumePath) && !site.contact.resumePath.includes('[[');

  return (
    <div className="relative">
      {/* 1.5s Stop-Motion Intro Overlay (first load only) */}
      {introVisible && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[120] bg-[#FF1777] flex flex-col items-center justify-center p-6 text-[#FAF6F0]"
        >
          <div className="brutal-card bg-[#FAF6F0] p-3 w-64 sm:w-72 -rotate-2">
            <MediaPlaceholder
              src={site.heroPhotos[introFrame]?.src}
              alt={site.heroPhotos[introFrame]?.caption || 'Hiba stop motion'}
              label={site.heroPhotos[introFrame]?.label}
              sublabel={site.heroPhotos[introFrame]?.caption}
              color={site.heroPhotos[introFrame]?.color}
              textColor={site.heroPhotos[introFrame]?.textColor}
              objectPosition={site.heroPhotos[introFrame]?.objectPosition}
              eager
              aspectClass="aspect-[3/4]"
            />
          </div>
          <p className="font-display text-2xl sm:text-3xl uppercase mt-6 tracking-tight">
            Hiba — Loading the brief...
          </p>
          <button
            type="button"
            onClick={() => setIntroVisible(false)}
            className="mt-4 font-mono-label text-xs uppercase underline"
          >
            Skip intro
          </button>
        </div>
      )}

      {/* Funnel-style Side Progress Bar */}
      <aside
        aria-label="Portfolio funnel scroll progress"
        className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col gap-2 brutal-card-sm bg-[#FAF6F0]/95 dark:bg-[#1A1324]/95 text-[#120D16] dark:text-[#FAF6F0] p-3 no-print"
      >
        <span className="font-mono-label text-[10px] font-bold uppercase tracking-widest text-[#FF1777] mb-1">
          Funnel
        </span>
        {FUNNEL_STAGES.map((stage, idx) => {
          const isActive = activeFunnel === stage.id;
          return (
            <a
              key={stage.id}
              href={`#${stage.id}`}
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById(stage.id)
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`font-mono-label text-[11px] font-bold px-2.5 py-1.5 rounded-md border-2 transition-colors flex items-center gap-2 ${
                isActive
                  ? 'bg-[#FF1777] text-[#FAF6F0] border-[#120D16] dark:border-[#FAF6F0]'
                  : 'bg-transparent border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <span>0{idx + 1}</span>
              <span>{stage.label}</span>
            </a>
          );
        })}
      </aside>

      {/* ================= 01 / AWARENESS: HERO ================= */}
      <section
        id="awareness"
        className="bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-10 pb-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-md bg-[#D4FF1E] text-[#120D16] border-2 border-[#120D16]">
                <span>01 / MBA (PGPM) · EX-PRODUCT DESIGNER</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl xl:text-[68px] uppercase leading-[0.95] text-balance">
                <span className="block">AESTHETIC EYE.</span>
                <span className="inline-block bg-[#FF1777] text-[#FAF6F0] px-3 py-1 mt-2 border-[3px] border-[#120D16] dark:border-[#FAF6F0] shadow-[6px_6px_0px_#120D16] dark:shadow-[6px_6px_0px_#D4FF1E] -rotate-1 rounded-md">
                  STRATEGIC MIND.
                </span>
              </h1>

              <p className="font-serif-accent italic text-xl sm:text-2xl">
                <span className="marker-highlight">{site.supportingLines[0]}</span>{' '}
                <span className="opacity-85 text-lg not-italic font-sans font-medium">
                  · {site.supportingLines[1]}
                </span>
              </p>

              <p className="text-base sm:text-lg leading-relaxed max-w-2xl opacity-90">
                {site.heroIntro}
              </p>

              <div className="font-mono-label text-xs uppercase tracking-wider font-bold text-[#6600FF] dark:text-[#D4FF1E]">
                Open to: Marketing · Market Analytics · Consulting · Sales · Brand · Product Management · Growth · Ops · Strategy
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/projects"
                  onClick={() => track('hero_show_proof_click')}
                  className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-6 py-3.5 text-base font-bold inline-flex items-center gap-2"
                >
                  <span>Show me the proof</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  onClick={() => track('hero_about_click')}
                  className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3.5 text-base font-bold inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
                  <span>Meet Designer &amp; Management Hiba</span>
                </Link>
              </div>
            </div>

            {/* Right Visual: Looping Photo Conveyor + Sticky Note */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-lg border-[3px] border-[#120D16] dark:border-[#FF1777] bg-[#6600FF] dark:bg-[#1A1324] shadow-[8px_8px_0px_#FF1777] dark:shadow-[8px_8px_0px_#D4FF1E] p-5 overflow-hidden conveyor-wrapper">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-label text-[11px] font-bold uppercase tracking-widest bg-[#D4FF1E] text-[#120D16] px-2.5 py-1 rounded-sm border-2 border-[#120D16]">
                    Hover to pause · Reel
                  </span>
                  <span className="font-mono-label text-[11px] font-bold uppercase text-[#FAF6F0]">
                    {site.heroPhotos.length} Frames
                  </span>
                </div>

                {/* Infinite looping polaroid conveyor */}
                <div className="overflow-hidden py-3">
                  <div className="animate-conveyor gap-5 items-center">
                    {[...site.heroPhotos, ...site.heroPhotos].map((photo, idx) => (
                      <div
                        key={`${photo.id}-${idx}`}
                        style={{ transform: `rotate(${photo.tilt})` }}
                        className="w-48 sm:w-52 shrink-0 bg-[#FAF6F0] text-[#120D16] p-2.5 pb-4 rounded-md border-[3px] border-[#120D16] shadow-[5px_5px_0px_#FF1777] transition-transform hover:scale-105 hover:rotate-0"
                      >
                        <MediaPlaceholder
                          src={photo.src}
                          alt={photo.caption}
                          label={photo.label}
                          sublabel={photo.caption}
                          color={photo.color}
                          textColor={photo.textColor}
                          objectPosition={photo.objectPosition}
                          eager
                          aspectClass="aspect-[3/4]"
                          className="rounded-sm border-2 border-[#120D16]"
                        />
                        <p className="font-mono-label text-[11px] font-bold uppercase mt-2.5 text-center truncate">
                          {photo.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Acid Lime / Aqua sticky-note card */}
                <div className="mt-4 sm:ml-auto sm:max-w-[300px] bg-[#B2ECEE] text-[#120D16] p-4 rounded-md border-[3px] border-[#120D16] shadow-[5px_5px_0px_#120D16] rotate-1">
                  <div className="font-mono-label text-[10px] font-bold uppercase tracking-widest text-[#FF1777] mb-1">
                    Field Note
                  </div>
                  <p className="font-bold text-sm leading-snug">
                    {site.heroStickyNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Hero Stats Strip (Count-up + Flip on Hover) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {site.heroStats.map((stat) => (
              <div
                key={stat.id}
                tabIndex={0}
                className="group perspective cursor-default"
              >
                <div
                  style={{
                    backgroundColor: stat.bg,
                    color: stat.textColor || '#120D16',
                  }}
                  className="brutal-card p-5 min-h-[128px] flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Default front view */}
                  <div className="transition-opacity duration-200 group-hover:opacity-0 group-focus:opacity-0">
                    <div className="font-display text-3xl sm:text-4xl">
                      {stat.numericTarget !== null ? (
                        <CountUp
                          target={stat.numericTarget}
                          suffix={stat.suffix}
                        />
                      ) : (
                        stat.value
                      )}
                    </div>
                    <div className="font-bold text-sm mt-1">{stat.label}</div>
                    <div className="font-mono-label text-[10px] uppercase tracking-wider opacity-80 mt-2">
                      Hover for story →
                    </div>
                  </div>

                  {/* Hover reveal story */}
                  <div className="absolute inset-0 p-5 bg-[#120D16] text-[#FAF6F0] opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200 flex flex-col justify-center">
                    <div className="font-mono-label text-[10px] uppercase tracking-widest text-[#D4FF1E] mb-1">
                      The Receipt
                    </div>
                    <p className="text-sm font-medium leading-snug">
                      {stat.story}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 02 / INTEREST: FEATURED PROJECTS (CASE FILES) ================= */}
      <section
        id="interest"
        className="border-b-[3px] border-[#120D16] dark:border-[#FF1777]"
      >
        <div className="py-16 max-w-[1320px] mx-auto px-4 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                  02 / CASE FILES
                </span>
                <h2 className="font-display text-3xl sm:text-5xl uppercase mt-1">
                  Management Case Files
                </h2>
              </div>
              <Link
                to="/projects"
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>See all {projects.length} cases</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <ErrorBoundary>
              {featuredProjects.length === 0 ? (
                <div className="brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-8 text-center">
                  <p className="font-bold">Projects coming soon.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProjects.map((proj, idx) => {
                    const p = proj as typeof proj & {
                      subject?: string;
                      linkLabel?: string;
                      reportPdf?: string;
                      thumbnailFit?: 'cover' | 'contain';
                      thumbnailObjectPosition?: string;
                    };
                    return (
                      <article
                        key={p.slug}
                        className="group brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden flex flex-col hover:-rotate-1"
                      >
                        <Link
                          to={`/projects/${p.slug}`}
                          onClick={() =>
                            track('project_card_click', { slug: p.slug, from: 'home' })
                          }
                          className="flex-1 flex flex-col"
                        >
                          <div className="overflow-hidden border-b-[3px] border-[#120D16] dark:border-[#FF1777]">
                            <div className="transition-transform duration-300 group-hover:scale-105">
                              <MediaPlaceholder
                                src={p.thumbnail}
                                alt={p.title}
                                label={p.subject || p.type}
                                sublabel={p.title}
                                color={p.accentColor || '#FF1777'}
                                textColor="#FAF6F0"
                                fit={p.thumbnailFit || 'cover'}
                                objectPosition={p.thumbnailObjectPosition}
                                eager={idx < 3}
                                aspectClass="aspect-[4/3]"
                              />
                            </div>
                          </div>
                          <div className="p-5 pb-3 flex-1 flex flex-col justify-between gap-2">
                            <div>
                              <div className="font-mono-label text-[11px] font-bold uppercase text-[#FF1777] mb-1">
                                {p.subject || p.type} · {p.year}
                              </div>
                              <h3 className="font-bold text-lg leading-snug">
                                {p.title}
                              </h3>
                              <p className="text-sm opacity-80 mt-2 line-clamp-2">
                                {p.oneLiner}
                              </p>
                            </div>
                          </div>
                        </Link>

                        <div className="px-5 py-3.5 border-t-2 border-[#120D16]/15 dark:border-[#FAF6F0]/15 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {p.link && (
                              <a
                                href={p.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#D4FF1E] text-[#120D16] font-mono-label text-[11px] font-bold uppercase hover:bg-[#FF1777] hover:text-[#FAF6F0] transition-colors"
                              >
                                <span>{p.linkLabel || 'Open link'}</span>
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                            {p.reportPdf && p.reportPdf !== p.link && (
                              <a
                                href={p.reportPdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#B2ECEE] text-[#120D16] font-mono-label text-[11px] font-bold uppercase hover:bg-[#D4FF1E] transition-colors"
                              >
                                <span>PDF</span>
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                          <Link
                            to={`/projects/${p.slug}`}
                            onClick={() =>
                              track('project_card_click', { slug: p.slug, from: 'home_footer' })
                            }
                            className="font-mono-label text-xs font-bold text-[#FF1777] hover:underline"
                          >
                            View case →
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </ErrorBoundary>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= 03 / WHY HIRE ME + QUIZ ================= */}
      <section className="bg-[#B2ECEE] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Ad-style Why Hire Me Teaser */}
              <div className="lg:col-span-7 brutal-card bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] p-7 sm:p-9 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                      03 / WHY HIRE ME
                    </span>
                    <Link
                      to="/about"
                      className="font-mono-label text-xs font-bold uppercase underline hover:text-[#FF1777]"
                    >
                      See all →
                    </Link>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl uppercase leading-tight">
                    {site.about.whyHireMe.headline}
                  </h2>

                  <p className="text-base sm:text-lg font-medium leading-relaxed">
                    {site.about.whyHireMe.usp}
                  </p>

                  <p className="text-sm opacity-85">
                    {site.about.whyHireMe.targetEmployer}
                  </p>

                  <p className="text-sm font-bold text-[#6600FF] dark:text-[#D4FF1E]">
                    Promise: {site.about.whyHireMe.promise}
                  </p>

                  {/* What you get with me list */}
                  <div className="pt-1">
                    <div className="font-mono-label text-[11px] font-bold uppercase tracking-widest text-[#FF1777] mb-2">
                      What you get with me
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {site.about.whyHireMe.whatYouGet.map((item) => (
                        <li
                          key={item.title}
                          className="p-3 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#1A1324]"
                        >
                          <div className="font-bold text-xs sm:text-sm inline-flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#FF1777] shrink-0" aria-hidden="true" />
                            <span>{item.title}</span>
                          </div>
                          <p className="text-[11px] opacity-80 mt-1 leading-snug">
                            {item.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Three proof-point chips linking to projects/awards */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {site.about.whyHireMe.proofPoints.map((pt) => (
                      <Link
                        key={pt.label}
                        to={pt.to}
                        className="font-mono-label text-[11px] font-bold uppercase px-3 py-1.5 rounded-sm border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#B2ECEE] text-[#120D16] hover:bg-[#D4FF1E] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{pt.label}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/about"
                    className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                  >
                    <span>Meet Designer Hiba &amp; Management Hiba</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/projects"
                    className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                  >
                    <span>See the proof</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  {hasResumeFile ? (
                    <a
                      href={site.contact.resumePath}
                      download="Hiba_Salim_Resume.pdf"
                      onClick={() => track('resume_download', { source: 'why_hire_me' })}
                      className="brutal-btn bg-[#FF5A1F] text-[#FAF6F0] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download resume</span>
                    </a>
                  ) : (
                    <Link
                      to="/resume"
                      onClick={() => track('resume_download', { source: 'why_hire_me' })}
                      className="brutal-btn bg-[#FF5A1F] text-[#FAF6F0] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Download resume</span>
                    </Link>
                  )}
                </div>
              </div>

              {/* Which Hiba Are You Hiring Quiz Card */}
              <div className="lg:col-span-5 brutal-card bg-[#6600FF] text-[#FAF6F0] p-7 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 font-mono-label text-xs font-bold uppercase tracking-widest text-[#D4FF1E] mb-2">
                      <Brain className="w-4 h-4" aria-hidden="true" />
                      <span>3-Question Matchmaker</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight mb-2.5">
                      Which Hiba are you hiring?
                    </h2>
                    <p className="text-sm sm:text-base opacity-95 leading-relaxed">
                      Marketing, Market Analytics, Consulting, Sales, Brand, Product,
                      Growth, or Operations? Answer 3 quick prompts and I’ll pull
                      the exact projects I did for your team.
                    </p>
                  </div>

                  {/* 4 Matchmaker Tracks Preview */}
                  <div className="rounded-md border-2 border-dashed border-[#FAF6F0]/45 bg-[#120D16]/25 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono-label text-[10px] font-bold uppercase tracking-widest text-[#D4FF1E]">
                      <span>4 Tracks Matched</span>
                      <span className="text-[#FAF6F0]/80">~20 Secs</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        {
                          num: '01',
                          title: 'Brand & Product',
                          desc: 'Positioning & GTM story',
                          dot: 'bg-[#FF1777]',
                        },
                        {
                          num: '02',
                          title: 'PM & Growth',
                          desc: 'Roadmaps & UX loops',
                          dot: 'bg-[#D4FF1E]',
                        },
                        {
                          num: '03',
                          title: 'Consulting',
                          desc: 'MECE sizing & pricing',
                          dot: 'bg-[#B2ECEE]',
                        },
                        {
                          num: '04',
                          title: 'Analytics & Ops',
                          desc: 'Models, margins & flow',
                          dot: 'bg-[#FF5A1F]',
                        },
                      ].map((item) => (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => {
                            setQuizOpen(true);
                            track('quiz_track_preview_click', { track: item.title });
                          }}
                          className="text-left p-2.5 rounded-sm border-2 border-[#120D16] bg-[#FAF6F0] text-[#120D16] hover:bg-[#D4FF1E] transition-colors group"
                        >
                          <div className="flex items-center justify-between gap-1.5 mb-0.5">
                            <span className="font-mono-label text-[10px] font-bold uppercase opacity-70">
                              {item.num}
                            </span>
                            <span
                              className={`w-2.5 h-2.5 rounded-xs border border-[#120D16] ${item.dot}`}
                              aria-hidden="true"
                            />
                          </div>
                          <div className="font-bold text-xs leading-snug">
                            {item.title}
                          </div>
                          <div className="text-[11px] opacity-80 leading-tight mt-0.5">
                            {item.desc}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-label text-[10px] font-bold uppercase text-[#FAF6F0]/90">
                      <span>✓ 3 quick prompts</span>
                      <span>✓ Curated case files</span>
                      <span>✓ Role fit summary</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setQuizOpen(true)}
                  className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-flex items-center justify-center gap-2 w-full"
                >
                  <Sparkles className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
                  <span>Take the 20-sec quiz</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================= 04 / DESIRE: TEARDOWN LAB + AWARDS ================= */}
      <section
        id="desire"
        className="bg-[#6600FF] dark:bg-[#1A1324] text-[#FAF6F0] border-y-[3px] border-[#120D16] dark:border-[#FF1777] py-16"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 space-y-16">
          {/* Teardown Lab Teaser */}
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#D4FF1E]">
                  04 / BRAND TEARDOWN LAB
                </span>
                <h2 className="font-display text-3xl sm:text-5xl uppercase mt-1 text-[#FAF6F0]">
                  Brands Under My Microscope
                </h2>
              </div>
              <Link
                to="/teardown"
                className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>See all 6 brands</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTeardowns.map((brand) => (
                <Link
                  key={brand.slug}
                  to={`/teardown/${brand.slug}`}
                  className="brutal-card bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] p-5 flex flex-col justify-between gap-4 hover:-translate-y-1"
                >
                  <MediaPlaceholder
                    src={brand.image}
                    alt={`${brand.brand} campaign teardown`}
                    label={brand.brand}
                    sublabel={brand.subtitle}
                    color={brand.color}
                    textColor={brand.textColor}
                    aspectClass="aspect-[16/10]"
                    className="rounded-md border-2 border-[#120D16]"
                  />
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl uppercase">
                        {brand.brand}
                      </h3>
                      <p className="text-xs font-medium opacity-80 line-clamp-2 mt-0.5">
                        {brand.subtitle}
                      </p>
                    </div>
                    <span className="font-mono-label text-xs font-bold px-2.5 py-1 rounded-sm bg-[#D4FF1E] text-[#120D16] border-2 border-[#120D16] tabular-nums shrink-0">
                      {brand.verdictScore}/10
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* 05 / MY MARKETING MINDSET */}
            <div className="mt-8 brutal-card bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-9">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#D4FF1E] text-[#120D16] px-2.5 py-1 rounded-sm border-2 border-[#120D16] inline-block">
                    {site.marketingMindset.eyebrow}
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl uppercase leading-none">
                    {site.marketingMindset.headline}
                  </h3>
                  <div className="space-y-2 text-sm sm:text-base opacity-90 leading-relaxed">
                    {site.marketingMindset.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:text-right space-y-3 shrink-0">
                  <div className="inline-block font-display text-base sm:text-xl uppercase tracking-wide bg-[#FF1777] text-[#FAF6F0] px-4 py-2.5 rounded-md border-2 border-[#120D16] shadow-[4px_4px_0px_#D4FF1E]">
                    {site.marketingMindset.mantra}
                  </div>
                  <p className="font-serif-accent italic text-lg font-bold text-[#6600FF] dark:text-[#D4FF1E]">
                    {site.marketingMindset.closing}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Awards Shelf Teaser */}
          <ScrollReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] bg-[#FAF6F0] px-2.5 py-1 rounded-sm inline-block">
                  06 / RECEIPTS, NOT CLAIMS
                </span>
                <h2 className="font-display text-3xl sm:text-5xl uppercase mt-2 text-[#FAF6F0]">
                  Awards Shelf
                </h2>
              </div>
              <Link
                to="/awards"
                className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>See all receipts</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {featuredAwards.length === 0 ? (
              <div className="brutal-card bg-[#FAF6F0] dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] p-8 text-center">
                <p className="font-bold">Awards coming soon.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredAwards.map((award, i) => {
                  const palettes = [
                    { bg: '#D4FF1E', text: '#120D16' },
                    { bg: '#FF5A1F', text: '#FAF6F0' },
                    { bg: '#B2ECEE', text: '#120D16' },
                  ];
                  const pal = palettes[i % palettes.length];
                  return (
                    <Link
                      key={award.slug}
                      to={`/awards/${award.slug}`}
                      style={{ backgroundColor: pal.bg, color: pal.text }}
                      className="brutal-card p-6 flex flex-col justify-between gap-4 hover:rotate-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-3xl" aria-hidden="true">
                          {award.emoji}
                        </span>
                        <span className="font-mono-label text-xs font-bold uppercase px-2.5 py-1 rounded-sm bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]">
                          {award.result}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg leading-snug">
                          {award.title}
                        </h3>
                        <p className="text-xs font-mono-label uppercase mt-1 opacity-85">
                          {award.issuer} · {award.year}
                        </p>
                      </div>
                    </Link>
                  );
                })}

                <Link
                  to="/awards"
                  className="brutal-card bg-[#FAF6F0] text-[#120D16] p-6 flex flex-col justify-between gap-4 hover:rotate-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-xs font-bold uppercase px-2.5 py-1 rounded-sm bg-[#FF1777] text-[#FAF6F0] border-2 border-[#120D16]">
                      POSITIONS &amp; ROLES
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
                  </div>
                  <ul className="space-y-1.5 text-sm font-bold">
                    {leadershipRoles.map((r) => (
                      <li key={r.id}>
                        {r.title} · <span className="font-medium opacity-80">{r.organization} ({r.year})</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* ================= 08 / STICKER PREVIEW + HOT TAKES ================= */}
      <section className="py-16 max-w-[1320px] mx-auto px-4 sm:px-8 space-y-16">
        {/* Sticker Board Preview + Hot Takes */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Sticker Board Preview */}
            <div className="lg:col-span-5 brutal-card sticker-dots-bg p-6 text-[#120D16] dark:text-[#FAF6F0] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#FAF6F0] text-[#120D16] px-2.5 py-1 rounded-sm border-2 border-[#120D16] inline-flex items-center gap-1.5">
                    <Sticker className="w-3.5 h-3.5 text-[#FF1777]" aria-hidden="true" />
                    <span>08 / STICKER BOARD</span>
                  </span>
                  <Link
                    to="/sticker-board"
                    className="font-mono-label text-xs font-bold uppercase underline bg-[#FAF6F0] text-[#120D16] px-2 py-1 rounded-sm border-2 border-[#120D16]"
                  >
                    Play with all →
                  </Link>
                </div>
                <h2 className="font-display text-xl sm:text-2xl uppercase mb-1 bg-[#FAF6F0] text-[#120D16] inline-block px-3 py-1 rounded-md border-2 border-[#120D16]">
                  Things I Like. Move Them Around.
                </h2>
                <p className="text-xs font-bold bg-[#FAF6F0]/90 text-[#120D16] inline-block px-2.5 py-1 rounded-sm border border-[#120D16] mb-4">
                  A few things that shape how I work.
                </p>

                <div className="flex flex-wrap gap-3 my-3">
                  {previewStickers.map((stk) => (
                    <span
                      key={stk.id}
                      style={{
                        backgroundColor: stk.bg,
                        color: stk.textColor,
                        transform: `rotate(${stk.rotate}deg)`,
                      }}
                      className="inline-block px-3.5 py-2 rounded-md border-2 border-[#120D16] shadow-[3px_3px_0px_#120D16] font-bold text-xs sm:text-sm"
                    >
                      {stk.label}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/sticker-board"
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center justify-center gap-2 mt-4"
              >
                <span>Rearrange my pinboard</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Hot Takes Latest 3 */}
            <div className="lg:col-span-7 brutal-card bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] inline-flex items-center gap-1.5">
                    <Flame className="w-4 h-4" aria-hidden="true" />
                    <span>09 / HOT TAKES</span>
                  </span>
                  <Link
                    to="/blog"
                    className="font-mono-label text-xs font-bold uppercase underline hover:text-[#FF1777]"
                  >
                    See all →
                  </Link>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl uppercase mb-5">
                  Brand Observations &amp; Opinions
                </h2>

                <div className="space-y-3">
                  {latestPosts.map((post) => (
                    <button
                      key={post.slug}
                      type="button"
                      onClick={() => {
                        track('home_thinking_room_open', { slug: post.slug });
                        setActiveArticleSlug(post.slug);
                      }}
                      className="w-full text-left block p-4 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16] dark:hover:bg-[#D4FF1E] dark:hover:text-[#120D16] transition-colors cursor-pointer"
                    >
                      <div className="font-mono-label text-[11px] font-bold uppercase opacity-80 flex items-center gap-2">
                        <span
                          className="inline-block w-2.5 h-2.5 rounded-xs border border-[#120D16]"
                          style={{ backgroundColor: post.coverColor }}
                          aria-hidden="true"
                        />
                        <span>
                          {post.category || post.tags[0]} · {post.readingTime} · {post.date}
                        </span>
                      </div>
                      <h3 className="font-bold text-base sm:text-lg mt-1">
                        {post.title}
                      </h3>
                      <p className="text-sm opacity-80 mt-1 line-clamp-1">
                        {post.excerpt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ================= 10 / ACTION: FINAL BIG PINK CTA ================= */}
      <section
        id="action"
        className="max-w-[1320px] mx-auto px-4 sm:px-8 pb-6"
      >
        <ScrollReveal>
          <div className="brutal-card bg-[#FF1777] text-[#FAF6F0] p-8 sm:p-14 text-center">
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#120D16] text-[#D4FF1E] px-3 py-1 rounded-sm inline-block mb-4">
              10 / READY WHEN YOU ARE
            </span>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-none text-balance">
              LET’S MAKE SOME NOISE
            </h2>
            <p className="font-serif-accent italic text-xl sm:text-2xl mt-4 max-w-2xl mx-auto">
              I’m here for the brief, the big idea, and the results.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
              <Link
                to="/contact"
                className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-7 py-3.5 text-base font-bold inline-flex items-center gap-2"
              >
                <Briefcase className="w-4 h-4" aria-hidden="true" />
                <span>Start a conversation</span>
              </Link>
              <Link
                to="/resume"
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-7 py-3.5 text-base font-bold inline-flex items-center gap-2"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>View Resume</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <HiringQuizModal open={quizOpen} onClose={() => setQuizOpen(false)} />
      <ArticleReaderModal
        posts={latestPosts}
        activeSlug={activeArticleSlug}
        onClose={() => setActiveArticleSlug(null)}
        onSelectSlug={(slug) => setActiveArticleSlug(slug)}
      />
    </div>
  );
}
