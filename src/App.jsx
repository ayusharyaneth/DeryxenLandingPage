import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import BackToTop from './components/BackToTop';
import CapabilitiesStatusSection from './components/CapabilitiesStatusSection';
import DownloadSection from './components/DownloadSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import MobileBottomNav from './components/MobileBottomNav';
import { findDocArticle } from './data/docsData';
import AboutPage from './pages/AboutPage';
import ChangelogPage from './pages/ChangelogPage';
import DocsPage from './pages/DocsPage';
import { applyRouteMetadata, normalizePathname, parseRoute } from './router';

const THEME_KEY = 'deryxen-theme';

function readStoredTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState(readStoredTheme);
  const [route, setRoute] = useState(() =>
    parseRoute(typeof window !== 'undefined' ? window.location.pathname : '/'),
  );
  const [pendingHash, setPendingHash] = useState(null);
  const [docsDrawerOpen, setDocsDrawerOpen] = useState(false);
  const docsMenuBtnRef = useRef(null);

  useEffect(() => {
    setDocsDrawerOpen(false);
  }, [route.view, route.slug]);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('theme-dark', theme === 'dark');
    root.classList.toggle('theme-light', theme === 'light');
    root.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b0e14' : '#f8f7f4');
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* Continue cleanly when storage is unavailable. */
    }
  }, [theme]);

  // Listen to browser back/forward history changes
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      setPendingHash(window.location.hash || null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Synchronize document title, descriptions, Open Graph, and canonical URL per route
  useEffect(() => {
    if (route.view === 'about') {
      applyRouteMetadata({
        title: 'About Deryxen — Crafted for Seamless Efficiency.',
        description:
          'Learn how Deryxen focuses on practical Windows 11 system optimization and maintenance with Memory Optimizer and Drive Cleaner.',
        canonicalPath: '/about',
      });
      return;
    }

    if (route.view === 'docs') {
      const article = findDocArticle(route.slug);
      applyRouteMetadata({
        title: article
          ? `${article.title} — Deryxen Docs`
          : 'Deryxen Documentation — Crafted for Seamless Efficiency.',
        description:
          article?.description ||
          'Guides, Windows 11 system requirements, Memory Optimizer and Drive Cleaner documentation, and troubleshooting for Deryxen.',
        canonicalPath: route.path,
      });
      return;
    }

    if (route.view === 'changelog') {
      applyRouteMetadata({
        title: "What's new in Deryxen — Changelog",
        description:
          'Follow the latest improvements, features, refinements, and releases as Deryxen evolves.',
        canonicalPath: route.path,
      });
      return;
    }

    applyRouteMetadata({
      title: 'Deryxen — Crafted for Seamless Efficiency.',
      description:
        'Deryxen — Crafted for Seamless Efficiency. A Windows 11 system optimization and maintenance application featuring Memory Optimizer and Drive Cleaner.',
      canonicalPath: '/',
    });
  }, [route]);

  // Scroll to target section cleanly after returning to '/' with a hash
  useEffect(() => {
    if (!pendingHash || route.view !== 'home') return;
    const targetId = pendingHash;
    setPendingHash(null);
    const id = window.requestAnimationFrame(() => {
      const el = document.querySelector(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [pendingHash, route.view]);

  const navigate = useCallback((to, options = {}) => {
    if (!to) return;
    const hashIndex = to.indexOf('#');
    const rawPath = hashIndex >= 0 ? to.slice(0, hashIndex) || '/' : to;
    const hash = hashIndex >= 0 ? to.slice(hashIndex) : '';
    const nextPath = normalizePathname(rawPath);
    const nextRoute = parseRoute(nextPath);
    const fullUrl = `${nextPath}${hash}`;

    if (window.location.pathname !== nextPath || window.location.hash !== hash) {
      window.history.pushState(null, '', fullUrl);
    }

    setRoute(nextRoute);

    if (nextRoute.view === 'home' && hash) {
      setPendingHash(hash);
      return;
    }

    if (!options.preserveScrollOnHash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const toggleTheme = (origin) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduceMotion || !origin) {
      setTheme(next);
      return;
    }

    const root = document.documentElement;
    const { x, y } = origin;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${radius}px`);

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(next));
      });
      transition.finished
        .catch(() => {})
        .finally(() => {
          root.style.removeProperty('--theme-x');
          root.style.removeProperty('--theme-y');
          root.style.removeProperty('--theme-r');
        });
    } catch {
      setTheme(next);
    }
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        route={route}
        onNavigate={navigate}
        docsDrawerOpen={docsDrawerOpen}
        onToggleDocsDrawer={() => setDocsDrawerOpen((v) => !v)}
        docsMenuBtnRef={docsMenuBtnRef}
      />

      <main id="main">
        {route.view === 'about' && <AboutPage onNavigate={navigate} />}
        {route.view === 'changelog' && <ChangelogPage slug={route.slug} onNavigate={navigate} />}
        {route.view === 'docs' && (
          <DocsPage
            slug={route.slug}
            onNavigate={navigate}
            drawerOpen={docsDrawerOpen}
            setDrawerOpen={setDocsDrawerOpen}
            mobileMenuBtnRef={docsMenuBtnRef}
          />
        )}
        {route.view === 'home' && (
          <>
            <Hero />
            <ExperienceSection />
            <CapabilitiesStatusSection />
            <DownloadSection />
          </>
        )}
      </main>

      {route.view !== 'docs' && <Footer onNavigate={navigate} />}
      <MobileBottomNav
        theme={theme}
        onToggleTheme={toggleTheme}
        route={route}
        onNavigate={navigate}
        docsDrawerOpen={docsDrawerOpen}
        onCloseDocsDrawer={() => setDocsDrawerOpen(false)}
      />
      <BackToTop />
    </div>
  );
}
