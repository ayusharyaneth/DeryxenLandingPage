import { ArrowUpRight, BookOpen, Monitor } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';
import GitHubMark from './GitHubMark';

const SECTION_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Customize', href: '#customize' },
  { label: 'Foundation', href: '#foundation' },
  { label: 'Status', href: '#status' },
];

export default function Footer() {
  return (
    <footer className="ff-footer">
      <div className="container">
        <div className="ff-footer-card">
          <div className="ff-footer-main">
            <div className="ff-footer-identity">
              <Brand />
              <span className="ff-footer-divider" aria-hidden="true" />
              <p className="ff-footer-tagline">Shape your desktop. Your way.</p>
            </div>

            <div className="ff-footer-right">
              <nav className="ff-footer-links" aria-label="Footer navigation">
                {SECTION_LINKS.map(({ label, href }) => (
                  <a key={label} href={href} className="ff-footer-link">
                    {label}
                  </a>
                ))}
              </nav>

              <div className="ff-footer-tiles" aria-label="Project destinations">
                <a
                  href={DOC_LINKS.readme}
                  target="_blank"
                  rel="noreferrer"
                  className="ff-foot-tile"
                  aria-label="Deryxen documentation on GitHub"
                  title="Documentation (README.md)"
                >
                  <BookOpen size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <a
                  href={DOC_LINKS.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="ff-foot-tile"
                  aria-label="Deryxen GitHub repository"
                  title="GitHub repository"
                >
                  <GitHubMark size={14} />
                </a>
                <a
                  href={DOC_LINKS.parity}
                  target="_blank"
                  rel="noreferrer"
                  className="ff-foot-tile is-labeled"
                >
                  <span>Parity</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="ff-footer-colophon">
            <span className="ff-footer-os">
              <Monitor size={12} strokeWidth={1.8} aria-hidden="true" />
              <span>Windows 10/11 x64 · Early development (source build)</span>
            </span>

            <div className="ff-footer-legal">
              <a href={DOC_LINKS.license} target="_blank" rel="noreferrer">
                MIT License
              </a>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} Deryxen</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
