import { BookOpen, History, Info } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';
import GitHubMark from './GitHubMark';

export default function Footer({ onNavigate }) {
  const handleInternal = (e, to) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <footer className="ff-footer">
      <div className="container">
        <div className="ff-footer-card">
          <div className="ff-footer-top">
            <div className="ff-footer-brand">
              <Brand onNavigate={onNavigate} />
              <span className="ff-footer-divider" aria-hidden="true" />
              <p className="ff-footer-tagline">Crafted for Seamless Efficiency.</p>
            </div>

            <nav className="ff-footer-links" aria-label="Footer navigation">
              <a
                href="/about"
                className="ff-foot-tile"
                onClick={(e) => handleInternal(e, '/about')}
              >
                <Info size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>About</span>
              </a>

              <a
                href="/docs"
                className="ff-foot-tile"
                onClick={(e) => handleInternal(e, '/docs')}
              >
                <BookOpen size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Docs</span>
              </a>

              <a
                href={DOC_LINKS.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="ff-foot-tile"
              >
                <GitHubMark size={14} />
                <span>GitHub</span>
              </a>

              <a
                href="/changelog"
                className="ff-foot-tile"
                onClick={(e) => handleInternal(e, '/changelog')}
              >
                <History size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Changelog</span>
              </a>
            </nav>
          </div>

          <div className="ff-footer-bottom">
            <span className="ff-footer-copyright">
              © {new Date().getFullYear()} Deryxen
            </span>
            <span className="ff-footer-meta">Windows 11 · MIT License</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
