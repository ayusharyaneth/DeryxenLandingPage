import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AREAS, LINKS } from '../content';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const FILTERS = ['All', 'Working', 'Partial'];

export default function AreasSection() {
  const [filter, setFilter] = useState('All');

  const visibleAreas = filter === 'All'
    ? AREAS
    : AREAS.filter((area) => area.state === filter);

  return (
    <section className="section areas" id="capabilities" aria-labelledby="capabilities-title">
      <div className="container">
        <div className="areas-head">
          <SectionHead
            index="03"
            label="Capabilities & parity"
            id="capabilities-title"
            title={<>Five connected areas.<br />{' '}Tracked honestly.</>}
            lead="Deryxen organizes the Windows desktop around five core areas. Items marked Working run from source today; Partial items are actively expanding."
          />

          <div className="areas-controls">
            <div className="areas-filter" role="group" aria-label="Filter capabilities by status">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={filter === item ? 'is-active' : ''}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <a
              className="text-link areas-link"
              href={LINKS.parity}
              target="_blank"
              rel="noreferrer"
            >
              View parity matrix <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <Reveal>
          <ol className="areas-list">
            {visibleAreas.map(({ number, title, description, state, detail, icon: Icon }) => (
              <li className="area" key={number}>
                <span className="area-number" aria-hidden="true">{number}</span>
                <span className="area-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <div className="area-main">
                  <h3 className="area-title">{title}</h3>
                  <span className="area-detail">{detail}</span>
                </div>
                <p className="area-copy">{description}</p>
                <span className={`area-state area-state-${state.toLowerCase()}`}>{state}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
