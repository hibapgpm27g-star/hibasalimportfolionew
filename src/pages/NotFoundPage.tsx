import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

export function NotFoundPage() {
  usePageMeta({
    title: '404 — Page Not Found',
    description: 'That route does not exist on Hiba’s portfolio.',
    path: '/404',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-8 py-24 text-center">
      <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-8 sm:p-12">
        <span className="font-mono-label text-xs font-bold uppercase tracking-widest bg-[#FAF6F0] px-3 py-1 rounded-sm border-2 border-[#120D16] inline-block mb-4">
          404 / OFF THE BRIEF
        </span>
        <h1 className="font-display text-4xl sm:text-6xl uppercase leading-none mb-4">
          WRONG TURN
        </h1>
        <p className="text-base sm:text-lg font-medium mb-8">
          That page doesn’t exist—or it’s still sitting in my sketchbook.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="brutal-btn bg-[#FF1777] text-[#FAF6F0] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back home</span>
          </Link>
          <Link
            to="/projects"
            className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Explore case files</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
