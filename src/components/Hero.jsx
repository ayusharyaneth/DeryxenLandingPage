import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, Monitor } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import DockStage from './DockStage';
import GitHubMark from './GitHubMark';
import { AUTH_EASE, MaskedLine } from './MotionPrimitives';

export default function Hero({ theme = 'light' }) {
  const [edge, setEdge] = useState('bottom');
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section id="top" ref={heroRef} className="ff-hero-section">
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
                onClick={(e) => {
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
                }}
              >
                <span>Download Now</span>
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.p
              className="ff-hero-meta"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.18, ease: AUTH_EASE }}
            >
              v0.1.0 Early development · Windows 11 (x86-64 &amp; ARM64) · MIT License
            </motion.p>
          </div>

          <motion.div
            className="ff-hero-stage-anchor"
            style={reduceMotion ? undefined : { y: stageY }}
            initial={reduceMotion ? false : { opacity: 0.01, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: AUTH_EASE }}
          >
            <DockStage
              edge={edge}
              onSelectEdge={setEdge}
              effect="magnify"
              accent={theme === 'dark' ? '#4f8cff' : '#155dfc'}
              reflection
              interactiveControls
              showModules
              caption="Deryxen Dock · Live interactive preview"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
