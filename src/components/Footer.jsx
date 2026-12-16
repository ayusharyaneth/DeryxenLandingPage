import { BookOpen } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import Brand from './Brand';
import GitHubMark from './GitHubMark';

export default function Footer({ onNavigate }) {
  const handleDocsClick = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/docs');
  };

  return (
    <footer className="ff-footer">
      <div className="container">
        <div className="ff-footer-card">
          <div className="ff-footer-main">
            <div className="ff-footer-identity">
              <Brand onNavigate={onNavigate} />
              <span className="ff-footer-divider" aria-hidden="true" />
              <span className="ff-footer-copyright">© {new Date().getFullYear()} Deryxen</span>
            </div>

            <div className="ff-footer-tiles" aria-label="Project destinations">
              <a
                href="/docs"
                className="ff-foot-tile"
                onClick={handleDocsClick}
              >
                <BookOpen size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>Docs</span>
              </a>
              <a
                href={DOC_LINKS.repository}
                target="_blank"
                rel="noreferrer"
                className="ff-foot-tile"
              >
                <GitHubMark size={14} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
