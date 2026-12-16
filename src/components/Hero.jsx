import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import DockStage from './DockStage';
import GitHubMark from './GitHubMark';
import { AUTH_EASE, MaskedLine } from './MotionPrimitives';

export default function Hero({ theme }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-top">
          <div className="hero-left">
            <motion.a
              className="status-badge"
              href="#status"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: AUTH_EASE }}
            >
              <span className="status-badge-dot" aria-hidden="true" />
              <span>Early development · Windows 10/11 · Rust + Tauri 2</span>
              <ArrowRight size={13} aria-hidden="true" />
            </motion.a>

            <h1 className="hero-title" id="hero-title">
              <MaskedLine delay={0.04}>Shape your desktop.</MaskedLine>
              <MaskedLine className="hero-title-highlight" delay={0.1}>
                Your way.
              </MaskedLine>
            </h1>
          </div>

          <motion.div
            className="hero-right"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, ease: AUTH_EASE, delay: 0.12 }}
          >
            <p className="hero-summary">
              Deryxen is a customizable Windows desktop environment in active development — bringing
              application launching, task switching, glanceable modules, and live appearance
              controls into one coherent workspace.
            </p>

            <div className="hero-actions">
              <a
                className="cta-pill cta-lg"
                href={DOC_LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubMark size={15} />
                <span>Explore on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="btn-outline" href="#customize">
                <span>Preview settings</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <p className="hero-footnote">
              Builds from source on Windows x64 · No public installer yet · MIT License
            </p>
          </motion.div>
        </div>

        <motion.div
          className="hero-stage-shell"
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.52, ease: AUTH_EASE, delay: 0.18 }}
        >
          <DockStage theme={theme} />
        </motion.div>
      </div>
    </section>
  );
}
