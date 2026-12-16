import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Flame, Lightbulb, Sparkles, X } from 'lucide-react';
import { track } from '../utils/analytics';

export interface ArticleBlock {
  type: 'paragraph' | 'subheading' | 'orderedList' | 'take' | 'bigQuestion' | 'pullQuote';
  text?: string;
  label?: string;
  items?: string[];
}

export interface ThinkingArticle {
  slug: string;
  number?: string;
  category?: string;
  title: string;
  date: string;
  readingTime: string;
  tags: string[];
  coverText?: string;
  excerpt: string;
  coverImage?: string;
  coverColor: string;
  coverTextColor?: string;
  content: ArticleBlock[];
}

interface ArticleReaderModalProps {
  posts: ThinkingArticle[];
  activeSlug: string | null;
  onClose: () => void;
  onSelectSlug: (slug: string) => void;
}

export function ArticleReaderModal({
  posts,
  activeSlug,
  onClose,
  onSelectSlug,
}: ArticleReaderModalProps) {
  const [isClosing, setIsClosing] = useState(false);
  const [progress, setProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = activeSlug
    ? posts.findIndex((p) => p.slug === activeSlug)
    : -1;
  const article = activeIndex >= 0 ? posts[activeIndex] : null;
  const prevArticle = activeIndex > 0 ? posts[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex < posts.length - 1
      ? posts[activeIndex + 1]
      : null;

  const triggerClose = useCallback(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onClose();
      return;
    }
    setIsClosing(true);
    window.setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 180);
  }, [onClose]);

  useEffect(() => {
    if (!article) return;
    setIsClosing(false);
    setProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerClose();
      } else if (e.key === 'ArrowLeft' && prevArticle) {
        onSelectSlug(prevArticle.slug);
      } else if (e.key === 'ArrowRight' && nextArticle) {
        onSelectSlug(nextArticle.slug);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, prevArticle, nextArticle, onSelectSlug, triggerClose]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollable = el.scrollHeight - el.clientHeight;
    if (scrollable <= 0) {
      setProgress(100);
      return;
    }
    const pct = Math.min(
      100,
      Math.max(0, Math.round((el.scrollTop / scrollable) * 100))
    );
    setProgress(pct);
  };

  if (!article) return null;

  const coverInk = article.coverTextColor || '#FAF6F0';
  const isLimeCover =
    article.coverColor.toUpperCase() === '#D8FF16' ||
    coverInk.toUpperCase() === '#120D16';

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#120D16]/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6 ${
        isClosing ? 'thinking-backdrop-exit' : 'thinking-backdrop-enter'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) triggerClose();
      }}
    >
      <div
        className={`w-full max-w-4xl max-h-[94vh] bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] border-[3px] border-[#120D16] dark:border-[#FF1777] shadow-[10px_10px_0px_#120D16] dark:shadow-[10px_10px_0px_#FF1777] rounded-lg flex flex-col overflow-hidden ${
          isClosing ? 'thinking-panel-exit' : 'thinking-panel-enter'
        }`}
      >
        {/* Sticky Reader Toolbar + Reading Progress Bar */}
        <header className="shrink-0 bg-[#FAF6F0] dark:bg-[#120D16] border-b-[3px] border-[#120D16] dark:border-[#FF1777]">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={triggerClose}
              className="inline-flex items-center gap-2 font-mono-label text-xs font-bold uppercase px-3 py-1.5 rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D8FF16] hover:text-[#120D16] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to articles</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="font-mono-label text-[11px] font-bold uppercase opacity-80 hidden sm:inline">
                {progress}% READ · {article.readingTime}
              </span>
              <button
                type="button"
                onClick={triggerClose}
                aria-label="Close article reader"
                className="w-9 h-9 rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#FA1680] hover:text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Live Reading Progress Track */}
          <div
            className="h-2 w-full bg-[#120D16]/10 dark:bg-[#FAF6F0]/15 border-t-2 border-[#120D16] dark:border-[#FF1777]"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Article reading progress"
          >
            <div
              className="h-full transition-[width] duration-100 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor:
                  article.coverColor === '#D8FF16' ? '#FA1680' : '#D8FF16',
              }}
            />
          </div>
        </header>

        {/* Scrollable Editorial Article Content */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8 space-y-8"
        >
          {/* Colourful Typography Cover Hero inside Reader */}
          <div
            style={{
              backgroundColor: article.coverColor,
              color: coverInk,
            }}
            className="rounded-lg border-[3px] border-[#120D16] shadow-[6px_6px_0px_#120D16] p-3 sm:p-4"
          >
            <div
              style={{
                borderColor: isLimeCover
                  ? 'rgba(18, 13, 22, 0.45)'
                  : 'rgba(250, 246, 240, 0.5)',
              }}
              className="border-2 border-dashed rounded-md p-5 sm:p-8 relative overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span
                  className={`font-mono-label text-[11px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm border-2 border-[#120D16] ${
                    isLimeCover
                      ? 'bg-[#120D16] text-[#D8FF16]'
                      : 'bg-[#FAF6F0] text-[#120D16]'
                  }`}
                >
                  {article.category || article.tags[0]}
                </span>

                <span className="font-mono-label text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {article.readingTime} · {article.date}
                  </span>
                </span>
              </div>

              {article.coverText && (
                <p className="font-mono-label text-xs sm:text-sm font-bold uppercase tracking-[0.2em] opacity-85 mb-2">
                  {article.coverText}
                </p>
              )}

              <h2
                id="article-reader-title"
                className="font-display text-2xl sm:text-4xl lg:text-[42px] uppercase leading-[1.06] text-balance"
              >
                {article.title}
              </h2>

              <p className="mt-4 text-sm sm:text-base font-medium opacity-95 max-w-2xl leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>

          {/* Article Body */}
          <div className="max-w-3xl mx-auto space-y-6">
            {article.content.map((block, idx) => {
              if (block.type === 'subheading') {
                return (
                  <h3
                    key={idx}
                    className="font-display text-xl sm:text-2xl uppercase tracking-tight pt-3 border-t-2 border-dashed border-[#120D16]/20 dark:border-[#FAF6F0]/20 text-[#120D16] dark:text-[#FAF6F0]"
                  >
                    {block.text}
                  </h3>
                );
              }

              if (block.type === 'orderedList' && block.items) {
                return (
                  <ol key={idx} className="space-y-3 my-2">
                    {block.items.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-3.5 p-4 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] shadow-[3px_3px_0px_#120D16] dark:shadow-[3px_3px_0px_#FF1777]"
                      >
                        <span className="font-mono-label text-xs font-bold shrink-0 w-7 h-7 rounded-sm bg-[#D8FF16] text-[#120D16] border-2 border-[#120D16] flex items-center justify-center mt-0.5">
                          {String(itemIdx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm sm:text-base leading-relaxed font-medium">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ol>
                );
              }

              if (block.type === 'take') {
                return (
                  <div
                    key={idx}
                    className="rounded-lg border-[3px] border-[#120D16] shadow-[5px_5px_0px_#120D16] bg-[#FA1680] text-[#FAF6F0] p-5 sm:p-6 my-6"
                  >
                    <div className="font-mono-label text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 bg-[#120D16] text-[#D8FF16] px-2.5 py-1 rounded-sm mb-3">
                      <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{block.label || 'MY TAKE'}</span>
                    </div>
                    <p className="font-serif-accent italic text-lg sm:text-2xl leading-snug">
                      “{block.text}”
                    </p>
                  </div>
                );
              }

              if (block.type === 'bigQuestion') {
                return (
                  <div
                    key={idx}
                    className="rounded-lg border-[3px] border-[#120D16] shadow-[5px_5px_0px_#120D16] bg-[#D8FF16] text-[#120D16] p-5 sm:p-6 my-6"
                  >
                    <div className="font-mono-label text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 bg-[#120D16] text-[#D8FF16] px-2.5 py-1 rounded-sm mb-3">
                      <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{block.label || 'THE BIG QUESTION'}</span>
                    </div>
                    <p className="font-bold text-lg sm:text-xl leading-snug">
                      {block.text}
                    </p>
                  </div>
                );
              }

              if (block.type === 'pullQuote') {
                return (
                  <blockquote
                    key={idx}
                    className="rounded-md border-2 border-[#120D16] bg-[#D8FF16] text-[#120D16] p-5 shadow-[4px_4px_0px_#120D16]"
                  >
                    <p className="font-serif-accent italic text-lg sm:text-xl leading-snug">
                      “{block.text}”
                    </p>
                  </blockquote>
                );
              }

              return (
                <p
                  key={idx}
                  className="text-base sm:text-lg leading-relaxed opacity-95"
                >
                  {block.text}
                </p>
              );
            })}
          </div>

          {/* Previous / Next Article Navigation */}
          <footer className="max-w-3xl mx-auto pt-6 border-t-[3px] border-[#120D16] dark:border-[#FF1777] space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => {
                    track('thinking_room_nav', {
                      direction: 'prev',
                      slug: prevArticle.slug,
                    });
                    onSelectSlug(prevArticle.slug);
                  }}
                  className="text-left p-4 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] hover:bg-[#D8FF16] hover:text-[#120D16] dark:hover:bg-[#D8FF16] dark:hover:text-[#120D16] transition-colors shadow-[4px_4px_0px_#120D16] cursor-pointer"
                >
                  <span className="font-mono-label text-[11px] font-bold uppercase opacity-75 inline-flex items-center gap-1">
                    <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                    <span>Previous article</span>
                  </span>
                  <p className="font-bold text-sm sm:text-base mt-1 leading-snug">
                    {prevArticle.title}
                  </p>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextArticle ? (
                <button
                  type="button"
                  onClick={() => {
                    track('thinking_room_nav', {
                      direction: 'next',
                      slug: nextArticle.slug,
                    });
                    onSelectSlug(nextArticle.slug);
                  }}
                  className="text-left sm:text-right p-4 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-white dark:bg-[#0E0A14] hover:bg-[#D8FF16] hover:text-[#120D16] dark:hover:bg-[#D8FF16] dark:hover:text-[#120D16] transition-colors shadow-[4px_4px_0px_#120D16] cursor-pointer"
                >
                  <span className="font-mono-label text-[11px] font-bold uppercase opacity-75 inline-flex items-center gap-1">
                    <span>Next article</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <p className="font-bold text-sm sm:text-base mt-1 leading-snug">
                    {nextArticle.title}
                  </p>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}
            </div>

            <div className="flex justify-center pt-1 pb-2">
              <button
                type="button"
                onClick={triggerClose}
                className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-6 py-2.5 text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to articles</span>
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
