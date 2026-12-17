import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Package,
  Tag,
} from 'lucide-react';
import {
  CHANGELOG_CATEGORIES,
  CHANGELOG_ENTRIES,
  CHANGELOG_RELEASE_BASELINE,
  findChangelogEntry,
  getAvailableCategories,
  groupChangelogEntries,
} from '../data/changelogData';
import GitHubMark from '../components/GitHubMark';
import { SectionReveal } from '../components/MotionPrimitives';

const CATEGORY_META = Object.fromEntries(
  CHANGELOG_CATEGORIES.map((cat) => [cat.id, cat]),
);

function CategoryPill({ categoryId }) {
  const meta = CATEGORY_META[categoryId] || { label: categoryId, tone: 'neutral' };
  return (
    <span className={`cl-cat-badge is-${meta.tone}`}>
      <span className="cl-cat-dot" aria-hidden="true" />
      <span>{meta.label}</span>
    </span>
  );
}

export default function ChangelogPage({ slug, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const handleInternal = (e, to) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(to);
  };

  const detailEntry = useMemo(() => findChangelogEntry(slug), [slug]);
  const categories = useMemo(() => getAvailableCategories(CHANGELOG_ENTRIES), []);
  const showFilters = CHANGELOG_ENTRIES.length >= 2 && categories.length > 2;

  const featuredEntry = useMemo(() => {
    if (CHANGELOG_ENTRIES.length === 0) return null;
    return CHANGELOG_ENTRIES[0];
  }, []);

  const feedEntries = useMemo(() => {
    if (CHANGELOG_ENTRIES.length === 0) return [];
    if (activeCategory === 'all' && featuredEntry) {
      return CHANGELOG_ENTRIES.slice(1);
    }
    return CHANGELOG_ENTRIES;
  }, [activeCategory, featuredEntry]);

  const groupedFeed = useMemo(
    () => groupChangelogEntries(feedEntries, activeCategory),
    [feedEntries, activeCategory],
  );

  // Dedicated detail view when a verified release slug exists
  if (slug && detailEntry) {
    return (
      <div className="cl-page">
        <section className="cl-detail-band" aria-labelledby="cl-detail-heading">
          <div className="container cl-container">
            <a
              href="/changelog"
              className="cl-back-link"
              onClick={(e) => handleInternal(e, '/changelog')}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All updates</span>
            </a>

            <article className="cl-detail-article">
              <header className="cl-detail-header">
                <div className="cl-meta-row">
                  <CategoryPill categoryId={detailEntry.category} />
                  {detailEntry.version && (
                    <span className="cl-version-tag">v{detailEntry.version}</span>
                  )}
                  {detailEntry.stage && (
                    <span className="ff-status-tag is-partial">{detailEntry.stage}</span>
                  )}
                  <time className="cl-date-text" dateTime={detailEntry.isoDate}>
                    {detailEntry.date}
                  </time>
                </div>

                <h1 id="cl-detail-heading" className="cl-detail-title">
                  {detailEntry.title}
                </h1>
                <p className="cl-detail-lead">{detailEntry.summary}</p>
              </header>

              {detailEntry.image?.src && (
                <figure className="cl-media-frame">
                  <img src={detailEntry.image.src} alt={detailEntry.image.alt} />
                  {detailEntry.image.caption && (
                    <figcaption>{detailEntry.image.caption}</figcaption>
                  )}
                </figure>
              )}

              {detailEntry.highlights?.length > 0 && (
                <section className="cl-detail-block" aria-label="Included changes">
                  <h2>Highlights</h2>
                  <ul className="cl-change-list">
                    {detailEntry.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              {detailEntry.technicalNotes?.length > 0 && (
                <section className="cl-detail-block" aria-label="Technical notes">
                  <h2>Technical notes</h2>
                  <ul className="cl-change-list">
                    {detailEntry.technicalNotes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </section>
              )}

              {detailEntry.releaseUrl && (
                <div className="cl-detail-actions">
                  <a
                    href={detailEntry.releaseUrl}
                    className="ff-secondary-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GitHubMark size={15} />
                    <span>View release on GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cl-page">
      {/* A. Editorial Page Header */}
      <section className="cl-header-band" aria-labelledby="cl-page-heading">
        <div className="container cl-container">
          <div className="cl-header">
            <div className="cl-header-kicker">
              <span className="cl-eyebrow">Changelog</span>
              <span className="ff-status-tag is-partial">
                {CHANGELOG_RELEASE_BASELINE.stage}
              </span>
            </div>

            <h1 id="cl-page-heading" className="cl-title">
              What’s new in Deryxen
            </h1>

            <p className="cl-subtitle">
              Follow the latest improvements, features, refinements, and releases as Deryxen
              evolves.
            </p>

            <div className="cl-header-actions">
              <a
                href={CHANGELOG_RELEASE_BASELINE.releasesUrl}
                className="ff-secondary-btn cl-header-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubMark size={15} />
                <span>GitHub Releases</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href="/docs"
                className="cl-inline-nav-link"
                onClick={(e) => handleInternal(e, '/docs')}
              >
                <BookOpen size={14} aria-hidden="true" />
                <span>Documentation Hub</span>
                <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Feed / Verified Empty Release State */}
      <section className="cl-feed-band" aria-label="Release updates">
        <div className="container cl-container">
          {slug && !detailEntry && (
            <div className="cl-missing-slug" role="status">
              <p>
                No published release entry matches <code>/changelog/{slug}</code> yet.
              </p>
              <a href="/changelog" onClick={(e) => handleInternal(e, '/changelog')}>
                View release status
              </a>
            </div>
          )}

          {CHANGELOG_ENTRIES.length === 0 ? (
            <SectionReveal className="cl-timeline-row is-empty-row">
              <aside className="cl-timeline-rail" aria-label="Current workspace baseline">
                <div className="cl-rail-sticky">
                  <span className="cl-rail-node is-pending" aria-hidden="true" />
                  <span className="cl-version-tag">
                    Workspace {CHANGELOG_RELEASE_BASELINE.workspaceVersion}
                  </span>
                  <span className="cl-rail-date">Awaiting first release</span>
                </div>
              </aside>

              <div className="cl-timeline-body">
                <article className="cl-empty-card" aria-labelledby="cl-empty-heading">
                  <div className="cl-empty-top">
                    <span className="cl-empty-icon" aria-hidden="true">
                      <Package size={17} strokeWidth={1.85} />
                    </span>
                    <div className="cl-empty-badges">
                      <span className="ff-status-tag is-partial">No public releases yet</span>
                      <span className="cl-source-pill">Source development only</span>
                    </div>
                  </div>

                  <h2 id="cl-empty-heading" className="cl-empty-title">
                    Official changelog begins with the first published release
                  </h2>

                  <p className="cl-empty-copy">
                    Deryxen is currently developed on the Rust + Tauri 2 Cargo workspace (
                    <code>v{CHANGELOG_RELEASE_BASELINE.workspaceVersion}</code>) in the source
                    repository. No public installers, release tags, or verified release notes have
                    been published to GitHub Releases yet.
                  </p>

                  <p className="cl-empty-note">
                    Repository commit history and planned features are intentionally omitted here so
                    this feed strictly reflects shipped, verified builds once available.
                  </p>

                  <dl className="cl-baseline-grid" aria-label="Verified repository release status">
                    <div className="cl-baseline-cell">
                      <dt>
                        <Tag size={13} aria-hidden="true" />
                        <span>Cargo workspace</span>
                      </dt>
                      <dd>{CHANGELOG_RELEASE_BASELINE.workspaceVersion} (MIT Source)</dd>
                    </div>
                    <div className="cl-baseline-cell">
                      <dt>
                        <Package size={13} aria-hidden="true" />
                        <span>Published builds</span>
                      </dt>
                      <dd>
                        {CHANGELOG_RELEASE_BASELINE.publishedReleaseCount} public GitHub releases
                      </dd>
                    </div>
                    <div className="cl-baseline-cell">
                      <dt>
                        <Calendar size={13} aria-hidden="true" />
                        <span>Release target</span>
                      </dt>
                      <dd>{CHANGELOG_RELEASE_BASELINE.targetPlatform}</dd>
                    </div>
                  </dl>

                  <div className="cl-empty-actions">
                    <a
                      href={CHANGELOG_RELEASE_BASELINE.releasesUrl}
                      className="cta-pill"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GitHubMark size={15} />
                      <span>Check GitHub Releases</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href="/docs/development-status-and-faq"
                      className="ff-secondary-btn"
                      onClick={(e) => handleInternal(e, '/docs/development-status-and-faq')}
                    >
                      <span>Development Status &amp; FAQ</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            </SectionReveal>
          ) : (
            <>
              {/* B. Featured Latest Release */}
              {featuredEntry && activeCategory === 'all' && (
                <SectionReveal className="cl-featured-card">
                  <div className="cl-featured-meta">
                    <CategoryPill categoryId={featuredEntry.category} />
                    {featuredEntry.version && (
                      <span className="cl-version-tag">v{featuredEntry.version}</span>
                    )}
                    <time className="cl-date-text" dateTime={featuredEntry.isoDate}>
                      {featuredEntry.date}
                    </time>
                  </div>

                  <h2 className="cl-featured-title">
                    <a
                      href={`/changelog/${featuredEntry.id}`}
                      onClick={(e) => handleInternal(e, `/changelog/${featuredEntry.id}`)}
                    >
                      {featuredEntry.title}
                    </a>
                  </h2>

                  <p className="cl-featured-summary">{featuredEntry.summary}</p>

                  {featuredEntry.image?.src && (
                    <figure className="cl-media-frame">
                      <img src={featuredEntry.image.src} alt={featuredEntry.image.alt} />
                    </figure>
                  )}

                  {featuredEntry.highlights?.length > 0 && (
                    <ul className="cl-change-list">
                      {featuredEntry.highlights.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  )}

                  <div className="cl-featured-foot">
                    <a
                      href={`/changelog/${featuredEntry.id}`}
                      className="cl-inline-nav-link"
                      onClick={(e) => handleInternal(e, `/changelog/${featuredEntry.id}`)}
                    >
                      <span>Read release details</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </SectionReveal>
              )}

              {/* Optional functional category filter bar (only rendered when multiple categories exist) */}
              {showFilters && (
                <div className="cl-filter-bar" role="group" aria-label="Filter updates by category">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        className={`cl-filter-pill${isActive ? ' is-active' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setActiveCategory(cat.id)}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                  {activeCategory !== 'all' && (
                    <button
                      type="button"
                      className="cl-filter-reset"
                      onClick={() => setActiveCategory('all')}
                    >
                      Reset
                    </button>
                  )}
                </div>
              )}

              {/* C & D. Chronological Grouped Timeline */}
              <div className="cl-timeline">
                {groupedFeed.map((group) => (
                  <div key={group.label} className="cl-timeline-row">
                    <aside className="cl-timeline-rail">
                      <div className="cl-rail-sticky">
                        <span className="cl-rail-node" aria-hidden="true" />
                        <span className="cl-rail-period">{group.label}</span>
                      </div>
                    </aside>

                    <div className="cl-timeline-body">
                      {group.items.map((entry) => (
                        <article
                          key={entry.id}
                          className={`cl-entry${entry.isMajor ? ' is-major' : ' is-compact'}`}
                        >
                          <div className="cl-meta-row">
                            <CategoryPill categoryId={entry.category} />
                            {entry.version && (
                              <span className="cl-version-tag">v{entry.version}</span>
                            )}
                            <time className="cl-date-text" dateTime={entry.isoDate}>
                              {entry.date}
                            </time>
                          </div>

                          <h3 className="cl-entry-title">
                            <a
                              href={`/changelog/${entry.id}`}
                              onClick={(e) => handleInternal(e, `/changelog/${entry.id}`)}
                            >
                              {entry.title}
                            </a>
                          </h3>

                          <p className="cl-entry-summary">{entry.summary}</p>

                          {entry.image?.src && (
                            <figure className="cl-media-frame">
                              <img src={entry.image.src} alt={entry.image.alt} />
                            </figure>
                          )}

                          {entry.highlights?.length > 0 && entry.isMajor && (
                            <ul className="cl-change-list">
                              {entry.highlights.map((pt, idx) => (
                                <li key={idx}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
