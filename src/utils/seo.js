// ============================================================================
// SEO HELPER — Updates document <title>, meta description, OG, Twitter & canonical
// on every route change, pulling from page props or item data.
// ============================================================================
import { useEffect } from 'react';
import { site } from '../data/site';

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageMeta({ title, description, path = '' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.brandName}` : site.seo.defaultTitle;
    const desc = description || site.seo.defaultDescription;
    const baseUrl = site.seo.siteUrl || window.location.origin;
    const canonicalUrl = `${baseUrl.replace(/\/$/, '')}/#${path || '/'}`;

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', desc);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [title, description, path]);
}
