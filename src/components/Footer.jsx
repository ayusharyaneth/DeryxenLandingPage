import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';

const FOOTER_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Customize', href: '#customize' },
  { label: 'Architecture', href: DOC_LINKS.architecture, external: true },
  { label: 'Parity', href: DOC_LINKS.parity, external: true },
  { label: 'GitHub', href: DOC_LINKS.repository, external: true },
];

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="ff-footer">
      <div className="container">
        <div className="ff-footer-panel">
          <div className="ff-footer-top">
            <div className="ff-footer-brand">
              <Brand />
              <span className="ff-footer-sep" aria-hidden="true" />
              <p className="ff-footer-tagline">Shape your desktop. Your way.</p>
            </div>

            <nav className="ff-footer-nav" aria-label="Footer navigation">
              {FOOTER_LINKS.map(({ label, href, external }) =>
                external ? (
                  <a key={label} href={href} target="_blank" rel="noreferrer">
                    <span>{label}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ),
              )}
            </nav>
          </div>

          <div className="ff-footer-bottom">
            <span>© {new Date().getFullYear()} Deryxen · MIT License · Windows 10/11 x64</span>
            <div className="ff-footer-meta">
              <span>Early development · Source build</span>
              <a className="ff-footer-top-link" href="#top" onClick={scrollToTop}>
                Top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
