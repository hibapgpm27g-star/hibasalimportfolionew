import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Move, RotateCcw, Shuffle, Sparkles, X } from 'lucide-react';
import { awards } from '../data/awards';
import { buildStickerBoard, CATEGORY_COLORS } from '../data/stickers';
import { usePageMeta } from '../utils/seo';
import { track } from '../utils/analytics';

interface StickerItem {
  id: string;
  label: string;
  category: string;
  bg: string;
  textColor: string;
  x: number;
  y: number;
  rotate: number;
  story: string;
  to?: string;
}

export function StickerBoardPage() {
  usePageMeta({
    title: 'Sticker Board — Things I Like',
    description:
      'Interactive draggable sticker pinboard of Hiba’s skills, tools, mindset quotes, and creative life.',
    path: '/sticker-board',
  });

  const navigate = useNavigate();

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [items, setItems] = useState<StickerItem[]>(() =>
    buildStickerBoard(awards, 0, isMobile)
  );
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [storyModalSticker, setStoryModalSticker] = useState<StickerItem | null>(
    null
  );
  const [zOrder, setZOrder] = useState<string[]>(() =>
    buildStickerBoard(awards, 0, false).map((s) => s.id)
  );

  // Re-space grid cleanly when breakpoint changes
  useEffect(() => {
    const fresh = buildStickerBoard(awards, shuffleSeed, isMobile);
    setItems(fresh);
    setZOrder(fresh.map((s) => s.id));
  }, [isMobile, shuffleSeed]);

  // Esc closes double-click story popup
  useEffect(() => {
    if (!storyModalSticker) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStoryModalSticker(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [storyModalSticker]);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  const categories = useMemo(() => {
    const present = new Set(items.map((s) => s.category).filter(Boolean));
    const ordered = [
      'Achievements',
      'Skills',
      'Tools',
      'Quotes',
      'Beyond work',
      'CTA',
    ].filter((c) => present.has(c));
    return ['All', ...ordered];
  }, [items]);

  const visibleStickers = useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter((s) => s.category === selectedCategory);
  }, [items, selectedCategory]);

  const activeSticker = items.find((s) => s.id === activeId) || items[0] || null;

  const bringToFront = (id: string) => {
    setZOrder((prev) => [...prev.filter((item) => item !== id), id]);
  };

  const clamp = (val: number, min: number, max: number) =>
    Math.min(max, Math.max(min, val));

  const onPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    sticker: StickerItem
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    bringToFront(sticker.id);
    dragState.current = {
      id: sticker.id,
      startX: e.clientX,
      startY: e.clientY,
      origX: sticker.x,
      origY: sticker.y,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragState.current;
    if (!drag || !boardRef.current) return;

    const dxPx = e.clientX - drag.startX;
    const dyPx = e.clientY - drag.startY;
    if (Math.abs(dxPx) > 4 || Math.abs(dyPx) > 4) {
      drag.moved = true;
    }

    const rect = boardRef.current.getBoundingClientRect();
    const dxPct = (dxPx / rect.width) * 100;
    const dyPct = (dyPx / rect.height) * 100;

    setItems((prev) =>
      prev.map((s) =>
        s.id === drag.id
          ? {
              ...s,
              x: clamp(drag.origX + dxPct, 3, isMobile ? 54 : 76),
              // Keep safe bottom clearance above the floating 30-second version button
              y: clamp(drag.origY + dyPct, 7, 78),
            }
          : s
      )
    );
  };

  const onPointerUp = (sticker: StickerItem) => {
    const drag = dragState.current;
    dragState.current = null;
    if (drag && !drag.moved) {
      setActiveId(sticker.id);
      track('sticker_click', { id: sticker.id });
      if (sticker.to) {
        navigate(sticker.to);
      }
    } else if (drag?.moved) {
      track('sticker_moved', { id: sticker.id });
    }
  };

  const onStickerDoubleClick = (sticker: StickerItem) => {
    setActiveId(sticker.id);
    setStoryModalSticker(sticker);
    track('sticker_story_popup', { id: sticker.id });
  };

  const onStickerKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    sticker: StickerItem
  ) => {
    const step = e.shiftKey ? 8 : 3;
    let dx = 0;
    let dy = 0;
    if (e.key === 'ArrowLeft') dx = -step;
    if (e.key === 'ArrowRight') dx = step;
    if (e.key === 'ArrowUp') dy = -step;
    if (e.key === 'ArrowDown') dy = step;

    if (dx !== 0 || dy !== 0) {
      e.preventDefault();
      bringToFront(sticker.id);
      setItems((prev) =>
        prev.map((s) =>
          s.id === sticker.id
            ? {
                ...s,
                x: clamp(s.x + dx, 3, isMobile ? 54 : 76),
                y: clamp(s.y + dy, 7, 78),
              }
            : s
        )
      );
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (sticker.to) {
        navigate(sticker.to);
      } else {
        setActiveId(sticker.id);
        setStoryModalSticker(sticker);
        bringToFront(sticker.id);
      }
    }
  };

  const shuffleBoard = () => {
    const nextSeed = shuffleSeed + 1;
    setShuffleSeed(nextSeed);
    setSelectedCategory('All');
    setActiveId(null);
    track('sticker_board_shuffle');
  };

  const resetBoard = () => {
    setShuffleSeed(0);
    const fresh = buildStickerBoard(awards, 0, isMobile);
    setItems(fresh);
    setZOrder(fresh.map((s) => s.id));
    setSelectedCategory('All');
    setActiveId(null);
    track('sticker_board_reset');
  };

  return (
    <div className="pb-16">
      {/* Ice Aqua Header */}
      <section className="bg-[#B2ECEE] text-[#120D16] border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#FAF6F0] px-3 py-1 rounded-sm border-2 border-[#120D16] inline-block">
              07 / INTERACTIVE PINBOARD
            </span>
            <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mt-4">
              THINGS I LIKE. MOVE THEM AROUND.
            </h1>
            <p className="mt-3 text-base sm:text-lg max-w-2xl font-bold">
              A few things that shape how I work.
            </p>
            <p className="mt-1.5 text-sm max-w-2xl opacity-85">
              Drag any sticker or use arrow keys to arrange the board. Double-click
              any sticker for the one-line story behind it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={shuffleBoard}
              className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
            >
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
            <button
              type="button"
              onClick={resetBoard}
              className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 space-y-6">
        {/* Category Filters & Colour Meaning Legend */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter stickers by category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const colorMeta =
                cat !== 'All'
                  ? CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS]
                  : null;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] font-mono-label text-xs font-bold uppercase transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 ${
                    active
                      ? 'bg-[#FF1777] text-[#FAF6F0] shadow-[3px_3px_0px_#120D16]'
                      : 'bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] hover:bg-[#D4FF1E] hover:text-[#120D16]'
                  }`}
                >
                  {colorMeta && (
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-xs border border-[#120D16]"
                      style={{ backgroundColor: colorMeta.bg }}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-label text-xs font-bold uppercase opacity-75">
            Showing {visibleStickers.length} of {items.length} active stickers
          </span>
        </div>

        {/* Interactive Board + Story Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Draggable Canvas with generous bottom padding safe from "30-Second Version" */}
          <div className="lg:col-span-8">
            <div
              ref={boardRef}
              aria-label="Interactive sticker pinboard canvas"
              className="relative brutal-card sticker-dots-bg min-h-[880px] md:min-h-[680px] pb-28 sm:pb-32 w-full overflow-hidden touch-none select-none"
            >
              <div className="absolute top-3 left-3 z-0 bg-[#FAF6F0]/95 text-[#120D16] px-3 py-1 rounded-sm border-2 border-[#120D16] font-mono-label text-[11px] font-bold uppercase inline-flex items-center gap-1.5 pointer-events-none">
                <Move className="w-3.5 h-3.5 text-[#FF1777]" aria-hidden="true" />
                <span>Drag · Double-click for story</span>
              </div>

              {visibleStickers.map((stk) => {
                const isSelected = activeId === stk.id;
                const zIdx = Math.max(10, zOrder.indexOf(stk.id) + 10);
                return (
                  <button
                    key={stk.id}
                    type="button"
                    onPointerDown={(e) => onPointerDown(e, stk)}
                    onPointerMove={onPointerMove}
                    onPointerUp={() => onPointerUp(stk)}
                    onDoubleClick={() => onStickerDoubleClick(stk)}
                    onKeyDown={(e) => onStickerKeyDown(e, stk)}
                    aria-label={`${stk.label} (${stk.category}). Double-click for story or use Arrow keys to move.`}
                    style={{
                      left: `${stk.x}%`,
                      top: `${stk.y}%`,
                      backgroundColor: stk.bg,
                      color: stk.textColor,
                      transform: `rotate(${stk.rotate}deg)`,
                      zIndex: isSelected ? 35 : zIdx,
                    }}
                    className={`absolute cursor-grab active:cursor-grabbing px-3 py-2 rounded-md border-[2.5px] border-[#120D16] font-bold text-[11px] sm:text-xs max-w-[43%] md:max-w-[21%] text-left leading-snug transition-shadow ${
                      isSelected
                        ? 'shadow-[6px_6px_0px_#120D16] ring-4 ring-[#FF1777]'
                        : 'shadow-[4px_4px_0px_#120D16] hover:shadow-[6px_6px_0px_#120D16]'
                    }`}
                  >
                    {stk.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Sticker Story Card & Quick Index */}
          <div className="lg:col-span-4 space-y-5">
            {activeSticker ? (
              <div className="brutal-card bg-[#FAF6F0] text-[#120D16] p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activeSticker.category}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveId(null)}
                    aria-label="Close sticker note"
                    className="w-8 h-8 rounded-sm border-2 border-[#120D16] bg-[#D4FF1E] flex items-center justify-center"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div
                  style={{
                    backgroundColor: activeSticker.bg,
                    color: activeSticker.textColor,
                  }}
                  className="inline-block px-4 py-2 rounded-md border-2 border-[#120D16] shadow-[3px_3px_0px_#120D16] font-bold text-sm mb-4"
                >
                  {activeSticker.label}
                </div>

                <p className="text-base leading-relaxed font-medium">
                  {activeSticker.story}
                </p>

                {activeSticker.to && (
                  <Link
                    to={activeSticker.to}
                    className="mt-4 brutal-btn bg-[#FF5A1F] text-[#FAF6F0] px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <span>Go to Contact</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            ) : (
              <div className="brutal-card bg-[#D4FF1E] text-[#120D16] p-6">
                <p className="font-bold text-base">
                  Double-click any sticker on the pinboard to pop open the
                  story behind it.
                </p>
              </div>
            )}

            {/* Quick Index List */}
            <div className="brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-5">
              <div className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] mb-3">
                Active Stickers ({visibleStickers.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {visibleStickers.map((stk) => (
                  <button
                    key={stk.id}
                    type="button"
                    onClick={() => {
                      setActiveId(stk.id);
                      bringToFront(stk.id);
                    }}
                    onDoubleClick={() => onStickerDoubleClick(stk)}
                    className={`px-3 py-1.5 rounded-sm border-2 text-xs font-bold transition-colors text-left ${
                      activeSticker?.id === stk.id
                        ? 'bg-[#FF1777] text-[#FAF6F0] border-[#120D16]'
                        : 'bg-[#FAF6F0] text-[#120D16] border-[#120D16] hover:bg-[#D4FF1E]'
                    }`}
                  >
                    {stk.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Double-Click One-Line Story Popup */}
      {storyModalSticker && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sticker-popup-title"
          onClick={() => setStoryModalSticker(null)}
          className="fixed inset-0 z-[100] bg-[#120D16]/75 backdrop-blur-xs flex items-center justify-center p-4 no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="brutal-card bg-[#FAF6F0] dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] w-full max-w-md p-6 relative"
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <span className="font-mono-label text-xs font-bold uppercase tracking-widest text-[#FF1777] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{storyModalSticker.category}</span>
              </span>
              <button
                type="button"
                onClick={() => setStoryModalSticker(null)}
                aria-label="Close sticker story popup"
                className="w-9 h-9 rounded-md border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#D4FF1E] text-[#120D16] flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div
              id="sticker-popup-title"
              style={{
                backgroundColor: storyModalSticker.bg,
                color: storyModalSticker.textColor,
              }}
              className="inline-block px-4 py-2 rounded-md border-2 border-[#120D16] shadow-[3px_3px_0px_#120D16] font-bold text-base mb-4"
            >
              {storyModalSticker.label}
            </div>

            <p className="text-base leading-relaxed font-medium">
              {storyModalSticker.story}
            </p>

            {storyModalSticker.to && (
              <div className="mt-5">
                <Link
                  to={storyModalSticker.to}
                  onClick={() => setStoryModalSticker(null)}
                  className="brutal-btn bg-[#FF5A1F] text-[#FAF6F0] px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2"
                >
                  <span>Go to Contact</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
