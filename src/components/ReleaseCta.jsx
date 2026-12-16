import { ArrowUpRight, BookOpen } from 'lucide-react';
import { DOC_LINKS, PARITY_LEDGER } from '../data/deryxen';
import GitHubMark from './GitHubMark';
import { SectionReveal } from './MotionPrimitives';

export default function ReleaseCta() {
  return (
    <section id="status" className="ff-status-cta-section">
      <div className="container">
        {/* Highlighted Parity Ledger (freefall.run comparison highlight inspired) */}
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad">
            <SectionReveal className="ff-section-intro-center">
              <span className="ff-eyebrow">Development Status & Parity</span>
              <h2 className="ff-section-title">What works today, and what is still ahead</h2>
              <p className="ff-section-lead">
                Deryxen is in early active development. There is no signed public installer yet—only
                honest, buildable source code under MIT.
              </p>
            </SectionReveal>

            <div className="ff-ledger-table" role="region" aria-label="Deryxen development status">
              <div className="ff-ledger-header">
                <span className="ff-ledger-col-dim">Specification</span>
                <span className="ff-ledger-col-main">Deryxen v0.1.0 (Source)</span>
                <span className="ff-ledger-col-scope">Notes & Scope</span>
              </div>

              {PARITY_LEDGER.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.dimension} className="ff-ledger-row">
                    <div className="ff-ledger-dim">
                      <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>{row.dimension}</span>
                    </div>
                    <div className="ff-ledger-main">{row.now}</div>
                    <div className="ff-ledger-scope">{row.scope}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Atmospheric Closing CTA Canvas (freefall.run closing sky band inspired) */}
        <SectionReveal className="ff-closing-cta-frame">
          <div className="ff-sky-backdrop is-closing" aria-hidden="true" />
          <div className="ff-sky-grid" aria-hidden="true" />

          <div className="ff-closing-cta-inner">
            <span className="ff-status-pill is-static">
              <span className="ff-status-pulse" aria-hidden="true" />
              <span>Open Source · MIT License · Windows 10/11 x64</span>
            </span>

            <h2 className="ff-closing-title">
              Shape your desktop. <span className="ff-nowrap">Your way.</span>
            </h2>
            <p className="ff-closing-copy">
              Inspect the Rust workspace, read the feature parity matrix, or build the Windows dock
              directly from source.
            </p>

            <div className="ff-closing-actions">
              <a
                className="cta-pill cta-lg"
                href={DOC_LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubMark size={16} />
                <span>Explore Repository</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                className="ff-secondary-btn"
                href={DOC_LINKS.readme}
                target="_blank"
                rel="noreferrer"
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>Read README.md</span>
              </a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
