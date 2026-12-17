import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Compass,
  Dock,
  Download,
  Home,
  Info,
  Layers,
  List,
  Menu,
  PanelsTopLeft,
  Rocket,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import CodeBlock from '../components/CodeBlock';
import { AUTH_EASE } from '../components/MotionPrimitives';
import RichText from '../components/RichText';
import {
  DOCS_ARTICLES,
  DOCS_CATEGORIES,
  findDocArticle,
} from '../data/docsData';
import { highlightMatches, searchDocs } from '../utils/docsSearch';

const DESKTOP_SCROLL_OFFSET = 94;
const MOBILE_SCROLL_OFFSET = 142;

function getDocsScrollOffset() {
  if (typeof window !== 'undefined' && window.innerWidth <= 899) {
    return MOBILE_SCROLL_OFFSET;
  }
  return DESKTOP_SCROLL_OFFSET;
}

const CATEGORY_ICONS = {
  'getting-started': Rocket,
  'core-features': Layers,
  'configuration-reference': BookOpen,
};

const LANDING_ENTRY_CARDS = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    summary:
      'Windows 11 x86-64 & ARM64 requirements, initial defaults, and navigating the dual-window shell.',
    icon: Compass,
  },
  {
    id: 'installation-and-updates',
    title: 'Installation & Updates',
    summary:
      'Pre-built GitHub Releases distribution policy, upcoming setup steps, and clean removal.',
    icon: Download,
  },
  {
    id: 'application-dock',
    title: 'Application Dock',
    summary:
      'Pinned apps, folders, edge anchoring, Windows AppBar spacing, and open-window tracking.',
    icon: Dock,
  },
  {
    id: 'desktop-widgets',
    title: 'Desktop Widgets',
    summary:
      'Lazy-activated Clock modules (analog & digital) and planned Recycler, Email, and Weather surfaces.',
    icon: PanelsTopLeft,
  },
  {
    id: 'system-insights',
    title: 'System Insights',
    summary:
      'Real-time CPU, memory, and per-adapter network meters supplied by deryxen-platform.',
    icon: Activity,
  },
  {
    id: 'technical-reference',
    title: 'Technical Reference',
    summary:
      'Cargo crate layout, Config v2 local JSON defaults, validation rules, and Tauri IPC boundaries.',
    icon: Terminal,
  },
];

function statusBadgeClass(status) {
  if (status === 'Available') return 'is-ready';
  if (status === 'In Development' || status === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

function Highlighted({ text, query }) {
  const segments = highlightMatches(text, query);
  return (
    <>
      {segments.map((seg, i) =>
        seg.match ? (
          <mark key={i} className="doc-search-mark">
            {seg.text}
          </mark>
        ) : (
          <Fragment key={i}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}

export default function DocsPage({
  slug,
  onNavigate,
  drawerOpen: controlledDrawerOpen,
  setDrawerOpen: controlledSetDrawerOpen,
  mobileMenuBtnRef,
}) {
  const article = findDocArticle(slug);
  const articleIndex = article ? DOCS_ARTICLES.findIndex((a) => a.id === article.id) : -1;
  const prevArticle = articleIndex > 0 ? DOCS_ARTICLES[articleIndex - 1] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex < DOCS_ARTICLES.length - 1
      ? DOCS_ARTICLES[articleIndex + 1]
      : null;

  const isLandingOverview = article?.id === 'introduction';
  const showRightToc = Boolean(article && article.sections.length >= 2);
  const reduceMotion = useReducedMotion();

  const [expandedCats, setExpandedCats] = useState(() =>
    Object.fromEntries(DOCS_CATEGORIES.map((c) => [c.id, true])),
  );
  const [internalDrawerOpen, setInternalDrawerOpen] = useState(false);
  const drawerOpen = controlledSetDrawerOpen ? Boolean(controlledDrawerOpen) : internalDrawerOpen;
  const setDrawerOpen = useCallback(
    (next) => {
      if (controlledSetDrawerOpen) controlledSetDrawerOpen(next);
      else setInternalDrawerOpen(next);
    },
    [controlledSetDrawerOpen],
  );

  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 899px)').matches
      : false,
  );
  const [tocMobileOpen, setTocMobileOpen] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState(article?.sections[0]?.id || null);

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const searchInputRef = useRef(null);
  const searchBoxRef = useRef(null);
  const drawerBtnRef = useRef(null);
  const wasDrawerOpenRef = useRef(false);
  const programmaticScrollRef = useRef({ targetId: null, timer: null });

  const searchResults = useMemo(() => searchDocs(searchQuery, 8), [searchQuery]);

  // Track mobile breakpoint (< 900px) so scroll offsets & IntersectionObserver rootMargins stay exact
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 899px)');
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearProgrammaticLock = useCallback(() => {
    const lock = programmaticScrollRef.current;
    if (lock.timer) {
      window.clearTimeout(lock.timer);
      lock.timer = null;
    }
    lock.targetId = null;
  }, []);

  const lockProgrammaticScroll = useCallback(
    (sectionId) => {
      clearProgrammaticLock();
      programmaticScrollRef.current.targetId = sectionId;
      programmaticScrollRef.current.timer = window.setTimeout(() => {
        programmaticScrollRef.current.targetId = null;
        programmaticScrollRef.current.timer = null;
      }, 900);
    },
    [clearProgrammaticLock],
  );

  // Synchronize active heading, drawer, and expanded group with active route
  useEffect(() => {
    clearProgrammaticLock();
    setActiveHeadingId(article?.sections[0]?.id || null);
    setTocMobileOpen(false);
    setSearchOpen(false);
    setDrawerOpen(false);
    if (article) {
      setExpandedCats((prev) => ({ ...prev, [article.categoryId]: true }));
    }
  }, [article?.id, clearProgrammaticLock, setDrawerOpen]);

  // Scroll cleanly to URL hash targets on load and on browser Back/Forward hash changes
  useEffect(() => {
    if (!article || typeof window === 'undefined') return undefined;

    const scrollToCurrentHash = (behavior = 'auto') => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) {
        const firstId = article.sections[0]?.id || null;
        if (firstId) setActiveHeadingId(firstId);
        return;
      }
      const target = document.getElementById(hash);
      if (target) {
        lockProgrammaticScroll(hash);
        const y = target.getBoundingClientRect().top + window.scrollY - getDocsScrollOffset();
        window.scrollTo({ top: Math.max(0, y), behavior });
        setActiveHeadingId(hash);
      }
    };

    scrollToCurrentHash('auto');

    const onHashRouteChange = () => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      scrollToCurrentHash(reduced ? 'auto' : 'smooth');
    };

    window.addEventListener('hashchange', onHashRouteChange);
    window.addEventListener('popstate', onHashRouteChange);
    return () => {
      window.removeEventListener('hashchange', onHashRouteChange);
      window.removeEventListener('popstate', onHashRouteChange);
    };
  }, [article, lockProgrammaticScroll]);

  // Scroll-spy using IntersectionObserver for both desktop TOC and mobile Docs drawer
  useEffect(() => {
    if (!article || article.sections.length === 0 || typeof window === 'undefined') {
      return undefined;
    }

    const sectionIds = article.sections.map((s) => s.id);
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const visibleMap = new Map();

    const pickActiveFromState = () => {
      if (programmaticScrollRef.current.targetId) {
        setActiveHeadingId(programmaticScrollRef.current.targetId);
        return;
      }

      const y = window.scrollY || 0;
      if (y <= 32) {
        setActiveHeadingId(sectionIds[0]);
        return;
      }

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveHeadingId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Highest intersecting section in document order
      for (const id of sectionIds) {
        if (visibleMap.get(id)) {
          setActiveHeadingId(id);
          return;
        }
      }

      // Upward/gap fallback when scrolling quickly between sparse headings
      const readingY = getDocsScrollOffset() + 28;
      let fallbackId = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= readingY) {
          fallbackId = id;
        }
      }
      setActiveHeadingId(fallbackId);
    };

    const topMargin = isMobileView ? 138 : 98;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }
        pickActiveFromState();
      },
      {
        rootMargin: `-${topMargin}px 0px -48% 0px`,
        threshold: [0, 0.2, 0.5, 1],
      },
    );

    for (const el of elements) observer.observe(el);

    const onScrollEnd = () => {
      clearProgrammaticLock();
      pickActiveFromState();
    };
    const onUserInterrupt = () => {
      if (programmaticScrollRef.current.targetId) {
        clearProgrammaticLock();
        pickActiveFromState();
      }
    };

    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchmove', onUserInterrupt, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchmove', onUserInterrupt);
    };
  }, [article, isMobileView, clearProgrammaticLock]);

  // Global keyboard shortcuts ('/' or Ctrl+K) + outside click close
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };

    const onClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [setDrawerOpen]);

  // Lock body scroll while mobile drawer is open and restore focus to active toggle button on close
  useEffect(() => {
    if (drawerOpen) {
      wasDrawerOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const onResize = () => {
        if (window.innerWidth > 1024) setDrawerOpen(false);
      };
      window.addEventListener('resize', onResize);
      return () => {
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('resize', onResize);
      };
    }

    if (wasDrawerOpenRef.current) {
      wasDrawerOpenRef.current = false;
      const returnTarget =
        (typeof window !== 'undefined' && window.innerWidth <= 899
          ? mobileMenuBtnRef?.current
          : null) || drawerBtnRef.current;
      returnTarget?.focus();
    }
    return undefined;
  }, [drawerOpen, mobileMenuBtnRef, setDrawerOpen]);

  useEffect(() => {
    setActiveResultIdx(0);
  }, [searchQuery]);

  const scrollBehavior = () =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

  const navigateArticle = (articleId, sectionId = null) => {
    const to = `/docs/${articleId}${sectionId ? `#${sectionId}` : ''}`;
    setDrawerOpen(false);
    setSearchOpen(false);
    onNavigate(to, { preserveScrollOnHash: Boolean(sectionId) });
    if (sectionId) {
      lockProgrammaticScroll(sectionId);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - getDocsScrollOffset();
          window.scrollTo({ top: Math.max(0, y), behavior: scrollBehavior() });
          setActiveHeadingId(sectionId);
        }
      }, 40);
    }
  };

  const handleAnchorClick = (e, sectionId) => {
    e.preventDefault();
    setTocMobileOpen(false);
    setDrawerOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      lockProgrammaticScroll(sectionId);
      const y = el.getBoundingClientRect().top + window.scrollY - getDocsScrollOffset();
      window.scrollTo({ top: Math.max(0, y), behavior: scrollBehavior() });
      setActiveHeadingId(sectionId);
      const nextUrl = `/docs/${article.id}#${sectionId}`;
      if (window.history?.pushState && article && window.location.hash !== `#${sectionId}`) {
        window.history.pushState(null, '', nextUrl);
      }
    }
  };

  const handleSearchKeyDown = (e) => {
    if (!searchOpen) setSearchOpen(true);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (searchResults.length > 0) {
        setActiveResultIdx((prev) => (prev + 1) % searchResults.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (searchResults.length > 0) {
        setActiveResultIdx((prev) => (prev - 1 + searchResults.length) % searchResults.length);
      }
    } else if (e.key === 'Enter' && searchResults[activeResultIdx]) {
      e.preventDefault();
      const target = searchResults[activeResultIdx];
      navigateArticle(target.articleId, target.sectionId);
    }
  };

  const toggleCategory = (catId) => {
    setExpandedCats((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const renderSidebarTree = (idPrefix) => (
    <nav className="doc-sidebar-nav" aria-label="Documentation topics">
      {DOCS_CATEGORIES.map((category) => {
        const isExpanded = Boolean(expandedCats[category.id]);
        const groupPanelId = `${idPrefix}-${category.id}`;
        const items = category.articleIds.map((id) => findDocArticle(id)).filter(Boolean);
        const CatIcon = CATEGORY_ICONS[category.id] || BookOpen;

        return (
          <div key={category.id} className="doc-cat-group">
            <button
              type="button"
              className="doc-cat-toggle"
              aria-expanded={isExpanded}
              aria-controls={groupPanelId}
              onClick={() => toggleCategory(category.id)}
            >
              <span className="doc-cat-left">
                <CatIcon size={14} strokeWidth={1.85} className="doc-cat-icon" aria-hidden="true" />
                <span>{category.label}</span>
              </span>
              <span className="doc-cat-right">
                <span className="doc-cat-count">{items.length}</span>
                <ChevronDown
                  size={14}
                  className={`doc-cat-chevron ${isExpanded ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
              </span>
            </button>

            <div
              id={groupPanelId}
              className={`doc-cat-collapse ${isExpanded ? 'is-open' : ''}`}
              aria-hidden={!isExpanded}
            >
              <ul className="doc-cat-list">
                {items.map((item) => {
                  const isCurrent = article?.id === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`/docs/${item.id}`}
                        className={`doc-nav-link ${isCurrent ? 'is-active' : ''}`}
                        tabIndex={isExpanded ? 0 : -1}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateArticle(item.id);
                        }}
                      >
                        <span>{item.shortTitle}</span>
                      </a>

                      {idPrefix === 'mobile' && isCurrent && item.sections.length > 0 && (
                        <ul className="doc-subnav-list" aria-label={`${item.shortTitle} sections`}>
                          {item.sections.map((sec) => {
                            const isActiveSec = activeHeadingId === sec.id;
                            return (
                              <li key={sec.id}>
                                <a
                                  href={`/docs/${item.id}#${sec.id}`}
                                  className={`doc-subnav-link ${isActiveSec ? 'is-active' : ''}`}
                                  tabIndex={isExpanded ? 0 : -1}
                                  aria-current={isActiveSec ? 'location' : undefined}
                                  onClick={(e) => handleAnchorClick(e, sec.id)}
                                >
                                  <span className="doc-subnav-indicator" aria-hidden="true" />
                                  <span>{sec.heading}</span>
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="doc-shell-page">
      <div className="container doc-container">
        <div className={`doc-layout ${showRightToc ? '' : 'is-no-toc'}`}>
          {/* Desktop Persistent Left Sidebar */}
          <aside className="doc-sidebar-col" aria-label="Documentation sidebar">
            <div className="doc-sidebar-sticky">
              {renderSidebarTree('desktop')}
            </div>
          </aside>

          {/* Mobile & Tablet Animated Navigation Drawer */}
          <AnimatePresence>
            {drawerOpen && (
              <>
                <motion.div
                  key="doc-drawer-scrim"
                  className="doc-drawer-scrim"
                  aria-hidden="true"
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setDrawerOpen(false)}
                />
                <motion.div
                  key="doc-mobile-sidebar"
                  id="doc-mobile-sidebar"
                  className="doc-mobile-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Documentation navigation menu"
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: -16, scale: 0.985 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -14, scale: 0.985 }
                  }
                  transition={{ duration: 0.22, ease: AUTH_EASE }}
                >
                  <div className="doc-mobile-drawer-head">
                    <div>
                      <strong>Deryxen Docs</strong>
                      <span className="doc-drawer-sub">Guides &amp; Reference</span>
                    </div>
                    <button
                      type="button"
                      className="doc-drawer-close"
                      aria-label="Close documentation menu"
                      onClick={() => setDrawerOpen(false)}
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                  {renderSidebarTree('mobile')}
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Main Workspace: Slim Utility Bar + Reading Content */}
          <div className="doc-main-col">
            <div className="doc-utility-bar">
              <div className="doc-breadcrumbs-row">
                <button
                  ref={drawerBtnRef}
                  type="button"
                  className="doc-drawer-trigger"
                  aria-expanded={drawerOpen}
                  aria-controls="doc-mobile-sidebar"
                  aria-label="Open documentation navigation"
                  onClick={() => setDrawerOpen((v) => !v)}
                >
                  <Menu size={15} aria-hidden="true" />
                  <span>Menu</span>
                </button>

                <nav className="doc-breadcrumbs" aria-label="Breadcrumb">
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/');
                    }}
                  >
                    <Home size={13} aria-hidden="true" />
                    <span className="doc-crumb-home-txt">Home</span>
                  </a>
                  <span aria-hidden="true">/</span>
                  <a
                    href="/docs"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateArticle('introduction');
                    }}
                  >
                    Docs
                  </a>
                  {article && (
                    <>
                      <span aria-hidden="true">/</span>
                      <span className="doc-crumb-current">{article.shortTitle}</span>
                    </>
                  )}
                </nav>
              </div>

              {/* Integrated Search Control */}
              <div className="doc-search-wrap" ref={searchBoxRef}>
                <label className="doc-search-input-box">
                  <Search size={14} aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    placeholder="Search…"
                    aria-label="Search documentation"
                    aria-expanded={searchOpen && searchQuery.trim().length > 0}
                    aria-controls="doc-search-results"
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    onKeyDown={handleSearchKeyDown}
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      className="doc-search-clear"
                      aria-label="Clear documentation search"
                      onClick={() => {
                        setSearchQuery('');
                        searchInputRef.current?.focus();
                      }}
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  ) : (
                    <kbd className="doc-kbd" aria-hidden="true">
                      Ctrl K
                    </kbd>
                  )}
                </label>

                {searchOpen && searchQuery.trim().length > 0 && (
                  <div
                    id="doc-search-results"
                    className="doc-search-dropdown"
                    role="listbox"
                    aria-label="Search results"
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map((res, idx) => (
                        <button
                          key={res.id}
                          type="button"
                          role="option"
                          aria-selected={idx === activeResultIdx}
                          className={`doc-search-item ${
                            idx === activeResultIdx ? 'is-selected' : ''
                          }`}
                          onMouseEnter={() => setActiveResultIdx(idx)}
                          onClick={() => navigateArticle(res.articleId, res.sectionId)}
                        >
                          <div className="doc-search-item-head">
                            <strong>
                              <Highlighted text={res.title} query={searchQuery} />
                            </strong>
                            <span className="doc-search-item-cat">{res.subtitle}</span>
                          </div>
                          <p className="doc-search-item-snippet">
                            <Highlighted text={res.snippet} query={searchQuery} />
                          </p>
                        </button>
                      ))
                    ) : (
                      <div className="doc-search-empty">
                        <strong>No matching articles for “{searchQuery}”</strong>
                        <p>
                          Try searching for dock, modules, telemetry, config, shortcuts, or Windows
                          11.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <article className="doc-article-col">
              {!article ? (
                <div className="doc-article-reader">
                  <span className="doc-article-cat">404 · Not Found</span>
                  <h1 className="doc-article-title">Documentation topic not found</h1>
                  <p className="doc-lead">
                    The documentation route <code>/docs/{slug}</code> does not match an existing
                    article. Choose a topic from the sidebar or start from the introduction.
                  </p>
                  <div className="doc-notfound-actions">
                    <button
                      type="button"
                      className="cta-pill cta-lg"
                      onClick={() => navigateArticle('introduction')}
                    >
                      <span>Go to Introduction</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="doc-article-reader">
                  <header className="doc-article-header">
                    <div className="doc-article-meta-row">
                      <span className="doc-article-cat">{article.categoryLabel}</span>
                      <span className={`ff-status-tag ${statusBadgeClass(article.status)}`}>
                        {article.status}
                      </span>
                    </div>

                    <h1 className="doc-article-title">{article.title}</h1>
                    <p className="doc-lead">{article.description}</p>
                  </header>

                  {/* Collapsible On-this-page TOC for <= 1199px */}
                  {article.sections.length >= 2 && (
                    <div className="doc-inline-toc">
                      <button
                        type="button"
                        className="doc-inline-toc-btn"
                        aria-expanded={tocMobileOpen}
                        onClick={() => setTocMobileOpen((v) => !v)}
                      >
                        <List size={14} aria-hidden="true" />
                        <span>On this page</span>
                        <ChevronDown
                          size={14}
                          className={tocMobileOpen ? 'is-rotated' : ''}
                          aria-hidden="true"
                        />
                      </button>
                      {tocMobileOpen && (
                        <ul className="doc-inline-toc-list">
                          {article.sections.map((sec) => (
                            <li key={sec.id}>
                              <a
                                href={`#${sec.id}`}
                                className={activeHeadingId === sec.id ? 'is-active' : ''}
                                onClick={(e) => handleAnchorClick(e, sec.id)}
                              >
                                {sec.heading}
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {/* Structured Documentation Landing Entry Grid on Overview / Introduction */}
                  {isLandingOverview && (
                    <div className="doc-hub-directory" aria-label="Documentation quick entry points">
                      <div className="doc-hub-grid">
                        {LANDING_ENTRY_CARDS.map((card) => {
                          const CardIcon = card.icon;
                          return (
                            <a
                              key={card.id}
                              href={`/docs/${card.id}`}
                              className="doc-hub-card"
                              onClick={(e) => {
                                e.preventDefault();
                                navigateArticle(card.id);
                              }}
                            >
                              <div className="doc-hub-card-icon" aria-hidden="true">
                                <CardIcon size={16} strokeWidth={1.85} />
                              </div>
                              <div className="doc-hub-card-title">
                                <strong>{card.title}</strong>
                                <ArrowRight size={14} aria-hidden="true" />
                              </div>
                              <p>{card.summary}</p>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Article Body */}
                  <div className="doc-article-body">
                    {article.sections.map((section) => (
                      <section
                        key={section.id}
                        aria-labelledby={section.id}
                        className="doc-section"
                      >
                        <h2 id={section.id} className="doc-section-heading">
                          <a
                            href={`#${section.id}`}
                            className="doc-heading-anchor"
                            onClick={(e) => handleAnchorClick(e, section.id)}
                          >
                            <span>{section.heading}</span>
                            <span className="doc-anchor-hash" aria-hidden="true">
                              #
                            </span>
                          </a>
                        </h2>

                        {section.paragraphs?.map((para, pIdx) => (
                          <p key={pIdx} className="doc-paragraph">
                            <RichText text={para} />
                          </p>
                        ))}

                        {section.callout && (
                          <div
                            className={`doc-callout ${
                              section.callout.tone === 'warning' ? 'is-warning' : 'is-info'
                            }`}
                          >
                            <div className="doc-callout-icon" aria-hidden="true">
                              {section.callout.tone === 'warning' ? (
                                <AlertTriangle size={15} />
                              ) : (
                                <Info size={15} />
                              )}
                            </div>
                            <div className="doc-callout-copy">
                              <strong>{section.callout.title}</strong>
                              <p>
                                <RichText text={section.callout.body} />
                              </p>
                            </div>
                          </div>
                        )}

                        {section.list && (
                          <ul className="doc-bullet-list">
                            {section.list.map((item, lIdx) => (
                              <li key={lIdx}>
                                <RichText text={item} />
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.table && (
                          <div className="doc-table-wrap">
                            <table className="doc-table">
                              <thead>
                                <tr>
                                  {section.table.headers.map((head) => (
                                    <th key={head} scope="col">
                                      {head}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {section.table.rows.map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx}>
                                        <RichText text={cell} />
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {section.codeBlock && (
                          <CodeBlock
                            code={section.codeBlock.code}
                            language={section.codeBlock.language}
                            label={section.codeBlock.label}
                          />
                        )}
                      </section>
                    ))}
                  </div>

                  {/* Previous / Next Pagination */}
                  <nav
                    className={`doc-pager ${
                      article?.id === 'introduction' ||
                      article?.id === 'development-status-and-faq'
                        ? 'is-single'
                        : ''
                    }`}
                    aria-label="Article pagination"
                  >
                    {prevArticle ? (
                      <a
                        href={`/docs/${prevArticle.id}`}
                        className="doc-pager-link is-prev"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateArticle(prevArticle.id);
                        }}
                      >
                        <span className="doc-pager-dir">
                          <ArrowLeft size={13} aria-hidden="true" />
                          <span>Previous</span>
                        </span>
                        <strong>{prevArticle.shortTitle}</strong>
                      </a>
                    ) : null}

                    {nextArticle ? (
                      <a
                        href={`/docs/${nextArticle.id}`}
                        className="doc-pager-link is-next"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateArticle(nextArticle.id);
                        }}
                      >
                        <span className="doc-pager-dir">
                          <span>Next</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </span>
                        <strong>{nextArticle.shortTitle}</strong>
                      </a>
                    ) : null}
                  </nav>
                </div>
              )}
            </article>
          </div>

          {/* Right Table of Contents */}
          {showRightToc && (
            <aside className="doc-toc-col" aria-label="Table of contents">
              <div className="doc-toc-sticky">
                <span className="doc-toc-heading">On this page</span>
                <ul className="doc-toc-list">
                  {article.sections.map((sec) => {
                    const isActive = activeHeadingId === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className={`doc-toc-link ${isActive ? 'is-active' : ''}`}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(e) => handleAnchorClick(e, sec.id)}
                        >
                          {sec.heading}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
