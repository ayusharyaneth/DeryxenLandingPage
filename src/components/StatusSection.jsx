import { ArrowUpRight } from 'lucide-react';
import { FACTS, LINKS } from '../content';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const CLARITY = [
  {
    label: 'Documented',
    text: 'Product direction, design principles and contribution guidance.',
  },
  {
    label: 'Planned',
    text: 'Five connected areas of the desktop experience.',
  },
  {
    label: 'Not yet available',
    text: 'Application build, installer and public release.',
  },
];

export default function StatusSection() {
  return (
    <section className="section status" id="status" aria-labelledby="status-title">
      <div className="container status-grid">
        <div className="status-copy">
          <SectionHead
            index="04"
            label="Development status"
            id="status-title"
            title={<>Built in the open.<br />{' '}Documented honestly.</>}
          />
          <p className="status-lead">
            Deryxen is at an early stage. The public repository currently documents the product
            direction and contribution guidance; the application implementation and release
            process have not been published.
          </p>

          <ul className="status-clarity">
            {CLARITY.map(({ label, text }) => (
              <li key={label}>
                <span>{label}</span>
                <p>{text}</p>
              </li>
            ))}
          </ul>

          <div className="status-actions">
            <a
              className="btn btn-primary"
              href={LINKS.repository}
              target="_blank"
              rel="noreferrer"
            >
              Follow development <ArrowUpRight size={16} aria-hidden="true" />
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
        </div>

        <Reveal className="record">
          <div className="record-head">
            <span>Project record</span>
            <span className="record-state"><i aria-hidden="true" /> Early development</span>
          </div>

          <dl className="record-list">
            {FACTS.map(([label, value]) => (
              <div className="record-row" key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="record-foot">
            <span>Source: public project repository</span>
            <a
              href={LINKS.repository}
              target="_blank"
              rel="noreferrer"
              aria-label="Open the Deryxen repository"
            >
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
