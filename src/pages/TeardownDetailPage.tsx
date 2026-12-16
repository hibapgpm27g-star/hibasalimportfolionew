import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Brain,
  CheckCircle2,
  Compass,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { teardowns } from '../data/teardowns';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { DetailFooterNav } from '../components/DetailFooterNav';

export function TeardownDetailPage() {
  const { slug } = useParams();
  const idx = teardowns.findIndex((t) => t.slug === slug);
  const item = idx >= 0 ? teardowns[idx] : null;

  usePageMeta({
    title: item ? `${item.brand} — Brands Under My Microscope` : 'Teardown Not Found',
    description: item?.summary || 'Interactive brand teardown by Hiba.',
    path: `/teardown/${slug || ''}`,
  });

  const [activeId, setActiveId] = useState<string | null>(
    item?.hotspots[0]?.id || null
  );

  if (!item) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-10">
          <h1 className="font-display text-3xl uppercase mb-3">
            Teardown not found
          </h1>
          <p className="mb-6 text-sm">
            That brand audit slug doesn’t exist in src/data/teardowns.js.
          </p>
          <Link
            to="/teardown"
            className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-block"
          >
            ← Back to Brands Under My Microscope
          </Link>
        </div>
      </div>
    );
  }

  const activeHotspot =
    item.hotspots.find((h) => h.id === activeId) || item.hotspots[0];

  const prevItem =
    idx > 0
      ? { slug: teardowns[idx - 1].slug, title: teardowns[idx - 1].brand }
      : null;
  const nextItem =
    idx < teardowns.length - 1
      ? { slug: teardowns[idx + 1].slug, title: teardowns[idx + 1].brand }
      : null;

  const moreLikeThis = teardowns
    .filter((t) => t.slug !== item.slug)
    .slice(0, 3)
    .map((t) => ({
      slug: t.slug,
      title: t.brand,
      subtitle: `${t.subtitle} · ${t.verdictScore}/10`,
    }));

  const selectHotspot = (id: string) => {
    setActiveId(id);
    track('teardown_hotspot_click', { brand: item.slug, hotspot: id });
  };

  return (
    <div>
      {/* Header */}
      <section
        style={{ backgroundColor: item.color, color: item.textColor }}
        className="border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
          <Link
            to="/teardown"
            className="font-mono-label text-xs font-bold uppercase underline inline-block mb-5"
          >
            ← Back to all 6 brands under my microscope
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono-label text-xs font-bold uppercase tracking-widest opacity-85 mb-2">
                {item.category}
              </div>
              <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none">
                {item.brand}
              </h1>
              {item.subtitle && (
                <p className="font-serif-accent italic text-xl sm:text-2xl font-bold mt-2 opacity-95">
                  {item.subtitle}
                </p>
              )}
            </div>

            <div className="brutal-card-sm bg-[#FAF6F0] text-[#120D16] px-5 py-3 text-center">
              <div className="font-mono-label text-[10px] font-bold uppercase tracking-widest">
                Hiba Verdict
              </div>
              <div className="font-display text-3xl text-[#FF1777] tabular-nums">
                {item.verdictScore}/10
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-12 space-y-12">
        {/* Full Structured Brand Microscope Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* THE STRATEGY */}
          <div className="brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] mb-3">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>The Strategy</span>
            </div>
            <p className="text-base leading-relaxed font-medium">{item.strategy}</p>
          </div>

          {/* THE CONSUMER PSYCHOLOGY */}
          <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest text-[#6600FF] mb-3">
              <Brain className="w-4 h-4" aria-hidden="true" />
              <span>The Consumer Psychology</span>
            </div>
            <p className="text-base leading-relaxed font-medium">{item.psychology}</p>
          </div>

          {/* WHAT WORKS */}
          <div className="brutal-card bg-[#D4FF1E] text-[#120D16] p-6 sm:p-7">
            <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest mb-3">
              <CheckCircle2 className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
              <span>What Works</span>
            </div>
            <ul className="space-y-2.5">
              {item.whatWorks.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base font-bold">
                  <span className="mt-1.5 w-2 h-2 rounded-xs bg-[#FF1777] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MY MARKETING TAKE & MY OPPORTUNITY */}
          <div className="space-y-6">
            <div className="brutal-card bg-[#6600FF] text-[#FAF6F0] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest text-[#D4FF1E] mb-2">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>My Marketing Take</span>
              </div>
              <p className="font-serif-accent italic text-lg sm:text-xl leading-relaxed">
                “{item.marketingTake}”
              </p>
            </div>

            <div className="brutal-card bg-[#FF5A1F] text-[#FAF6F0] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-widest mb-2">
                <Lightbulb className="w-4 h-4 text-[#D4FF1E]" aria-hidden="true" />
                <span>My Opportunity</span>
              </div>
              <p className="text-base leading-relaxed font-medium">
                {item.opportunity}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Hotspot Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Hotspot Canvas */}
          <div className="lg:col-span-7 brutal-card overflow-hidden bg-white dark:bg-[#1A1324]">
            <div className="px-4 py-3 border-b-[3px] border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] text-[#120D16] flex items-center justify-between">
              <span className="font-mono-label text-xs font-bold uppercase">
                Interactive Audit Map · Click any pin
              </span>
              <span className="font-mono-label text-xs font-bold uppercase text-[#FF1777]">
                {item.hotspots.length} Audit Pins
              </span>
            </div>

            <div
              className="relative aspect-[16/10] w-full overflow-hidden select-none"
              style={{ backgroundColor: item.color, color: item.textColor }}
            >
              {item.image ? (
                <img
                  src={item.image}
                  alt={`${item.brand} campaign visual`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center pointer-events-none">
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 border-2 border-dashed rounded-md opacity-30"
                    style={{ borderColor: item.textColor }}
                  />
                  <span className="font-mono-label text-xs font-bold uppercase tracking-widest opacity-80 mb-2">
                    Interactive Brand Canvas
                  </span>
                  <span className="font-display text-3xl sm:text-5xl uppercase opacity-90">
                    {item.brand}
                  </span>
                </div>
              )}

              {/* Clickable Hotspots */}
              {item.hotspots.map((hs, i) => {
                const isActive = activeHotspot?.id === hs.id;
                const isFix = hs.type === 'fix';
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => selectHotspot(hs.id)}
                    aria-label={`Inspect hotspot ${i + 1}: ${hs.label}`}
                    aria-pressed={isActive}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-md border-[3px] border-[#120D16] font-mono-label text-xs font-bold flex items-center justify-center transition-transform ${
                      isActive
                        ? 'scale-125 bg-[#120D16] text-[#D4FF1E] z-20'
                        : isFix
                        ? 'bg-[#FF5A1F] text-[#FAF6F0] animate-hotspot z-10'
                        : 'bg-[#D4FF1E] text-[#120D16] animate-hotspot z-10'
                    }`}
                  >
                    0{i + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Hotspot Inspector + All Notes */}
          <div className="lg:col-span-5 space-y-5">
            {activeHotspot && (
              <div
                className={`brutal-card p-6 ${
                  activeHotspot.type === 'fix'
                    ? 'bg-[#FF5A1F] text-[#FAF6F0]'
                    : 'bg-[#D4FF1E] text-[#120D16]'
                }`}
              >
                <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase tracking-wider mb-2">
                  {activeHotspot.type === 'fix' ? (
                    <>
                      <Wrench className="w-4 h-4" aria-hidden="true" />
                      <span>Next Opportunity</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Microscope Note</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-2xl uppercase">
                  {activeHotspot.label}
                </h2>
                <p className="text-sm sm:text-base font-medium leading-relaxed mt-3">
                  {activeHotspot.text}
                </p>
              </div>
            )}

            <div className="space-y-2.5">
              <div className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                All Breakdown Pins
              </div>
              {item.hotspots.map((hs, i) => {
                const isActive = activeHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => selectHotspot(hs.id)}
                    className={`w-full text-left p-4 rounded-md border-2 transition-colors flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-[#FF1777] text-[#FAF6F0] border-[#120D16] dark:border-[#FAF6F0]'
                        : 'bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] border-[#120D16] dark:border-[#FF1777] hover:bg-[#D4FF1E] hover:text-[#120D16]'
                    }`}
                  >
                    <div>
                      <div className="font-mono-label text-[11px] font-bold uppercase opacity-80">
                        0{i + 1} · {hs.type === 'fix' ? 'Opportunity' : 'Insight'}
                      </div>
                      <div className="font-bold text-sm mt-0.5">{hs.label}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <DetailFooterNav
          backTo="/teardown"
          backLabel="Back to Brands Under My Microscope"
          prevItem={prevItem}
          nextItem={nextItem}
          basePath="/teardown"
          moreLikeThis={moreLikeThis}
        />
      </div>
    </div>
  );
}
