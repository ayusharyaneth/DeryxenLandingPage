import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';

const FOOTER_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Customize', href: '#customize' },
  { label: 'Architecture', href: DOC_LINKS.architecture, external: true },
  { label: 'Parity matrix', href: DOC_LINKS.parity, external: true },
  { label: 'Build guide', href: DOC_LINKS.build, external: true },
  { label: 'GitHub', href: DOC_LINKS.repository, external: true },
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
        <div className="footer-row">
          <div className="footer-identity">
            <Brand />
            <span className="footer-dot" aria-hidden="true">·</span>
            <p className="footer-tagline">Shape your desktop. Your way.</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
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

        <div className="footer-colophon">
          <span>
            © {new Date().getFullYear()} Deryxen · MIT License · Windows 10/11 x64 (Source build)
          </span>
          <a className="footer-top-link" href="#top" onClick={scrollToTop}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
