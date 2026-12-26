import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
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
            <motion.p
              className="ff-hero-tagline"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: AUTH_EASE }}
            >
              Crafted for Seamless Efficiency.
            </motion.p>

            <h1 className="ff-hero-title">
              <MaskedLine delay={0}>Keep your Windows</MaskedLine>
              <MaskedLine delay={0.06} className="ff-title-accent">
                system optimized.
              </MaskedLine>
            </h1>

            <motion.p
              className="ff-hero-subtitle"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1, ease: AUTH_EASE }}
            >
              Deryxen brings practical system maintenance tools together, helping you optimize
              memory usage and clean unnecessary files from your drives.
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
          </div>
        </div>
      </div>
    </section>
  );
}
