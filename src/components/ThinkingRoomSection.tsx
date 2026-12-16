import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  blogPosts,
  marketingMindsetBanner,
  thinkingRoomIntro,
} from '../data/blog';
import { track } from '../utils/analytics';
import { ArticleReaderModal, ThinkingArticle } from './ArticleReaderModal';

function DecorativeStar({
  className = '',
  fill = 'currentColor',
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill={fill}
    >
      <path d="M12 1.5L14.7 8.4L22 9.2L16.4 14L18.1 21.3L12 17.4L5.9 21.3L7.6 14L2 9.2L9.3 8.4L12 1.5Z" />
    </svg>
  );
}

export function ThinkingRoomSection() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const articles = blogPosts as ThinkingArticle[];

  return (
    <div>
      {/* 03 / THE THINKING ROOM */}
      <section
        aria-labelledby="thinking-room-heading"
        className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-12 sm:pt-16 pb-14"
      >
        {/* Editorial Intro Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#120D16] text-[#D8FF16] px-3 py-1 rounded-sm inline-flex items-center gap-2 border-2 border-[#120D16] dark:border-[#D8FF16]">
            <span>
              {thinkingRoomIntro.sectionNumber} / {thinkingRoomIntro.sectionName}
            </span>
          </span>

          <h1
            id="thinking-room-heading"
            className="font-display text-4xl sm:text-6xl uppercase leading-[0.98] mt-4 text-[#120D16] dark:text-[#FAF6F0] text-balance"
          >
            {thinkingRoomIntro.mainHeading}
          </h1>

          <div className="mt-5 space-y-3 text-base sm:text-lg leading-relaxed text-[#120D16]/90 dark:text-[#FAF6F0]/90 font-medium">
            {thinkingRoomIntro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {/* 2-Column Editorial Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {articles.map((post) => {
            const isDarkCoverText =
              post.coverColor.toUpperCase() === '#D8FF16' ||
              post.coverTextColor?.toUpperCase() === '#120D16';
            const coverInk = isDarkCoverText ? '#120D16' : '#FAF6F0';

            return (
              <article
                key={post.slug}
                className="group rounded-lg border-[3px] border-[#120D16] dark:border-[#FF1777] shadow-[6px_6px_0px_#120D16] dark:shadow-[6px_6px_0px_#FF1777] bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] overflow-hidden flex flex-col justify-between transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#120D16] dark:hover:shadow-[10px_10px_0px_#D8FF16]"
              >
                <button
                  type="button"
                  onClick={() => {
                    track('thinking_room_open', { slug: post.slug });
                    setActiveSlug(post.slug);
                  }}
                  className="text-left w-full h-full flex flex-col justify-between cursor-pointer focus-visible:outline-none"
                >
                  <div className="w-full">
                    {/* Colourful Typography-Led Cover with Dashed Inner Border */}
                    <div
                      style={{
                        backgroundColor: post.coverColor,
                        color: coverInk,
                      }}
                      className="p-3.5 sm:p-4 border-b-[3px] border-[#120D16] dark:border-[#FF1777]"
                    >
                      <div
                        style={{
                          borderColor: isDarkCoverText
                            ? 'rgba(18, 13, 22, 0.48)'
                            : 'rgba(250, 246, 240, 0.55)',
                        }}
                        className="border-2 border-dashed rounded-md p-5 sm:p-6 min-h-[205px] flex flex-col justify-between relative overflow-hidden"
                      >
                        {/* Top row: Category Pill + Decorative Star */}
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`font-mono-label text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border-2 border-[#120D16] ${
                              isDarkCoverText
                                ? 'bg-[#120D16] text-[#D8FF16]'
                                : 'bg-[#FAF6F0] text-[#120D16]'
                            }`}
                          >
                            {post.category}
                          </span>

                          <div className="flex items-center gap-1.5">
                            <DecorativeStar
                              className="w-5 h-5 transition-transform duration-300 ease-out group-hover:rotate-45 group-hover:scale-110"
                              fill={coverInk}
                            />
                            <DecorativeStar
                              className="w-3.5 h-3.5 opacity-80 transition-transform duration-300 ease-out group-hover:-rotate-45"
                              fill={coverInk}
                            />
                          </div>
                        </div>

                        {/* Centerpiece Cover Typography */}
                        <div className="my-5">
                          <p className="font-display text-2xl sm:text-3xl uppercase leading-[1.05] tracking-tight">
                            {post.coverText}
                          </p>
                        </div>

                        {/* Bottom Index Tag */}
                        <div className="flex items-center justify-between font-mono-label text-[11px] font-bold uppercase tracking-widest opacity-85">
                          <span>ESSAY {post.number || '01'}</span>
                          <span>THE THINKING ROOM</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Metadata + Title + Summary */}
                    <div className="p-6">
                      <div className="font-mono-label text-xs font-bold uppercase tracking-wider opacity-75">
                        {post.readingTime} · {post.date}
                      </div>

                      <h2 className="font-bold text-xl sm:text-2xl mt-2 leading-snug group-hover:text-[#FA1680] dark:group-hover:text-[#D8FF16] transition-colors">
                        {post.title}
                      </h2>

                      <p className="text-sm sm:text-base opacity-85 mt-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Read Article Footer Indicator */}
                  <div className="px-6 pb-6 pt-1 font-mono-label text-xs font-bold uppercase inline-flex items-center gap-2 text-[#FA1680] dark:text-[#D8FF16]">
                    <span>Read article</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* 04 / MY MARKETING MINDSET — Full-Width Neon Lime Banner */}
      <section
        aria-labelledby="marketing-mindset-heading"
        className="w-full bg-[#D8FF16] text-[#120D16] border-y-[3px] border-[#120D16] py-14 sm:py-16"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8">
          <div className="rounded-lg border-[3px] border-[#120D16] bg-[#FAF6F0] shadow-[8px_8px_0px_#120D16] p-6 sm:p-10 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#120D16] text-[#D8FF16] px-3 py-1 rounded-sm">
                {marketingMindsetBanner.sectionNumber} /{' '}
                {marketingMindsetBanner.sectionLabel}
              </span>
              <div className="flex items-center gap-2">
                <DecorativeStar className="w-5 h-5" fill="#FA1680" />
                <DecorativeStar className="w-4 h-4" fill="#120D16" />
              </div>
            </div>

            <h2
              id="marketing-mindset-heading"
              className="font-display text-3xl sm:text-5xl uppercase leading-none text-[#120D16]"
            >
              {marketingMindsetBanner.heading}
            </h2>

            <div className="mt-5 space-y-3 text-base sm:text-lg max-w-3xl leading-relaxed font-medium text-[#120D16]/90">
              {marketingMindsetBanner.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t-[3px] border-dashed border-[#120D16]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-xl sm:text-2xl uppercase tracking-tight text-[#120D16]">
                  {marketingMindsetBanner.statement}
                </p>
                <p className="font-serif-accent italic text-lg sm:text-xl mt-1 text-[#FA1680] font-semibold">
                  {marketingMindsetBanner.subStatement}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Modal Article Reader */}
      <ArticleReaderModal
        posts={articles}
        activeSlug={activeSlug}
        onClose={() => setActiveSlug(null)}
        onSelectSlug={(slug) => setActiveSlug(slug)}
      />
    </div>
  );
}
