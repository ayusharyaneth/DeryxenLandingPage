import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Home,
  Info,
  List,
  Menu,
  Search,
  X,
} from 'lucide-react';
import CodeBlock from '../components/CodeBlock';
import RichText from '../components/RichText';
import {
  DOCS_ARTICLES,
  DOCS_CATEGORIES,
  DOCS_EXTERNAL_LINKS,
  findDocArticle,
} from '../data/docsData';
import { highlightMatches, searchDocs } from '../utils/docsSearch';

const SCROLL_OFFSET = 98;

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

export default function DocsPage({ slug, onNavigate }) {
  const article = findDocArticle(slug);
  const articleIndex = article ? DOCS_ARTICLES.findIndex((a) => a.id === article.id) : -1;
  const prevArticle = articleIndex > 0 ? DOCS_ARTICLES[articleIndex - 1] : null;
  const nextArticle =
    articleIndex >= 0 && articleIndex < DOCS_ARTICLES.length - 1
      ? DOCS_ARTICLES[articleIndex + 1]
      : null;

  const [expandedCats, setExpandedCats] = useState(() =>
    Object.fromEntries(DOCS_CATEGORIES.map((c) => [c.id, true])),
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  const searchResults = useMemo(() => searchDocs(searchQuery, 8), [searchQuery]);

  // Reset per-article UI state cleanly when switching docs routes
  useEffect(() => {
    setActiveHeadingId(article?.sections[0]?.id || null);
    setTocMobileOpen(false);
    setSearchOpen(false);
    setDrawerOpen(false);
    if (article) {
      setExpandedCats((prev) => ({ ...prev, [article.categoryId]: true }));
    }
  }, [article?.id]);

  // Ensure direct section hash links scroll cleanly below the fixed header
  useEffect(() => {
    if (!article || typeof window === 'undefined') return;
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      setActiveHeadingId(hash);
    }
  }, [article?.id]);

  // Scroll-spy for Right-Side Table of Contents
  useEffect(() => {
    if (!article || article.sections.length === 0) return undefined;

    let rafId = 0;
    const computeActive = () => {
      rafId = 0;
      const offset = 136;
      let currentId = article.sections[0].id;
      for (const sec of article.sections) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          currentId = sec.id;
        }
      }
      setActiveHeadingId(currentId);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [article]);

  // Global keyboard shortcuts ('/' or Ctrl+K to focus Docs search) + outside click close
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
  }, []);

  // Lock scroll while mobile sidebar drawer is open and restore focus on close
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
      drawerBtnRef.current?.focus();
    }
    return undefined;
  }, [drawerOpen]);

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
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
          window.scrollTo({ top: Math.max(0, y), behavior: scrollBehavior() });
          setActiveHeadingId(sectionId);
        }
      }, 40);
    }
  };

  const handleAnchorClick = (e, sectionId) => {
    e.preventDefault();
    setTocMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top: Math.max(0, y), behavior: scrollBehavior() });
      setActiveHeadingId(sectionId);
      if (window.history?.replaceState && article) {
        window.history.replaceState(null, '', `/docs/${article.id}#${sectionId}`);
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

        return (
          <div key={category.id} className="doc-cat-group">
            <button
              type="button"
              className="doc-cat-toggle"
              aria-expanded={isExpanded}
              aria-controls={groupPanelId}
              onClick={() => toggleCategory(category.id)}
            >
              <span>{category.label}</span>
              <span className="doc-cat-right">
                <span className="doc-cat-count">{items.length}</span>
                {isExpanded ? (
                  <ChevronDown size={14} aria-hidden="true" />
                ) : (
                  <ChevronRight size={14} aria-hidden="true" />
                )}
              </span>
            </button>

            {isExpanded && (
              <ul id={groupPanelId} className="doc-cat-list">
                {items.map((item) => {
                  const isCurrent = article?.id === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`/docs/${item.id}`}
                        className={`doc-nav-link ${isCurrent ? 'is-active' : ''}`}
                        aria-current={isCurrent ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateArticle(item.id);
                        }}
                      >
                        <span>{item.shortTitle}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}

      <div className="doc-sidebar-foot">
        <a
          href="/"
          className="doc-sidebar-ext"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <ArrowLeft size={13} aria-hidden="true" />
          <span>Main Site</span>
        </a>
        <a
          href="/about"
          className="doc-sidebar-ext"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/about');
          }}
        >
          <BookOpen size={13} aria-hidden="true" />
          <span>About Deryxen</span>
        </a>
        <a
          href={DOCS_EXTERNAL_LINKS.releases}
          className="doc-sidebar-ext"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>GitHub Releases</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </nav>
  );

  const relatedArticles = (article?.relatedIds || [])
    .map((id) => findDocArticle(id))
    .filter(Boolean);

  return (
    <div className="doc-shell-page">
      {/* Compact Editorial Documentation Sub-Header */}
      <section className="doc-header-band" aria-label="Documentation header">
        <div className="container">
          <div className="doc-header-bar">
            <div className="doc-header-utility">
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
                  <span>Topics</span>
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
                    <span>Home</span>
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

              <div className="doc-header-links">
                <a
                  href="/about"
                  className="doc-top-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                >
                  About
                </a>
                <a
                  href={DOCS_EXTERNAL_LINKS.repository}
                  className="doc-top-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="doc-header-title-row">
              <div className="doc-brand-block">
                <span className="doc-hub-brand">Deryxen Documentation</span>
                <p className="doc-hub-desc">
                  Guides, Windows 11 requirements, Config v2 schema, and troubleshooting.
                </p>
              </div>

              {/* Live Search Control */}
              <div className="doc-search-wrap" ref={searchBoxRef}>
                <label className="doc-search-input-box">
                  <Search size={15} aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    placeholder="Search documentation... (/ or Ctrl+K)"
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
          </div>
        </div>
      </section>

      {/* Main 3-Column Structural Reading Workspace */}
      <section className="doc-main-band">
        <div className="container">
          <div className="doc-layout">
            {/* Desktop Left Navigation Rail */}
            <aside className="doc-sidebar-col" aria-label="Documentation sidebar">
              <div className="doc-sidebar-sticky">{renderSidebarTree('desktop')}</div>
            </aside>

            {/* Mobile & Tablet Navigation Drawer */}
            {drawerOpen && (
              <>
                <div
                  className="doc-drawer-scrim"
                  aria-hidden="true"
                  onClick={() => setDrawerOpen(false)}
                />
                <div
                  id="doc-mobile-sidebar"
                  className="doc-mobile-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Documentation navigation menu"
                >
                  <div className="doc-mobile-drawer-head">
                    <strong>Documentation Topics</strong>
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
                </div>
              </>
            )}

            {/* Center Editorial Reading Column */}
            <article className="doc-article-col">
              {!article ? (
                <div className="doc-article-reader">
                  <span className="ff-eyebrow">404 · Article Not Found</span>
                  <h1 className="doc-article-title">Documentation topic not found</h1>
                  <p className="doc-lead">
                    The documentation route <code>/docs/{slug}</code> does not match an existing
                    article. Select a topic from the sidebar or return to the introduction.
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

                  {/* Compact Collapsible TOC on < 1200px viewports */}
                  {article.sections.length > 0 && (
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

                  {/* Article Sections */}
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
                                <AlertTriangle size={16} />
                              ) : (
                                <Info size={16} />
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

                  {/* Related Articles */}
                  {relatedArticles.length > 0 && (
                    <div className="doc-related">
                      <span className="doc-related-label">Related guides</span>
                      <div className="doc-related-links">
                        {relatedArticles.map((rel) => (
                          <a
                            key={rel.id}
                            href={`/docs/${rel.id}`}
                            className="doc-related-pill"
                            onClick={(e) => {
                              e.preventDefault();
                              navigateArticle(rel.id);
                            }}
                          >
                            <span>{rel.shortTitle}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </a>
                        ))}
                        <a
                          href={DOCS_EXTERNAL_LINKS.repository}
                          className="doc-related-pill is-external"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>View Source on GitHub</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Previous / Next Pagination */}
                  <nav className="doc-pager" aria-label="Article pagination">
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
                    ) : (
                      <span />
                    )}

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
                    ) : (
                      <span />
                    )}
                  </nav>
                </div>
              )}
            </article>

            {/* Right Table of Contents */}
            <aside className="doc-toc-col" aria-label="Table of contents">
              {article && article.sections.length > 0 && (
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

                  <button
                    type="button"
                    className="doc-toc-top"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: scrollBehavior() })
                    }
                  >
                    <ArrowUp size={12} aria-hidden="true" />
                    <span>Back to top</span>
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
