import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  GraduationCap,
  Heart,
  Layers,
  MessageSquareWarning,
  Sparkles,
} from 'lucide-react';
import { site } from '../data/site';
import { experience } from '../data/experience';
import { education } from '../data/education';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { ScrollReveal } from '../components/ScrollReveal';

export function AboutPage() {
  usePageMeta({
    title: 'Meet Designer Hiba & Management Hiba',
    description:
      'Meet Designer Hiba and Management Hiba: product design instincts combined with MBA (PGPM) strategy and operations rigor.',
    path: '/about',
  });

  const [side, setSide] = useState<'A' | 'B'>('A');
  const [expandedExp, setExpandedExp] = useState<string | null>(
    experience[0]?.id || null
  );

  const activeSide = side === 'A' ? site.about.sideA : site.about.sideB;
  const hasResumeFile =
    Boolean(site.contact.resumePath) && !site.contact.resumePath.includes('[[');

  return (
    <div>
      {/* Electric Purple Header Block */}
      <section
        id="both-sides"
        className="bg-[#6600FF] text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#FAF6F0] text-[#120D16] px-3 py-1 rounded-sm border-2 border-[#120D16] inline-block">
            01 / MEET DESIGNER HIBA &amp; MANAGEMENT HIBA
          </span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4 text-balance">
            YOUR BRAND HAS RANGE.{' '}
            <span className="inline-block bg-[#D4FF1E] text-[#120D16] px-3 py-1 border-[3px] border-[#120D16] rounded-md mt-2">
              SO DO I.
            </span>
          </h1>

          {/* Designer Hiba / Management Hiba Toggle */}
          <div className="mt-8 inline-flex flex-wrap gap-1.5 p-1.5 rounded-md bg-[#FAF6F0] border-[3px] border-[#120D16] shadow-[4px_4px_0px_#120D16]">
            <button
              type="button"
              onClick={() => setSide('A')}
              className={`px-5 py-2.5 rounded-sm font-bold text-sm transition-colors ${
                side === 'A'
                  ? 'bg-[#FF1777] text-[#FAF6F0]'
                  : 'text-[#120D16] hover:bg-[#B2ECEE]'
              }`}
            >
              Designer Hiba
            </button>
            <button
              type="button"
              onClick={() => setSide('B')}
              className={`px-5 py-2.5 rounded-sm font-bold text-sm transition-colors ${
                side === 'B'
                  ? 'bg-[#6600FF] text-[#FAF6F0]'
                  : 'text-[#120D16] hover:bg-[#D4FF1E]'
              }`}
            >
              Management Hiba
            </button>
          </div>

          {/* Animated Flip Content Box */}
          <div
            key={side}
            className={`mt-6 brutal-card p-7 sm:p-10 transition-all duration-300 ${
              side === 'A'
                ? 'bg-[#FAF6F0] text-[#120D16]'
                : 'bg-[#120D16] text-[#FAF6F0] border-[#D4FF1E]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div className="lg:col-span-5 space-y-4">
                <span
                  className={`font-mono-label text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-sm border-2 inline-block ${
                    side === 'A'
                      ? 'bg-[#FF1777] border-[#120D16] text-[#FAF6F0]'
                      : 'bg-[#6600FF] border-[#D4FF1E] text-[#FAF6F0]'
                  }`}
                >
                  {activeSide.badge}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight">
                  {activeSide.headline}
                </h2>
                <p className="text-base leading-relaxed opacity-90">
                  {activeSide.copy}
                </p>

                {/* Skills list (includes Figma on Designer Hiba tab) */}
                {activeSide.skills && activeSide.skills.length > 0 && (
                  <div className="pt-2">
                    <div className="font-mono-label text-[11px] font-bold uppercase tracking-widest opacity-75 mb-2">
                      Skills
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeSide.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`font-mono-label text-xs font-bold px-2.5 py-1 rounded-sm border-2 ${
                            side === 'A'
                              ? 'bg-[#B2ECEE] text-[#120D16] border-[#120D16]'
                              : 'bg-[#1A1324] text-[#D4FF1E] border-[#D4FF1E]'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-3">
                {activeSide.highlights.map((item) => (
                  <div
                    key={item}
                    className={`p-4 rounded-md border-2 font-bold text-sm flex items-start gap-3 ${
                      side === 'A'
                        ? 'bg-[#D4FF1E] text-[#120D16] border-[#120D16]'
                        : 'bg-[#1A1324] text-[#FAF6F0] border-[#FF1777]'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#FF1777]" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}

                {activeSide.closingLine && (
                  <p
                    className={`font-serif-accent italic text-lg font-bold pt-2 ${
                      side === 'A' ? 'text-[#6600FF]' : 'text-[#D4FF1E]'
                    }`}
                  >
                    {activeSide.closingLine}
                  </p>
                )}
              </div>

              <div className="lg:col-span-3">
                <div className="bg-[#FAF6F0] text-[#120D16] p-2.5 pb-3.5 rounded-md border-[3px] border-[#120D16] shadow-[5px_5px_0px_#FF1777] rotate-1">
                  <MediaPlaceholder
                    src={activeSide.photo}
                    alt={activeSide.photoCaption || activeSide.badge}
                    label={activeSide.badge}
                    objectPosition={activeSide.photoPosition}
                    aspectClass="aspect-[3/4]"
                    className="rounded-sm border-2 border-[#120D16]"
                  />
                  <p className="font-mono-label text-[11px] font-bold uppercase mt-2 text-center truncate">
                    {activeSide.photoCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 7 Frames of Hiba Photo Gallery */}
          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#D4FF1E]">
                The Full Reel · {site.heroPhotos.length} Frames of Hiba
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5">
              {site.heroPhotos.map((photo) => (
                <div
                  key={photo.id}
                  style={{ transform: `rotate(${photo.tilt})` }}
                  className="bg-[#FAF6F0] text-[#120D16] p-2 pb-3 rounded-md border-[2.5px] border-[#120D16] shadow-[4px_4px_0px_#120D16] transition-transform hover:rotate-0 hover:scale-[1.03]"
                >
                  <MediaPlaceholder
                    src={photo.src}
                    alt={photo.caption}
                    label={photo.label}
                    color={photo.color}
                    textColor={photo.textColor}
                    objectPosition={photo.objectPosition}
                    aspectClass="aspect-[3/4]"
                    className="rounded-sm border-2 border-[#120D16]"
                  />
                  <p className="font-mono-label text-[10px] font-bold uppercase mt-2 text-center leading-tight line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 space-y-16">
        {/* WHY HIRE ME — Ad-style Block */}
        <ScrollReveal>
          <div className="brutal-card bg-[#D4FF1E] text-[#120D16] p-7 sm:p-10 space-y-6">
            <div>
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest">
                02 / THE PITCH — WHY HIRE ME
              </span>
              <h2 className="font-display text-3xl sm:text-5xl uppercase mt-2">
                {site.about.whyHireMe.headline}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]">
                <div className="font-mono-label text-xs font-bold uppercase text-[#FF1777] mb-1">
                  The USP
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {site.about.whyHireMe.usp}
                </p>
              </div>
              <div className="p-5 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]">
                <div className="font-mono-label text-xs font-bold uppercase text-[#6600FF] mb-1">
                  Who I’m For
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {site.about.whyHireMe.targetEmployer}
                </p>
              </div>
              <div className="p-5 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]">
                <div className="font-mono-label text-xs font-bold uppercase text-[#FF5A1F] mb-1">
                  My Promise
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {site.about.whyHireMe.promise}
                </p>
              </div>
            </div>

            {/* What you get with me list */}
            <div>
              <div className="font-mono-label text-xs font-bold uppercase tracking-widest mb-3">
                What you get with me
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {site.about.whyHireMe.whatYouGet.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]"
                  >
                    <div className="font-bold text-sm inline-flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#FF1777] shrink-0" aria-hidden="true" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs opacity-80 mt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Proof-Point Chips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {site.about.whyHireMe.proofPoints.map((pt) => (
                <Link
                  key={pt.label}
                  to={pt.to}
                  className="p-4 rounded-md bg-[#120D16] text-[#FAF6F0] border-2 border-[#120D16] hover:bg-[#FF1777] transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm">{pt.label}</div>
                    <div className="text-xs opacity-80 mt-0.5">{pt.detail}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('both-sides')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>Meet Designer Hiba &amp; Management Hiba</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/projects"
                className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>See the proof</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              {hasResumeFile ? (
                <a
                  href={site.contact.resumePath}
                  download="Hiba_Salim_Resume.pdf"
                  onClick={() => track('resume_download', { source: 'about_why_hire_me' })}
                  className="brutal-btn bg-[#6600FF] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              ) : (
                <Link
                  to="/resume"
                  onClick={() => track('resume_download', { source: 'about_why_hire_me' })}
                  className="brutal-btn bg-[#6600FF] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download resume</span>
                </Link>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* WORK EXPERIENCE TIMELINE */}
        <ScrollReveal>
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
            03 / WORK EXPERIENCE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl uppercase mt-1 mb-6">
            Where I’ve Built &amp; Shipped
          </h2>

          <div className="space-y-4">
            {experience.map((exp) => {
              const isOpen = expandedExp === exp.id;
              return (
                <div
                  key={exp.id}
                  className="brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedExp(isOpen ? null : exp.id)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-[#B2ECEE]/35 dark:hover:bg-[#FF1777]/15 transition-colors"
                  >
                    <div>
                      <div className="font-mono-label text-xs font-bold uppercase text-[#FF1777]">
                        {exp.company} · {exp.period}
                      </div>
                      <h3 className="font-bold text-xl mt-1">{exp.role}</h3>
                      <p className="text-sm opacity-80 mt-1">{exp.summary}</p>
                    </div>
                    <div className="w-10 h-10 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#D4FF1E] text-[#120D16] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-5 h-5" aria-hidden="true" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t-2 border-[#120D16]/15 dark:border-[#FAF6F0]/15">
                      <ul className="space-y-2 list-disc list-inside text-sm sm:text-base mb-4">
                        {exp.achievements.map((ach, i) => (
                          <li key={i}>{ach}</li>
                        ))}
                      </ul>
                      <div className="font-mono-label text-xs uppercase opacity-75">
                        Tools: {exp.tools.join(' · ')}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* EDUCATION & CERTIFICATIONS */}
        <ScrollReveal>
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
            04 / EDUCATION &amp; CREDENTIALS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl uppercase mt-1 mb-6">
            The Academic Engine
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                style={{ backgroundColor: edu.color, color: edu.textColor }}
                className="brutal-card p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                    <span className="font-mono-label text-xs font-bold uppercase">
                      {edu.year}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg leading-snug">{edu.title}</h3>
                  <p className="font-mono-label text-xs uppercase mt-1 opacity-85">
                    {edu.institution}
                  </p>
                  <p className="text-sm mt-3 opacity-90 leading-relaxed">
                    {edu.detail}
                  </p>
                </div>

                {edu.credentialLink && (
                  <a
                    href={edu.credentialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-label text-xs font-bold uppercase underline"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* CURRENTLY + UNPOPULAR OPINIONS + INTERESTS */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Currently Card */}
            <div className="lg:col-span-5 brutal-card bg-[#B2ECEE] text-[#120D16] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest mb-3">
                <Layers className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
                <span>05 / TABS OPEN IN MY BRAIN</span>
              </div>
              <h2 className="font-display text-2xl uppercase mb-4">Currently</h2>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-mono-label text-[11px] uppercase font-bold opacity-75">
                    Reading
                  </dt>
                  <dd className="font-bold">{site.about.currently.reading}</dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[11px] uppercase font-bold opacity-75">
                    Watching
                  </dt>
                  <dd className="font-bold">{site.about.currently.watching}</dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[11px] uppercase font-bold opacity-75">
                    Listening
                  </dt>
                  <dd className="font-bold">{site.about.currently.listening}</dd>
                </div>
                <div>
                  <dt className="font-mono-label text-[11px] uppercase font-bold opacity-75">
                    Obsessing over
                  </dt>
                  <dd className="font-bold">{site.about.currently.obsessingOver}</dd>
                </div>
              </dl>
            </div>

            {/* 3 Unpopular Opinions */}
            <div className="lg:col-span-7 brutal-card bg-[#FF5A1F] text-[#FAF6F0] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest mb-3">
                  <MessageSquareWarning className="w-4 h-4 text-[#D4FF1E]" aria-hidden="true" />
                  <span>06 / UNFILTERED</span>
                </div>
                <h2 className="font-display text-2xl uppercase mb-4">
                  3 Unpopular Takes
                </h2>
                <ol className="space-y-3">
                  {site.about.unpopularOpinions.map((op, i) => (
                    <li
                      key={i}
                      className="p-3.5 rounded-md bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16] font-medium text-sm"
                    >
                      <span className="font-mono-label font-bold text-[#FF1777] mr-2">
                        0{i + 1}.
                      </span>
                      {op}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Interests row */}
              <div className="mt-6 pt-4 border-t-2 border-[#FAF6F0]/25">
                <div className="inline-flex items-center gap-1.5 font-mono-label text-xs font-bold uppercase mb-2 text-[#D4FF1E]">
                  <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Off-the-clock interests</span>
                </div>
                <p className="text-sm font-bold">
                  {site.about.interests.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
