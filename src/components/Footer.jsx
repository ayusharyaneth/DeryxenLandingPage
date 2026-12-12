import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../content';
import Brand from './Brand';

const FOOTER_LINKS = [
  { label: 'Repository', href: LINKS.repository },
  { label: 'Changelog', href: LINKS.changelog },
  { label: 'Contributing', href: LINKS.contributing },
  { label: 'MIT license', href: LINKS.license },
  { label: 'Security', href: LINKS.security },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Brand />
            <p className="footer-tagline">
              A more personal Windows desktop.
              <br />
              In early development.
            </p>
          </div>

          <nav className="footer-links" aria-label="Project links">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Deryxen</span>
          <span>Windows · Rust direction · Early development</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
