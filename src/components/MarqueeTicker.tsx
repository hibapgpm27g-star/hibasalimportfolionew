import { site } from '../data/site';

export function MarqueeTicker({
  items = site.marqueeItems,
  bgClass = 'bg-[#D4FF1E] text-[#120D16]',
}: {
  items?: string[];
  bgClass?: string;
}) {
  const strip = items.join(' ✦ ') + ' ✦ ';

  return (
    <div
      aria-label="Core skills and slogans"
      className={`w-full overflow-hidden border-y-[3px] border-[#120D16] dark:border-[#FF1777] py-3.5 select-none no-print ${bgClass}`}
    >
      <div className="animate-marquee font-display text-lg md:text-2xl tracking-wide uppercase whitespace-nowrap">
        <span className="px-2">{strip}</span>
        <span className="px-2" aria-hidden="true">
          {strip}
        </span>
        <span className="px-2" aria-hidden="true">
          {strip}
        </span>
        <span className="px-2" aria-hidden="true">
          {strip}
        </span>
      </div>
    </div>
  );
}
