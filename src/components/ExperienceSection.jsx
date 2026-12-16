import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS, PRODUCT_AREAS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

export default function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionReveal className="intro-split">
          <div>
            <p className="eyebrow-tag">01 · Product Vision</p>
            <h2 className="section-heading" id="experience-title">
              One Windows workspace, shaped around how you work.
            </h2>
          </div>

          <div className="intro-right">
            <p className="section-copy">
              Windows separates app launching, system telemetry, and visual settings across unrelated
              menus. Deryxen brings those everyday touchpoints together into one lightweight surface
              where modules only run when docked and every preference persists immediately.
            </p>
            <a
              className="inline-link"
              href={DOC_LINKS.parity}
              target="_blank"
              rel="noreferrer"
            >
              <span>Inspect the parity matrix</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </SectionReveal>

        <div className="capabilities-block" id="capabilities">
          <div className="block-subhead">
            <p className="eyebrow-tag">02 · Five Core Areas</p>
            <p className="block-note">
              Implemented features run from source today; partial and planned items are labeled explicitly.
            </p>
          </div>

          <ol className="capability-rows">
            {PRODUCT_AREAS.map(({ id, index, title, status, summary, repoDetail, icon: Icon }, i) => (
              <SectionReveal key={id} delay={i * 0.04} y={14}>
                <li className="capability-row">
                  <div className="cap-left">
                    <span className="cap-index">{index}</span>
                    <span className="cap-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="cap-title">{title}</h3>
                      <span className={`cap-status cap-status-${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </div>
                  </div>

                  <div className="cap-right">
                    <p className="cap-summary">{summary}</p>
                    <p className="cap-detail">{repoDetail}</p>
                  </div>
                </li>
              </SectionReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
