import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Search } from 'lucide-react';
import { projects } from '../data/projects';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { ErrorBoundary } from '../components/ErrorBoundary';

const PAGE_SIZE = 9;

export function ProjectsPage() {
  usePageMeta({
    title: 'Projects — Case Files',
    description:
      'Brand, product management, consulting, analytics, growth, and operations case studies by Hiba.',
    path: '/projects',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Auto-generate filter chips from data
  const categories = useMemo(() => {
    const cats = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const subject = ((p as { subject?: string }).subject || '').toLowerCase();
      const catMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        subject.includes(q) ||
        p.oneLiner.toLowerCase().includes(q) ||
        (p.tools || []).some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <div>
      {/* Pink Header Block */}
      <section className="bg-[#FF1777] text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#120D16] text-[#D4FF1E] px-3 py-1 rounded-sm inline-block">
            01 / PROOF OF WORK
          </span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4">
            CASE FILES
          </h1>
          <p className="mt-3 text-base sm:text-lg max-w-2xl opacity-95">
            Design thinking meets business sense. Click any case file for the full
            problem, insight, execution, and receipts.
          </p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-4 py-2 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] font-mono-label text-xs font-bold uppercase transition-colors ${
                    active
                      ? 'bg-[#D4FF1E] text-[#120D16] shadow-[3px_3px_0px_#120D16]'
                      : 'bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#B2ECEE] hover:text-[#120D16]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60 text-[#120D16] dark:text-[#FAF6F0]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search cases or tools..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] text-sm font-medium"
            />
          </div>
        </div>
      </section>

      {/* 3-Column Dark/Pink Showcase Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-16">
        <ErrorBoundary>
          {displayed.length === 0 ? (
            <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-12 text-center">
              <p className="font-display text-2xl uppercase mb-2">
                Nothing here yet.
              </p>
              <p className="text-sm font-medium">More coming soon.</p>
            </div>
          ) : (
            <div className="p-6 sm:p-8 rounded-lg bg-[#120D16] dark:bg-[#1A1324] border-[3px] border-[#120D16] dark:border-[#FF1777]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {displayed.map((proj) => {
                  const p = proj as typeof proj & {
                    subject?: string;
                    linkLabel?: string;
                    reportPdf?: string;
                    secondaryLink?: string;
                    thumbnailFit?: 'cover' | 'contain';
                    thumbnailObjectPosition?: string;
                  };
                  return (
                    <article
                      key={p.slug}
                      className="group flex flex-col justify-between rounded-md bg-[#FAF6F0] text-[#120D16] border-[3px] border-[#120D16] overflow-hidden transition-all duration-200 hover:-rotate-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#FF1777]"
                    >
                      <Link
                        to={`/projects/${p.slug}`}
                        onClick={() =>
                          track('project_card_click', {
                            slug: p.slug,
                            from: 'projects_index',
                          })
                        }
                        className="block flex-1"
                      >
                        <div className="relative overflow-hidden border-b-[3px] border-[#120D16]">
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
                              aspectClass="aspect-[4/3]"
                            />
                          </div>

                          {/* Hover one-line Problem -> Result overlay */}
                          <div className="absolute inset-0 bg-[#120D16]/90 text-[#FAF6F0] p-5 flex flex-col justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <span className="font-mono-label text-[11px] font-bold uppercase text-[#D4FF1E]">
                              Problem → Result
                            </span>
                            <p className="text-sm font-bold leading-snug">
                              {p.oneLiner}
                            </p>
                            <span className="font-mono-label text-xs font-bold uppercase text-[#FF1777]">
                              Open full case study →
                            </span>
                          </div>
                        </div>

                        <div className="p-4 pb-3">
                          <div className="font-mono-label text-[11px] font-bold uppercase text-[#FF1777] mb-1">
                            {p.subject || p.type}
                          </div>
                          <h2 className="font-bold text-base leading-snug">
                            {p.title}
                          </h2>
                          <p className="text-xs opacity-80 mt-1.5 line-clamp-2">
                            {p.oneLiner}
                          </p>
                        </div>
                      </Link>

                      <div className="px-4 py-3 border-t-2 border-[#120D16]/15 flex flex-wrap items-center justify-between gap-2 bg-white">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {p.link && (
                            <a
                              href={p.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm border-2 border-[#120D16] bg-[#D4FF1E] text-[#120D16] font-mono-label text-[11px] font-bold uppercase hover:bg-[#FF1777] hover:text-[#FAF6F0] transition-colors"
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
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-sm border-2 border-[#120D16] bg-[#B2ECEE] text-[#120D16] font-mono-label text-[11px] font-bold uppercase hover:bg-[#D4FF1E] transition-colors"
                            >
                              <span>PDF</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <Link
                          to={`/projects/${p.slug}`}
                          onClick={() =>
                            track('project_card_click', {
                              slug: p.slug,
                              from: 'projects_index_footer',
                            })
                          }
                          className="font-mono-label text-xs font-bold text-[#FF1777] shrink-0 hover:underline"
                        >
                          View case →
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {visibleCount < filtered.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-7 py-3 text-sm font-bold"
              >
                Load more case files
              </button>
            </div>
          )}
        </ErrorBoundary>
      </section>
    </div>
  );
}
