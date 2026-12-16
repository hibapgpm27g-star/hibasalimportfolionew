import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface RelatedItem {
  slug: string;
  title: string;
  subtitle?: string;
}

interface DetailFooterNavProps {
  backTo: string;
  backLabel: string;
  prevItem?: { slug: string; title: string } | null;
  nextItem?: { slug: string; title: string } | null;
  basePath: string;
  moreLikeThis?: RelatedItem[];
}

export function DetailFooterNav({
  backTo,
  backLabel,
  prevItem,
  nextItem,
  basePath,
  moreLikeThis = [],
}: DetailFooterNavProps) {
  return (
    <section className="mt-14 pt-10 border-t-[3px] border-[#120D16] dark:border-[#FF1777] space-y-10">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <Link
          to={backTo}
          className="brutal-btn bg-[#FAF6F0] text-[#120D16] px-5 py-2.5 text-sm font-bold inline-flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          {prevItem && (
            <Link
              to={`${basePath}/${prevItem.slug}`}
              className="brutal-btn bg-[#B2ECEE] text-[#120D16] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 max-w-[230px]"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Prev: {prevItem.title}</span>
            </Link>
          )}
          {nextItem && (
            <Link
              to={`${basePath}/${nextItem.slug}`}
              className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2 max-w-[230px]"
            >
              <span className="truncate">Next: {nextItem.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {moreLikeThis.length > 0 && (
        <div>
          <h3 className="font-mono-label text-xs font-bold uppercase tracking-widest mb-4 text-[#FF1777]">
            More like this
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {moreLikeThis.map((item) => (
              <Link
                key={item.slug}
                to={`${basePath}/${item.slug}`}
                className="brutal-card-sm bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-5 hover:bg-[#D4FF1E] hover:text-[#120D16] dark:hover:bg-[#FF1777] dark:hover:text-[#FAF6F0] transition-colors block"
              >
                <div className="font-bold text-base mb-1">{item.title}</div>
                {item.subtitle && (
                  <div className="text-xs opacity-75">{item.subtitle}</div>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
