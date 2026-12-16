import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { awards } from '../data/awards';
import { projects } from '../data/projects';
import { usePageMeta } from '../utils/seo';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { DetailFooterNav } from '../components/DetailFooterNav';

export function AwardDetailPage() {
  const { slug } = useParams();
  const idx = awards.findIndex((a) => a.slug === slug);
  const award = idx >= 0 ? awards[idx] : null;

  usePageMeta({
    title: award ? `${award.title} — Award Receipt` : 'Award Not Found',
    description: award?.story || 'Award receipt and backstory.',
    path: `/awards/${slug || ''}`,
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

  if (!award) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-10">
          <h1 className="font-display text-3xl uppercase mb-3">
            Award receipt not found
          </h1>
          <p className="mb-6 text-sm">
            That award slug doesn’t exist yet in src/data/awards.js.
          </p>
          <Link
            to="/awards"
            className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-block"
          >
            ← Back to Awards Shelf
          </Link>
        </div>
      </div>
    );
  }

  const linkedProjects = projects.filter((p) =>
    (award.relatedProjects || []).includes(p.slug)
  );

  const prevItem = idx > 0 ? awards[idx - 1] : null;
  const nextItem = idx < awards.length - 1 ? awards[idx + 1] : null;
  const moreLikeThis = awards
    .filter((a) => a.slug !== award.slug)
    .slice(0, 3)
    .map((a) => ({
      slug: a.slug,
      title: a.title,
      subtitle: `${a.issuer} · ${a.year}`,
    }));

  return (
    <div>
      {/* Header */}
      <section className="bg-[#FF5A1F] text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-8">
          <Link
            to="/awards"
            className="font-mono-label text-xs font-bold uppercase underline inline-block mb-5"
          >
            ← Back to Awards Shelf
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono-label text-xs font-bold uppercase mb-3">
            <span className="text-2xl" aria-hidden="true">
              {award.emoji}
            </span>
            <span className="bg-[#120D16] text-[#D4FF1E] px-3 py-1 rounded-sm">
              {award.result}
            </span>
            <span>{award.category}</span>
            <span>· {award.year}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl uppercase leading-tight text-balance">
            {award.title}
          </h1>
          <p className="font-mono-label text-sm font-bold uppercase mt-3 opacity-90">
            Issued by {award.issuer}
          </p>
        </div>
      </section>

      <div className="max-w-[1040px] mx-auto px-4 sm:px-8 py-12 space-y-10">
        {/* Story Card */}
        <section className="brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-8">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
            The Story Behind The Win
          </span>
          <p className="text-base sm:text-lg leading-relaxed mt-3">
            {award.story}
          </p>
        </section>

        {/* Proof Images */}
        {(() => {
          const awardImages = (award.images || []) as {
            src?: string;
            caption: string;
            color?: string;
          }[];
          if (awardImages.length === 0) return null;
          return (
            <section>
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                Certificates &amp; Stage Photos (Click to zoom)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                {awardImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setLightboxItem(img)}
                    className="text-left brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden hover:-translate-y-1 transition-transform"
                  >
                    <MediaPlaceholder
                      src={img.src}
                      alt={img.caption}
                      label="AWARD PROOF"
                      sublabel={img.caption}
                      color={img.color || '#D4FF1E'}
                      textColor={img.color === '#D4FF1E' || img.color === '#B2ECEE' ? '#120D16' : '#FAF6F0'}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="p-3.5 font-mono-label text-xs font-bold">
                      {img.caption}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })()}

        {/* Related Projects */}
        {linkedProjects.length > 0 && (
          <div className="brutal-card-sm bg-[#B2ECEE] text-[#120D16] p-6">
            <div className="font-mono-label text-xs font-bold uppercase tracking-widest mb-3">
              Related Case Files
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {linkedProjects.map((p) => (
                <Link
                  key={p.slug}
                  to={`/projects/${p.slug}`}
                  className="p-3.5 rounded-md bg-[#FAF6F0] border-2 border-[#120D16] hover:bg-[#D4FF1E] transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm">{p.title}</div>
                    <div className="text-xs opacity-75">{p.type}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {award.link && (
          <div>
            <a
              href={award.link}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
            >
              <span>View external verification</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}

        <DetailFooterNav
          backTo="/awards"
          backLabel="Back to Awards Shelf"
          prevItem={prevItem}
          nextItem={nextItem}
          basePath="/awards"
          moreLikeThis={moreLikeThis}
        />
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Award proof lightbox"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[100] bg-[#120D16]/90 flex items-center justify-center p-4"
        >
          <div
            className="max-w-3xl w-full relative"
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
                label="AWARD PROOF"
                sublabel={lightboxItem.caption}
                color={lightboxItem.color || '#D4FF1E'}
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
