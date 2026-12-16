import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../content';
import Brand from './Brand';

const COLUMNS = [
  {
    heading: 'Navigation',
    links: [
      { label: 'Philosophy', href: '#philosophy' },
      { label: 'Interface', href: '#interface' },
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Architecture', href: '#architecture' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    heading: 'Documentation',
    links: [
      { label: 'Architecture', href: LINKS.architecture, external: true },
      { label: 'Parity matrix', href: LINKS.parity, external: true },
      { label: 'Build guide', href: LINKS.build, external: true },
      { label: 'Testing', href: LINKS.testing, external: true },
    ],
  },
  {
    heading: 'Repository',
    links: [
      { label: 'GitHub', href: LINKS.repository, external: true },
      { label: 'Changelog', href: LINKS.changelog, external: true },
      { label: 'Contributing', href: LINKS.contributing, external: true },
      { label: 'MIT license', href: LINKS.license, external: true },
      { label: 'Security', href: LINKS.security, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p className="footer-tagline">
              A Windows 10/11 desktop dock built with Rust and Tauri 2. Focused by default,
              documented honestly.
            </p>
            <div className="footer-meta">
              <span>v0.1.0</span>
              <span aria-hidden="true">·</span>
              <span>Windows x64</span>
              <span aria-hidden="true">·</span>
              <span>MIT License</span>
            </div>
          </div>

          <div className="footer-columns">
            {COLUMNS.map((col) => (
              <div className="footer-col" key={col.heading}>
                <p className="footer-col-title">{col.heading}</p>
                <ul>
                  {col.links.map(({ label, href, external }) => (
                    <li key={label}>
                      {external ? (
                        <a href={href} target="_blank" rel="noreferrer">
                          <span>{label}</span>
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      ) : (
                        <a href={href}>{label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Deryxen · MIT License</span>
          <span>Source build only — no public installer yet</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
