import { ArrowUpRight } from 'lucide-react';
import { AREAS, LINKS } from '../content';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function AreasSection() {
  return (
    <section className="section areas" id="areas" aria-labelledby="areas-title">
      <div className="container">
        <div className="areas-head">
          <SectionHead
            index="03"
            label="Planned areas"
            id="areas-title"
            title={<>Five areas.<br />{' '}One workspace.</>}
            lead="The direction is organised around five connected parts of the desktop experience. All five are planned; none are available in a public build yet."
          />
          <a
            className="text-link areas-link"
            href={LINKS.readme}
            target="_blank"
            rel="noreferrer"
          >
            Read the project overview <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <Reveal>
          <ol className="areas-list">
            {AREAS.map(({ number, title, description, icon: Icon }) => (
              <li className="area" key={number}>
                <span className="area-number" aria-hidden="true">{number}</span>
                <span className="area-icon" aria-hidden="true">
                  <Icon size={17} strokeWidth={1.7} />
                </span>
                <h3 className="area-title">{title}</h3>
                <p className="area-copy">{description}</p>
                <span className="area-state">Planned</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
