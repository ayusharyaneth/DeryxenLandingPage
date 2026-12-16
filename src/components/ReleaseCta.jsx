import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import GitHubMark from './GitHubMark';
import { SectionReveal } from './MotionPrimitives';

export default function ReleaseCta() {
  return (
    <section className="section cta-section" aria-labelledby="closing-cta-title">
      <div className="container">
        <SectionReveal className="cta-banner">
          <p className="eyebrow-tag">Shape your desktop. Your way.</p>
          <h2 className="cta-heading" id="closing-cta-title">
            Follow Deryxen as it moves toward its first public release.
          </h2>
          <p className="cta-copy">
            Read the architecture notes, check the parity matrix, or build the Cargo workspace from
            source on Windows 10/11.
          </p>
          <div className="cta-actions">
            <a
              className="cta-pill cta-lg"
              href={DOC_LINKS.repository}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubMark size={15} />
              <span>View source on GitHub</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              className="btn-outline"
              href={DOC_LINKS.readme}
              target="_blank"
              rel="noreferrer"
            >
              <span>Read README</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
