import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, CircleDot } from 'lucide-react';
import { LINKS } from '../content';
import { EASE_OUT } from './Reveal';
import WorkspaceStudy from './WorkspaceStudy';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const enterProps = (delay = 0, y = 14) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, ease: EASE_OUT, delay },
        };

  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="container hero-shell">
        <div className="hero-frame">
          <span className="crosshair crosshair-tl" aria-hidden="true" />
          <span className="crosshair crosshair-tr" aria-hidden="true" />

          <motion.p className="eyebrow" {...enterProps(0, 8)}>
            <span className="eyebrow-mark" aria-hidden="true" />
            <span className="eyebrow-text">Deryxen</span>
            <span className="eyebrow-divider" aria-hidden="true">/</span>
            <span className="eyebrow-status">Windows desktop workspace</span>
            <span className="eyebrow-divider" aria-hidden="true">/</span>
            <span className="eyebrow-status">Early development</span>
          </motion.p>

          <h1 className="hero-title" id="hero-title">
            <motion.span className="hero-title-line" {...enterProps(0.06, 20)}>
              Shape your desktop.
            </motion.span>
            <motion.span className="hero-title-line accent-line" {...enterProps(0.14, 20)}>
              Your way.
            </motion.span>
          </h1>

          <div className="hero-subgrid">
            <motion.div className="hero-copy" {...enterProps(0.2, 14)}>
              <p className="hero-lead">
                Deryxen brings your applications, glanceable widgets, and system insights into one
                considered Windows workspace — shape how it looks, what it shows, and how it works
                around you.
              </p>

              <div className="hero-actions">
                <a
                  className="btn btn-primary btn-split"
                  href={LINKS.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Follow on GitHub</span>
                  <span className="btn-split-meta">MIT</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="btn btn-secondary" href="#interface">
                  Explore workbench <ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.dl className="hero-facts" {...enterProps(0.26, 14)}>
              <div>
                <dt>Platform</dt>
                <dd>Windows</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>Rust (intended)</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>Early development</dd>
              </div>
              <div>
                <dt>Builds</dt>
                <dd>Not yet public</dd>
              </div>
            </motion.dl>
          </div>
        </div>

        <motion.div className="hero-stage-wrap" {...enterProps(0.3, 18)}>
          <div className="hero-annotation" aria-hidden="true">
            <span>Try the dock &amp; focus</span>
            <svg viewBox="0 0 64 28" fill="none">
              <path
                d="M4 6 C22 4, 38 12, 56 22 M50 23 L57 23 L54 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <WorkspaceStudy />
        </motion.div>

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
