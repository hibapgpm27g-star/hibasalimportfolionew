import { Link } from 'react-router-dom';
import { track } from '../utils/analytics';

/**
 * Floating animated pixel-art Hiba waving on the bottom-right side across
 * every page, staying pinned in the same spot while scrolling.
 */
export function FloatingPixelAvatar() {
  return (
    <Link
      to="/about"
      onClick={() => track('floating_pixel_avatar_click')}
      aria-label="Meet Hiba — open About page"
      className="group fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end no-print select-none focus-visible:rounded-md"
    >
      {/* Playful hover speech bubble */}
      <span
        aria-hidden="true"
        className="mb-1 px-2.5 py-1 rounded-sm border-2 border-[#120D16] dark:border-[#FAF6F0] bg-[#D4FF1E] text-[#120D16] font-mono-label text-[10px] font-bold uppercase tracking-wider shadow-[3px_3px_0px_#120D16] dark:shadow-[3px_3px_0px_#FF1777] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 pointer-events-none whitespace-nowrap"
      >
        Hey! I&apos;m Hiba 👋
      </span>

      <img
        src="/assets/pixel-hiba-wave.gif"
        alt="Animated pixel art Hiba waving hello"
        width={84}
        height={112}
        style={{ imageRendering: 'pixelated' }}
        className="w-16 h-auto sm:w-20 md:w-[84px] drop-shadow-[3px_4px_0px_rgba(18,13,22,0.45)] transition-transform duration-200 group-hover:scale-105 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}
