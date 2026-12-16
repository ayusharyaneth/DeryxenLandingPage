import { ArrowUpRight } from 'lucide-react';
import { LINKS } from '../content';
import Reveal from './Reveal';

export default function ClosingSection() {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="container">
        <Reveal className="closing-surface">
          <p className="section-index closing-index">
            <span className="idx-num">06</span>
            <span className="idx-slash" aria-hidden="true">/</span>
            <span>Open repository</span>
          </p>

          <h2 id="closing-title">
            A calmer Windows desktop,{' '}
            <span className="closing-accent">built in Rust.</span>
          </h2>

          <p className="closing-lead">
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
              className="btn btn-secondary"
              href={LINKS.build}
              target="_blank"
              rel="noreferrer"
            >
              Read build guide <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
