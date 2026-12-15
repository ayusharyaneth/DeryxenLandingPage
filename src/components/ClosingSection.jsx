import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../content';
import Reveal from './Reveal';

export default function ClosingSection() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container">
        <Reveal className="closing-frame">
          <span className="crosshair crosshair-tl" aria-hidden="true" />
          <span className="crosshair crosshair-tr" aria-hidden="true" />

          <div className="closing-card">
            <p className="section-index">
              <span className="idx-num">05</span>
              <span className="idx-slash" aria-hidden="true">/</span>
              <span>Follow the repository</span>
            </p>

            <h2 id="closing-title">
              A calmer Windows desktop,
              <br />{' '}
              <span className="accent-text">built in Rust.</span>
            </h2>

            <p>
              Inspect the Cargo workspace, read the parity matrix, or build Deryxen from source on
              Windows 10/11 as it moves toward its first public release.
            </p>

            <div className="closing-actions">
              <a
                className="btn btn-primary"
                href={LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                Explore Deryxen on GitHub <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={LINKS.build}
                target="_blank"
                rel="noreferrer"
              >
                Build instructions <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <span className="closing-mark" aria-hidden="true">D<span>/ 01</span></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
