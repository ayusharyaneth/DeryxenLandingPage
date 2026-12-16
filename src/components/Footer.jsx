import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';

const FOOTER_GROUPS = [
  {
    title: 'Explore',
    links: [
      { label: 'Experience', href: '#experience' },
      { label: 'Capabilities', href: '#capabilities' },
      { label: 'Customize', href: '#customize' },
      { label: 'Foundation', href: '#foundation' },
      { label: 'Status', href: '#status' },
    ],
  },
  {
    title: 'Documentation',
    links: [
      { label: 'README', href: DOC_LINKS.readme, external: true },
      { label: 'Architecture', href: DOC_LINKS.architecture, external: true },
      { label: 'Parity matrix', href: DOC_LINKS.parity, external: true },
      { label: 'Build guide', href: DOC_LINKS.build, external: true },
      { label: 'Testing', href: DOC_LINKS.testing, external: true },
    ],
  },
  {
    title: 'Repository',
    links: [
      { label: 'GitHub', href: DOC_LINKS.repository, external: true },
      { label: 'Changelog', href: DOC_LINKS.changelog, external: true },
      { label: 'Contributing', href: DOC_LINKS.contributing, external: true },
      { label: 'MIT license', href: DOC_LINKS.license, external: true },
      { label: 'Security', href: DOC_LINKS.security, external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Brand />
            <p className="footer-tagline">Shape your desktop. Your way.</p>
            <p className="footer-summary">
              Windows 10/11 x64 desktop customization project built with Rust and Tauri 2. Source
              build only; no public installer yet.
            </p>
          </div>

          <div className="footer-nav-groups">
            {FOOTER_GROUPS.map((group) => (
              <div className="footer-group" key={group.title}>
                <p className="footer-group-title">{group.title}</p>
                <ul>
                  {group.links.map(({ label, href, external }) => (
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

        <div className="footer-bar">
          <span>© {new Date().getFullYear()} Deryxen · MIT License</span>
          <span>Windows 10/11 x64 · Rust + Tauri 2</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
