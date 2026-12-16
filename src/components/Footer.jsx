import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';
import { SectionReveal } from './MotionPrimitives';

const DOCUMENTATION_LINKS = [
  { label: 'README', href: DOC_LINKS.readme },
  { label: 'Architecture', href: DOC_LINKS.architecture },
  { label: 'Parity matrix', href: DOC_LINKS.parity },
  { label: 'Build guide', href: DOC_LINKS.build },
  { label: 'Testing', href: DOC_LINKS.testing },
];

const PROJECT_LINKS = [
  { label: 'GitHub', href: DOC_LINKS.repository },
  { label: 'Changelog', href: DOC_LINKS.changelog },
  { label: 'Contributing', href: DOC_LINKS.contributing },
  { label: 'MIT license', href: DOC_LINKS.license },
  { label: 'Security', href: DOC_LINKS.security },
];

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <SectionReveal className="footer-top" y={12}>
          <div className="footer-brand-block">
            <Brand />
            <p className="footer-tagline">Shape your desktop. Your way.</p>
            <p className="footer-summary">
              Windows 10/11 x64 desktop customization project built with Rust and Tauri 2.
            </p>
            <div className="footer-nav-anchors" aria-label="Quick section jump">
              <a href="#experience">Experience</a>
              <a href="#capabilities">Capabilities</a>
              <a href="#customize">Customize</a>
              <a href="#status">Status</a>
            </div>
          </div>

          <div className="footer-groups">
            <div className="footer-group">
              <p className="footer-group-title">Documentation</p>
              <ul>
                {DOCUMENTATION_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      <span>{label}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-group">
              <p className="footer-group-title">Project</p>
              <ul>
                {PROJECT_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer">
                      <span>{label}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionReveal>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>© {new Date().getFullYear()} Deryxen · MIT License</span>
            <span className="footer-sep" aria-hidden="true">·</span>
            <span>Early development · Source build only (no public installer yet)</span>
          </div>
          <a className="footer-top-link" href="#top" onClick={scrollToTop}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
