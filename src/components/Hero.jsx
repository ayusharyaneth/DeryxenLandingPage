import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Monitor } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import GitHubMark from './GitHubMark';
import { AUTH_EASE, MaskedLine } from './MotionPrimitives';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const handleDownloadClick = (e) => {
    const target = document.querySelector('#download');
    if (target) {
      e.preventDefault();
      const targetY = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', '#download');
      }
    }
  };

  return (
    <section id="top" className="ff-hero-section">
      <div className="container">
        <div className="ff-hero-frame">
          <div className="ff-sky-backdrop" aria-hidden="true" />
          <div className="ff-sky-grid" aria-hidden="true" />

          <div className="ff-hero-copy">
            <motion.a
              href="#capabilities"
              className="ff-status-pill"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, ease: AUTH_EASE }}
            >
              <span className="ff-status-pulse" aria-hidden="true" />
              <Monitor size={13} aria-hidden="true" />
              <span>Windows 11 · Rust + Tauri 2 · Early development</span>
            </motion.a>

            <h1 className="ff-hero-title">
              <MaskedLine delay={0}>Shape your desktop.</MaskedLine>
              <MaskedLine delay={0.06} className="ff-title-accent">
                Your way.
              </MaskedLine>
            </h1>

            <motion.p
              className="ff-hero-subtitle"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: AUTH_EASE }}
            >
              A lightweight, native-integrated Windows dock, modular insight bar, and live
              token settings workspace built from the ground up in Rust and Tauri 2.
            </motion.p>

            <motion.div
              className="ff-hero-actions"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.14, ease: AUTH_EASE }}
            >
              <a
                className="cta-pill cta-lg"
                href={DOC_LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubMark size={16} />
                <span>View on GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <a
                className="ff-secondary-btn"
                href="#download"
                onClick={handleDownloadClick}
              >
                <span>Download Now</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.dl
              className="ff-hero-facts"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.18, ease: AUTH_EASE }}
            >
              <div className="ff-hero-fact">
                <dt>Architecture</dt>
                <dd>Windows 11 · x86-64 &amp; ARM64</dd>
              </div>
              <div className="ff-hero-fact">
                <dt>Foundation</dt>
                <dd>Rust + Tauri 2 · MIT License</dd>
              </div>
              <div className="ff-hero-fact">
                <dt>Distribution</dt>
                <dd>Official pre-built releases upcoming</dd>
              </div>
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  );
}
