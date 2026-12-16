import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS, PRODUCT_AREAS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

function statusBadgeClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development' || state === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

export default function CapabilitiesStatusSection() {
  return (
    <section id="capabilities" className="ff-framed-band" aria-labelledby="cap-status-heading">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad ff-cap-pad">
            <SectionReveal className="ff-split-header ff-cap-header">
              <div>
                <span className="ff-eyebrow">Capabilities & Release Status</span>
                <h2 id="cap-status-heading" className="ff-section-title">
                  What Deryxen offers—and what works today
                </h2>
              </div>
              <p className="ff-section-lead">
                Deryxen is in early active development (v0.1.0). Every capability below maps to the
                repository parity matrix, distinguishing working functionality from planned work.
              </p>
            </SectionReveal>

            <div className="ff-cap-grid">
              {PRODUCT_AREAS.map((area) => {
                const Icon = area.icon;
                return (
                  <article key={area.id} className="ff-cap-card">
                    <div className="ff-cap-card-head">
                      <div className="ff-cap-card-title-wrap">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <div className="ff-cap-title-stack">
                          <span className="ff-cap-index">{area.index}</span>
                          <h3 className="ff-cap-title">{area.title}</h3>
                        </div>
                      </div>

                      <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                        {area.status}
                      </span>
                    </div>

                    <p className="ff-cap-summary">{area.summary}</p>

                    <div className="ff-cap-items">
                      {area.items.map((item) => (
                        <div key={item.label} className="ff-cap-item-row">
                          <span className="ff-cap-item-name">{item.label}</span>
                          <span className={`ff-status-tag ${statusBadgeClass(item.state)}`}>
                            {item.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="ff-cap-foot">
              <span className="ff-cap-foot-note">
                MIT License · Windows 10/11 x64 · ARM64 Windows is not built or tested
              </span>
              <a
                className="inline-link"
                href={DOC_LINKS.parity}
                target="_blank"
                rel="noreferrer"
              >
                <span>Inspect docs/parity-matrix.md</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
