import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Crosshair, Sparkles } from 'lucide-react';
import { teardowns } from '../data/teardowns';
import { site } from '../data/site';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { ErrorBoundary } from '../components/ErrorBoundary';

export function TeardownLabPage() {
  usePageMeta({
    title: 'Brands Under My Microscope — Brand Teardown Lab',
    description:
      'Interactive brand teardowns across consumer tech, foodtech, FMCG, sportswear, edtech, and retail.',
    path: '/teardown',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(teardowns.map((t) => t.category.split('/')[0].trim()).filter(Boolean))
    );
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return teardowns;
    return teardowns.filter(
      (t) => t.category.split('/')[0].trim() === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div>
      {/* Ice Aqua Header */}
      <section className="bg-[#B2ECEE] text-[#120D16] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#FAF6F0] px-3 py-1 rounded-sm border-2 border-[#120D16] inline-block">
            04 / BRAND TEARDOWN LAB
          </span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4 text-balance">
            BRANDS UNDER MY MICROSCOPE
          </h1>
          <p className="mt-3 text-base sm:text-lg max-w-2xl font-medium">
            Six consumer brands under the lens. Click any brand to inspect the
            strategy, consumer psychology, what works, my marketing take, and the
            opportunity ahead.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10 pb-6">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter teardowns by sector"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] font-mono-label text-xs font-bold uppercase transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FF1777] text-[#FAF6F0] shadow-[3px_3px_0px_#120D16]'
                    : 'bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Teardown Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-12">
        <ErrorBoundary>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item) => (
              <Link
                key={item.slug}
                to={`/teardown/${item.slug}`}
                onClick={() => track('teardown_card_click', { slug: item.slug })}
                className="group brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="relative border-b-[3px] border-[#120D16] dark:border-[#FF1777] overflow-hidden">
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      <MediaPlaceholder
                        src={item.image}
                        alt={`${item.brand} campaign teardown`}
                        label={item.brand}
                        sublabel={item.subtitle}
                        color={item.color}
                        textColor={item.textColor}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono-label text-xs uppercase font-bold opacity-75">
                        {item.category}
                      </span>
                      <span className="font-mono-label text-xs font-bold px-2.5 py-1 rounded-sm bg-[#D4FF1E] text-[#120D16] border-2 border-[#120D16] tabular-nums">
                        {item.verdictScore}/10
                      </span>
                    </div>

                    <h2 className="font-display text-2xl uppercase">
                      {item.brand}
                    </h2>
                    <p className="font-serif-accent italic text-base font-bold text-[#FF1777] mt-1">
                      {item.subtitle}
                    </p>
                    <p className="text-sm opacity-85 mt-2 leading-relaxed line-clamp-3">
                      {item.marketingTake}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t-2 border-[#120D16]/10 dark:border-[#FAF6F0]/15 flex items-center justify-between font-mono-label text-xs font-bold text-[#FF1777]">
                  <span className="inline-flex items-center gap-1.5">
                    <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.hotspots.length} audit pins</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span>Read teardown</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </ErrorBoundary>
      </section>

      {/* 05 / MY MARKETING MINDSET */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pb-16">
        <div className="brutal-card bg-[#6600FF] text-[#FAF6F0] p-8 sm:p-12">
          <div className="max-w-3xl space-y-5">
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#D4FF1E] text-[#120D16] px-3 py-1 rounded-sm border-2 border-[#120D16] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF1777]" aria-hidden="true" />
              <span>{site.marketingMindset.eyebrow}</span>
            </span>

            <h2 className="font-display text-3xl sm:text-5xl uppercase leading-none text-balance">
              {site.marketingMindset.headline}
            </h2>

            <div className="space-y-3 text-base sm:text-lg leading-relaxed opacity-95">
              {site.marketingMindset.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <span className="font-display text-lg sm:text-2xl uppercase tracking-wide bg-[#FF1777] text-[#FAF6F0] px-4 py-2 rounded-md border-2 border-[#120D16] shadow-[4px_4px_0px_#D4FF1E]">
                {site.marketingMindset.mantra}
              </span>
              <span className="font-serif-accent italic text-xl text-[#D4FF1E] font-bold">
                {site.marketingMindset.closing}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
