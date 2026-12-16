import { Link, useParams } from 'react-router-dom';
import { Flame, Lightbulb, Quote } from 'lucide-react';
import { blogPosts } from '../data/blog';
import { usePageMeta } from '../utils/seo';
import { MediaPlaceholder } from '../components/MediaPlaceholder';
import { DetailFooterNav } from '../components/DetailFooterNav';
import type { ThinkingArticle } from '../components/ArticleReaderModal';

export function BlogDetailPage() {
  const { slug } = useParams();
  const articles = blogPosts as ThinkingArticle[];
  const idx = articles.findIndex((p) => p.slug === slug);
  const post = idx >= 0 ? articles[idx] : null;

  usePageMeta({
    title: post ? `${post.title} — The Thinking Room` : 'Post Not Found',
    description: post?.excerpt || 'Brand observation by Hiba.',
    path: `/blog/${slug || ''}`,
  });

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="brutal-card bg-[#B2ECEE] text-[#120D16] p-10">
          <h1 className="font-display text-3xl uppercase mb-3">
            Post not found
          </h1>
          <p className="mb-6 text-sm">
            That article slug doesn’t exist yet in The Thinking Room.
          </p>
          <Link
            to="/blog"
            className="brutal-btn bg-[#D4FF1E] text-[#120D16] px-6 py-3 text-sm font-bold inline-block"
          >
            ← Back to The Thinking Room
          </Link>
        </div>
      </div>
    );
  }

  const prevItem = idx > 0 ? articles[idx - 1] : null;
  const nextItem = idx < articles.length - 1 ? articles[idx + 1] : null;
  const moreLikeThis = articles
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3)
    .map((p) => ({
      slug: p.slug,
      title: p.title,
      subtitle: `${p.date} · ${p.readingTime}`,
    }));

  const coverInk = post.coverTextColor || '#FAF6F0';

  return (
    <div>
      {/* Header */}
      <section
        style={{ backgroundColor: post.coverColor || '#FA1680', color: coverInk }}
        className="border-b-[3px] border-[#120D16] dark:border-[#FF1777] py-14"
      >
        <div className="max-w-[920px] mx-auto px-4 sm:px-8">
          <Link
            to="/blog"
            className="font-mono-label text-xs font-bold uppercase underline inline-block mb-5"
          >
            ← Back to The Thinking Room
          </Link>

          <div className="font-mono-label text-xs font-bold uppercase opacity-90 mb-3">
            {post.category || post.tags[0]} · {post.readingTime} · {post.date}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl uppercase leading-tight text-balance">
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg opacity-95 max-w-2xl">
            {post.excerpt}
          </p>
        </div>
      </section>

      <article className="max-w-[920px] mx-auto px-4 sm:px-8 py-12 space-y-8">
        {post.coverImage && (
          <div className="brutal-card overflow-hidden">
            <MediaPlaceholder
              src={post.coverImage}
              alt={post.title}
              color={post.coverColor || '#FA1680'}
              aspectClass="aspect-[16/9]"
            />
          </div>
        )}

        <div className="brutal-card bg-white dark:bg-[#1A1324] text-[#120D16] dark:text-[#FAF6F0] p-6 sm:p-10 space-y-6">
          {post.content.map((block, i) => {
            if (block.type === 'subheading') {
              return (
                <h2
                  key={i}
                  className="font-display text-xl sm:text-2xl uppercase tracking-tight pt-3 border-t-2 border-dashed border-[#120D16]/20 dark:border-[#FAF6F0]/20"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'orderedList' && block.items) {
              return (
                <ol key={i} className="space-y-3 my-2">
                  {block.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="flex items-start gap-3.5 p-4 rounded-md border-2 border-[#120D16] dark:border-[#FF1777] bg-[#FAF6F0] dark:bg-[#0E0A14]"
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
                  key={i}
                  className="brutal-card-sm bg-[#FA1680] text-[#FAF6F0] p-6 my-4"
                >
                  <div className="font-mono-label text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 bg-[#120D16] text-[#D8FF16] px-2.5 py-1 rounded-sm mb-3">
                    <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{block.label || 'MY TAKE'}</span>
                  </div>
                  <p className="font-serif-accent italic text-xl sm:text-2xl leading-snug">
                    “{block.text}”
                  </p>
                </div>
              );
            }
            if (block.type === 'bigQuestion') {
              return (
                <div
                  key={i}
                  className="brutal-card-sm bg-[#D8FF16] text-[#120D16] p-6 my-4"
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
                  key={i}
                  className="brutal-card-sm bg-[#D4FF1E] text-[#120D16] p-6 my-4"
                >
                  <Quote
                    className="w-5 h-5 text-[#FF1777] mb-2"
                    aria-hidden="true"
                  />
                  <p className="font-serif-accent italic text-xl sm:text-2xl leading-snug">
                    “{block.text}”
                  </p>
                </blockquote>
              );
            }
            return (
              <p key={i} className="text-base sm:text-lg leading-relaxed">
                {block.text}
              </p>
            );
          })}
        </div>

        <DetailFooterNav
          backTo="/blog"
          backLabel="Back to The Thinking Room"
          prevItem={prevItem}
          nextItem={nextItem}
          basePath="/blog"
          moreLikeThis={moreLikeThis}
        />
      </article>
    </div>
  );
}
