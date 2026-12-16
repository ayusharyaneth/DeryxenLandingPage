import { ArrowUpRight, BookOpen, Download, Package } from 'lucide-react';
import { DOC_LINKS, OFFICIAL_RELEASE } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

export default function DownloadSection() {
  const hasRelease = Boolean(OFFICIAL_RELEASE?.downloadUrl);

  return (
    <section id="download" className="ff-download-section" aria-labelledby="download-heading">
      <div className="container">
        <SectionReveal className="ff-download-frame">
          <div className="ff-sky-backdrop is-closing" aria-hidden="true" />
          <div className="ff-sky-grid" aria-hidden="true" />

          <div className="ff-download-inner">
            <div className="ff-download-head">
              <span className="ff-status-pill is-static">
                <span className="ff-status-pulse" aria-hidden="true" />
                <span>Windows 10/11 (x64) · Official Release · MIT License</span>
              </span>

              <h2 id="download-heading" className="ff-download-title">
                Download Deryxen for Windows
              </h2>

              <p className="ff-download-subtitle">
                <strong className="ff-download-tagline">Shape your desktop. Your way.</strong>{' '}
                {hasRelease
                  ? 'Download the official pre-built Windows package below.'
                  : 'Deryxen will be distributed via official pre-built Windows packages—no public release installer is available yet.'}
              </p>
            </div>

            <article className="ff-dl-card ff-dl-release-card">
              <div className="ff-dl-card-head">
                <div className="ff-dl-card-title-row">
                  <span className="ff-dl-icon-box" aria-hidden="true">
                    <Package size={16} strokeWidth={1.8} />
                  </span>
                  <h3>
                    {hasRelease ? OFFICIAL_RELEASE.assetName : 'Windows Installer'}
                  </h3>
                </div>

                {hasRelease ? (
                  <span className="ff-status-tag is-ready">
                    {OFFICIAL_RELEASE.version}
                    {OFFICIAL_RELEASE.publishedAt ? ` · ${OFFICIAL_RELEASE.publishedAt}` : ''}
                  </span>
                ) : (
                  <span className="ff-status-tag is-partial">Coming Soon</span>
                )}
              </div>

              {hasRelease ? (
                <p className="ff-dl-card-desc">
                  Verified pre-built installer for Windows 10 and Windows 11 (x64 · WebView2).
                </p>
              ) : (
                <div className="ff-dl-empty-state" role="status">
                  <strong>No public release available yet</strong>
                  <p>
                    Official pre-built Windows installers are not yet published in the repository.
                    Check GitHub Releases to follow upcoming official packages.
                  </p>
                </div>
              )}

              <div className="ff-dl-card-actions">
                {hasRelease ? (
                  <a
                    className="cta-pill cta-lg"
                    href={OFFICIAL_RELEASE.downloadUrl}
                    rel="noreferrer"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download for Windows</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="ff-dl-disabled-btn"
                    aria-disabled="true"
                  >
                    <Download size={16} aria-hidden="true" />
                    <span>Download for Windows · Coming Soon</span>
                  </button>
                )}

                <a
                  className="ff-dl-text-link"
                  href={
                    hasRelease && OFFICIAL_RELEASE.releaseNotesUrl
                      ? OFFICIAL_RELEASE.releaseNotesUrl
                      : DOC_LINKS.releases
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{hasRelease ? 'Release notes' : 'View GitHub Releases'}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>

                <a
                  className="ff-dl-text-link"
                  href={DOC_LINKS.parity}
                  target="_blank"
                  rel="noreferrer"
                >
                  <BookOpen size={14} aria-hidden="true" />
                  <span>Feature parity matrix</span>
                </a>
              </div>

              <p className="ff-dl-card-note">
                Target OS: Windows 10 &amp; Windows 11 (x64 · WebView2). ARM64 Windows is not built
                or tested.
              </p>
            </article>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
