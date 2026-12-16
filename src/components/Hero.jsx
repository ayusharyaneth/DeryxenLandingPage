import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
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
          transition: { duration: 0.52, ease: EASE_OUT, delay },
        };

  return (
    <section className="hero" id="overview" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-header">
          <div className="hero-headline-col">
            <motion.a className="hero-pill" href="#architecture" {...enterProps(0, 8)}>
              <span className="hero-pill-badge">v0.1.0</span>
              <span>Rust + Tauri 2 for Windows 10/11</span>
              <ArrowRight size={13} aria-hidden="true" />
            </motion.a>

            <h1 className="hero-title" id="hero-title">
              <motion.span className="hero-title-line" {...enterProps(0.05, 18)}>
                Shape your desktop.
              </motion.span>
              <motion.span className="hero-title-line hero-title-accent" {...enterProps(0.12, 18)}>
                Your way.
              </motion.span>
            </h1>
          </div>

          <motion.div className="hero-copy-col" {...enterProps(0.18, 14)}>
            <p className="hero-lead">
              Deryxen brings application launching, running task tracking, lazy system modules, and
              9-tab live personalization into one focused Windows dock — built on a pure Rust core.
            </p>

            <div className="hero-actions">
              <a
                className="btn btn-primary btn-split"
                href={LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                <span>Explore repository</span>
                <span className="btn-split-meta">MIT</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary" href="#interface">
                Explore interface <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <p className="hero-meta-note">
              <span>Windows 10/11 x64</span>
              <span aria-hidden="true">·</span>
              <span>Source build only</span>
              <span aria-hidden="true">·</span>
              <span>No public installer yet</span>
            </p>
          </motion.div>
        </div>

        <motion.div className="hero-showcase-wrap" {...enterProps(0.24, 18)}>
          <WorkspaceStudy />
        </motion.div>
      </div>
    </section>
  );
}
