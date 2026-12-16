import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Receipt } from 'lucide-react';
import { awards, leadershipRoles } from '../data/awards';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';
import { CountUp } from '../components/CountUp';
import { ErrorBoundary } from '../components/ErrorBoundary';

const CARD_PALETTES = [
  { bg: '#D4FF1E', text: '#120D16' },
  { bg: '#FF5A1F', text: '#FAF6F0' },
  { bg: '#B2ECEE', text: '#120D16' },
  { bg: '#FF1777', text: '#FAF6F0' },
];

export function AwardsPage() {
  usePageMeta({
    title: 'Awards Shelf — Receipts, Not Claims',
    description:
      'Verified case competition wins, academic honors, and recognition earned by Hiba.',
    path: '/awards',
  });

  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(awards.map((a) => a.category).filter(Boolean)));
    return ['All', ...cats];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return awards;
    return awards.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* Vibrant Orange Header */}
      <section className="bg-[#FF5A1F] text-[#FAF6F0] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#120D16] text-[#D4FF1E] px-3 py-1 rounded-sm inline-block">
              05 / RECEIPTS, NOT CLAIMS
            </span>
            <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4">
              AWARDS SHELF
            </h1>
            <p className="mt-3 text-base sm:text-lg max-w-2xl font-medium">
              Competitions, jury nods, and academic honors. Click any trophy card for
              the full backstory and proof.
            </p>
          </div>

          <div className="brutal-card bg-[#FAF6F0] text-[#120D16] px-6 py-4 shrink-0 text-center">
            <div className="font-mono-label text-[11px] font-bold uppercase tracking-widest text-[#FF1777]">
              Total Receipts
            </div>
            <div className="font-display text-4xl sm:text-5xl tabular-nums">
              <CountUp target={awards.length} />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 space-y-12">
        {/* Category Filters */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter awards by category"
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

        <ErrorBoundary>
          {filtered.length === 0 ? (
            <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-10 text-center">
              <p className="font-display text-2xl uppercase">No awards in this category yet.</p>
            </div>
          ) : (
            <>
              {/* Trophy Shelf Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((award, i) => {
                  const pal = CARD_PALETTES[i % CARD_PALETTES.length];
                  return (
                    <Link
                      key={award.slug}
                      to={`/awards/${award.slug}`}
                      onClick={() => track('award_card_click', { slug: award.slug })}
                      style={{ backgroundColor: pal.bg, color: pal.text }}
                      className="brutal-card p-6 flex flex-col justify-between gap-5 hover:rotate-1"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="text-3xl" aria-hidden="true">
                            {award.emoji}
                          </span>
                          <span className="font-mono-label text-xs font-bold uppercase px-2.5 py-1 rounded-sm bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]">
                            {award.result}
                          </span>
                        </div>
                        <h2 className="font-bold text-xl leading-snug">
                          {award.title}
                        </h2>
                        <p className="font-mono-label text-xs uppercase mt-1.5 opacity-85">
                          {award.issuer} · {award.year}
                        </p>
                        <p className="text-sm mt-3 opacity-90 line-clamp-3">
                          {award.story}
                        </p>
                      </div>

                      <div className="pt-3 border-t-2 border-current/20 flex items-center justify-between font-mono-label text-xs font-bold uppercase">
                        <span>{award.category}</span>
                        <span className="inline-flex items-center gap-1">
                          <span>Read receipt</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Receipt Tape Summary */}
              <div className="brutal-card bg-[#FAF6F0] text-[#120D16] p-6 sm:p-8 max-w-2xl mx-auto">
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#120D16] pb-3 mb-4">
                  <div className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase">
                    <Receipt className="w-4 h-4 text-[#FF1777]" aria-hidden="true" />
                    <span>HIBA // PROOF RECEIPT</span>
                  </div>
                  <span className="font-mono-label text-xs uppercase">
                    {filtered.length} ITEMS
                  </span>
                </div>

                <ul className="space-y-2.5 font-mono-label text-xs sm:text-sm">
                  {filtered.map((a) => (
                    <li
                      key={a.slug}
                      className="flex items-baseline justify-between gap-4 border-b border-dotted border-[#120D16]/30 pb-2"
                    >
                      <Link
                        to={`/awards/${a.slug}`}
                        className="font-bold hover:text-[#FF1777] underline-offset-4 hover:underline"
                      >
                        {a.receiptLine || a.title}
                      </Link>
                      <span className="shrink-0 tabular-nums">{a.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Leadership & Positions of Responsibility */}
              <div className="pt-4">
                <div className="mb-6">
                  <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777]">
                    Leadership &amp; Roles
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl uppercase mt-1">
                    Positions Held &amp; Ventures
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {leadershipRoles.map((role) => (
                    <div
                      key={role.id}
                      style={{ backgroundColor: role.color, color: role.textColor }}
                      className="brutal-card p-6 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Briefcase className="w-5 h-5" aria-hidden="true" />
                          <span className="font-mono-label text-xs font-bold uppercase px-2.5 py-1 rounded-sm bg-[#FAF6F0] text-[#120D16] border-2 border-[#120D16]">
                            {role.year}
                          </span>
                        </div>
                        <h3 className="font-bold text-xl leading-snug">
                          {role.title}
                        </h3>
                        <p className="font-mono-label text-xs uppercase mt-1 opacity-85">
                          {role.organization}
                        </p>
                        <p className="text-sm mt-3 opacity-90 leading-relaxed">
                          {role.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </ErrorBoundary>
      </div>
    </div>
  );
}
