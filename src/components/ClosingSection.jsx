import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../content';
import Reveal from './Reveal';

export default function ClosingSection() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container">
        <Reveal className="closing-frame">
          <div className="closing-card">
            <p className="section-index">
              <span className="idx-num">05</span>
              <span className="idx-slash" aria-hidden="true">/</span>
              <span>Follow the project</span>
            </p>

            <h2 id="closing-title">
              A clearer desktop
              <br />{' '}
              <span className="accent-text">starts with an idea.</span>
            </h2>

            <p>
              Follow the repository for project updates as Deryxen moves from concept towards
              implementation.
            </p>

            <div className="closing-actions">
              <a
                className="btn btn-primary"
                href={LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                Follow Deryxen on GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={LINKS.changelog}
                target="_blank"
                rel="noreferrer"
              >
                Read the changelog <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <span className="closing-mark" aria-hidden="true">D<span>/ 01</span></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
