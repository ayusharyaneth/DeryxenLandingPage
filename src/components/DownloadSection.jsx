import { ArrowUpRight, Package, Star } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import GitHubMark from './GitHubMark';
import { SectionReveal } from './MotionPrimitives';

export default function DownloadSection() {
  return (
    <section id="download" className="ff-download-section" aria-labelledby="download-heading">
      <div className="container">
        <SectionReveal className="ff-download-frame">
          <div className="ff-sky-backdrop is-closing" aria-hidden="true" />
          <div className="ff-sky-grid" aria-hidden="true" />

          <div className="ff-download-inner">
            <div className="ff-download-head">
              <h2 id="download-heading" className="ff-download-title">
                Download Deryxen for Windows
              </h2>

              <p className="ff-download-subtitle">
                Deryxen will be distributed via official pre-built Windows Packages.
              </p>
            </div>

            <article className="ff-dl-card ff-dl-release-card">
              <div className="ff-dl-card-head">
                <div className="ff-dl-card-title-row">
                  <span className="ff-dl-icon-box" aria-hidden="true">
                    <Package size={16} strokeWidth={1.8} />
                  </span>
                  <h3>Windows Installer</h3>
                </div>

                <span className="ff-status-tag is-partial">Coming Soon</span>
              </div>

              <div className="ff-dl-empty-state" role="status">
                <strong>No public release available yet</strong>
                <p>
                  Official pre-built Windows installers are not yet published. Use GitHub Releases
                  below to check for and download official pre-built packages as they become
                  available.
                </p>
              </div>

              <div className="ff-dl-card-actions">
                <a
                  className="cta-pill cta-lg"
                  href={DOC_LINKS.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubMark size={16} />
                  <span>GitHub Release</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                <a
                  className="ff-secondary-btn"
                  href={DOC_LINKS.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Star size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>Star on GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
