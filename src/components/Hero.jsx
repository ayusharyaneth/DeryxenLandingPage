import { ArrowDown, ArrowUpRight, CircleDot } from 'lucide-react';
import { LINKS } from '../content';
import WorkspaceStudy from './WorkspaceStudy';

export default function Hero() {
  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-intro">
          <p className="eyebrow">
            <span className="eyebrow-mark" aria-hidden="true" />
            <span className="eyebrow-text">Deryxen</span>
            <span className="eyebrow-divider" aria-hidden="true">/</span>
            <span className="eyebrow-status">Windows desktop customization</span>
            <span className="eyebrow-divider" aria-hidden="true">/</span>
            <span className="eyebrow-status">Early development</span>
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-title-line">Shape your desktop.</span>{' '}
            <span className="hero-title-line accent-line">Your way.</span>
          </h1>
        </div>

        <div className="hero-body">
          <div className="hero-copy">
            <p className="hero-lead">
              Deryxen brings your applications, glanceable widgets and system insights into one
              considered Windows workspace — shape how it looks, what it shows and how it works
              around you.
            </p>

            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                Follow the repository <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href="#interface">
                Explore the interface <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <dl className="hero-facts">
              <div>
                <dt>Platform</dt>
                <dd>Windows</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>Rust direction</dd>
              </div>
              <div>
                <dt>License</dt>
                <dd>MIT</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <WorkspaceStudy />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="availability">
          <span className="availability-icon" aria-hidden="true">
            <CircleDot size={15} strokeWidth={1.8} />
          </span>
          <p className="availability-copy">
            <strong>No public build yet.</strong> Deryxen is in early development; the public
            repository documents the product direction, not released software.
          </p>
          <a
            className="availability-link"
            href={LINKS.readme}
            target="_blank"
            rel="noreferrer"
          >
            Project details <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
