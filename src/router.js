export const BASE_URL = 'https://deryxen.ayusharyan.in';

export function normalizePathname(pathname) {
  if (!pathname || pathname === '/') return '/';
  const clean = pathname.replace(/\/+$/, '');
  return clean || '/';
}

export function parseRoute(pathname) {
  const path = normalizePathname(pathname);
  if (path === '/') {
    return { view: 'home', path: '/' };
  }
  if (path === '/about') {
    return { view: 'about', path: '/about' };
  }
  if (path === '/docs') {
    return { view: 'docs', path: '/docs', slug: 'introduction' };
  }
  if (path.startsWith('/docs/')) {
    const slug = path.slice('/docs/'.length).split('/')[0];
    return { view: 'docs', path: `/docs/${slug}`, slug: slug || 'introduction' };
  }
  if (path === '/changelog') {
    return { view: 'changelog', path: '/changelog', slug: null };
  }
  if (path.startsWith('/changelog/')) {
    const slug = path.slice('/changelog/'.length).split('/')[0];
    return {
      view: 'changelog',
      path: slug ? `/changelog/${slug}` : '/changelog',
      slug: slug || null,
    };
  }
  return { view: 'home', path: '/' };
}

export function applyRouteMetadata({ title, description, canonicalPath }) {
  if (typeof document === 'undefined') return;
  const canonicalUrl = canonicalPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${canonicalPath}`;

  document.title = title;

  const setMeta = (selector, attr, val) => {
    const el = document.querySelector(selector);
    if (el && val) el.setAttribute(attr, val);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('link[rel="canonical"]', 'href', canonicalUrl);
}
