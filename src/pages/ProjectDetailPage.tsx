import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, FileText, Lightbulb, X } from 'lucide-react';
import { projects } from '../data/projects';
import { usePageMeta } from '../utils/seo';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { DetailFooterNav } from '../components/DetailFooterNav';

type ExtendedProject = (typeof projects)[number] & {
  subject?: string;
  linkLabel?: string;
  reportPdf?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  thumbnailFit?: 'cover' | 'contain';
};

export function ProjectDetailPage() {
  const { slug } = useParams();
  const idx = projects.findIndex((p) => p.slug === slug);
  const project = (idx >= 0 ? projects[idx] : null) as ExtendedProject | null;

  usePageMeta({
    title: project ? `${project.title} (${project.type})` : 'Project Not Found',
    description: project?.oneLiner || 'Project case study by Hiba.',
    path: `/projects/${slug || ''}`,
  });

  const [lightboxItem, setLightboxItem] = useState<{
    src?: string;
    caption: string;
    color?: string;
  } | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-10">
          <h1 className="font-display text-3xl uppercase mb-3">
            Case file not found
          </h1>
          <p className="mb-6 text-sm">
            That project slug doesn’t exist yet in src/data/projects.js.
          </p>
          <Link
            to="/projects"
            className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-block"
          >
            ← Back to all projects
          </Link>
        </div>
      </div>
    );
  }

  const prevItem = idx > 0 ? projects[idx - 1] : null;
  const nextItem = idx < projects.length - 1 ? projects[idx + 1] : null;
  const moreLikeThis = projects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3)
    .map((p) => ({ slug: p.slug, title: p.title, subtitle: `${p.type} · ${p.year}` }));

  const sections = [
    { num: '01', label: 'THE PROBLEM', text: project.problem },
    { num: '02', label: 'THE INSIGHT', text: project.insight },
    { num: '03', label: 'THE IDEA', text: project.idea },
    { num: '04', label: 'THE EXECUTION', text: project.execution },
    { num: '05', label: 'THE RESULT', text: project.result },
  ].filter((s) => Boolean(s.text && s.text.trim()));

  return (
    <div>
      {/* Coloured Hero Header */}
      <section
        style={{
          backgroundColor: project.accentColor || '#FF1777',
          color: project.accentColor === '#F7E7CE' ? '#120D16' : '#FAF6F0',
        }}
        className="border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14"
      >
        <div className="max-w-[1100px] mx-auto px-4 sm:px-8">
          <Link
            to="/projects"
            className="font-mono-label text-xs font-bold uppercase underline inline-block mb-5"
          >
            ← Back to all projects
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs uppercase font-bold mb-3">
            {(project.subject || project.type) && (
              <span className="bg-[#120D16] text-[#D4FF1E] px-3 py-1 rounded-sm">
                {project.subject || project.type}
              </span>
            )}
            {project.year && <span>{project.year}</span>}
            {project.role && <span>· {project.role}</span>}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl uppercase leading-tight text-balance">
            {project.title}
          </h1>

          {(project.link || project.reportPdf || project.secondaryLink) && (
            <div className="flex flex-wrap gap-3 mt-6">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <span>{project.linkLabel || 'Open Live Project'}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {project.reportPdf && project.reportPdf !== project.link && (
                <a
                  href={project.reportPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
                  <span>Read Full Report (PDF)</span>
                </a>
              )}
              {project.secondaryLink && (
                <a
                  href={project.secondaryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-btn bg-[#B2ECEE] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <span>{project.secondaryLinkLabel || 'Open Supporting Link'}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {project.tools && project.tools.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 rounded-sm bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16] font-mono-label text-xs font-bold uppercase"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-12 space-y-10">
        {/* CASE STUDY IN 60 SECONDS + HEADLINE STAT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {project.oneLiner && (
            <div
              className={`${
                project.headlineStat?.value ? 'lg:col-span-8' : 'lg:col-span-12'
              } brutal-card bg-[#D4FF1E] text-[#120D16] p-6 sm:p-8 flex flex-col justify-center`}
            >
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest mb-2">
                Case Study in 60 Seconds
              </span>
              <p className="font-bold text-xl sm:text-2xl leading-snug">
                {project.oneLiner}
              </p>
            </div>
          )}

          {project.headlineStat?.value && (
            <div className="lg:col-span-4 brutal-card bg-[#120D16] text-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-center">
              <div className="font-display text-3xl sm:text-4xl text-[#FF1777] tabular-nums">
                {project.headlineStat.value}
              </div>
              {project.headlineStat.label && (
                <p className="text-xs sm:text-sm opacity-85 mt-2">
                  {project.headlineStat.label}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Cover Thumbnail if provided */}
        <div className="brutal-card overflow-hidden bg-white dark:bg-[#1A1324]">
          <MediaPlaceholder
            src={project.thumbnail}
            alt={project.title}
            label={`${project.type} Cover`}
            sublabel={project.title}
            color={project.accentColor || '#FF1777'}
            textColor="#FAF6F0"
            fit={project.thumbnailFit || 'cover'}
            objectPosition={
              (
                project as typeof project & {
                  thumbnailObjectPosition?: string;
                }
              ).thumbnailObjectPosition
            }
            aspectClass="aspect-[16/9]"
          />
        </div>

        {/* PROBLEM -> INSIGHT -> IDEA -> EXECUTION -> RESULT */}
        {sections.length > 0 && (
          <div className="space-y-6">
            {sections.map((sec) => (
              <section
                key={sec.num}
                className="brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-8"
              >
                <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                  {sec.num} / {sec.label}
                </span>
                <p className="text-base sm:text-lg leading-relaxed mt-2">
                  {sec.text}
                </p>
              </section>
            ))}
          </div>
        )}

        {/* Gallery with Lightbox */}
        {project.gallery && project.gallery.length > 0 && (
          <section>
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
              Visual Artifacts (Click to zoom)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
              {project.gallery.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="text-left brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden hover:-translate-y-1 transition-transform"
                >
                  <MediaPlaceholder
                    src={item.src}
                    alt={item.caption}
                    label={`Artifact 0${i + 1}`}
                    sublabel={item.caption}
                    color={item.color || '#FF1777'}
                    textColor={item.color === '#D4FF1E' || item.color === '#B2ECEE' || item.color === '#F7E7CE' ? '#120D16' : '#FAF6F0'}
                    fit={item.src ? 'contain' : 'cover'}
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="p-3.5 font-mono-label text-xs font-bold">
                    {item.caption}
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* What I'd do differently */}
        {project.learning && (
          <section className="brutal-card bg-[#B2ECEE] text-[#120D16] p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest mb-2">
              <Lightbulb className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
              <span>What I’d Do Differently</span>
            </div>
            <p className="text-base sm:text-lg font-medium leading-relaxed">
              {project.learning}
            </p>
          </section>
        )}

        {/* Live Work / Report Links */}
        {(project.link || project.reportPdf || project.secondaryLink) && (
          <div className="flex flex-wrap gap-3">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>{project.linkLabel || 'Open live deck / work'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.reportPdf && project.reportPdf !== project.link && (
              <a
                href={project.reportPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Read Full Report (PDF)</span>
              </a>
            )}
            {project.secondaryLink && (
              <a
                href={project.secondaryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-btn bg-[#B2ECEE] text-[#120D16] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
              >
                <span>{project.secondaryLinkLabel || 'Open Supporting Resource'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        )}

        <DetailFooterNav
          backTo="/projects"
          backLabel="Back to all projects"
          prevItem={prevItem}
          nextItem={nextItem}
          basePath="/projects"
          moreLikeThis={moreLikeThis}
        />
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[100] bg-[#120D16]/90 flex items-center justify-center p-4"
        >
          <div
            className="max-w-4xl w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute -top-4 -right-4 z-10 w-11 h-11 rounded-md bg-[#D4FF1E] text-[#120D16] border-[3px] border-[#120D16] flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="brutal-card bg-[#FAF6F0] text-[#120D16] overflow-hidden">
              <MediaPlaceholder
                src={lightboxItem.src}
                alt={lightboxItem.caption}
                label="LIGHTBOX VIEW"
                sublabel={lightboxItem.caption}
                color={lightboxItem.color || '#FF1777'}
                aspectClass="aspect-[16/10]"
              />
              <div className="p-4 font-bold text-sm">{lightboxItem.caption}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
