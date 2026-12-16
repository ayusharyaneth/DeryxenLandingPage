import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS, PRODUCT_AREAS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

function statusBadgeClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development' || state === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

export default function CapabilitiesStatusSection() {
  const corePillars = PRODUCT_AREAS.slice(0, 2);
  const roadmapDomains = PRODUCT_AREAS.slice(2);

  return (
    <section id="capabilities" className="ff-framed-band" aria-labelledby="cap-status-heading">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad ff-cap-pad">
            <SectionReveal className="ff-cap-head-band">
              <div>
                <span className="ff-eyebrow">Capabilities & Release Status</span>
                <h2 id="cap-status-heading" className="ff-section-title">
                  What Deryxen brings to Windows 11
                </h2>
              </div>

              <div className="ff-cap-head-right">
                <p className="ff-section-lead">
                  Core launching and token personalization are active in the v0.1.0 workspace,
                  while modular desktop widgets, telemetry popouts, and automation remain underway.
                </p>
                <div className="ff-cap-legend" aria-label="Capability status legend">
                  <span className="ff-status-tag is-ready">Available</span>
                  <span className="ff-status-tag is-partial">In Development</span>
                  <span className="ff-status-tag is-planned-pill">Planned</span>
                </div>
              </div>
            </SectionReveal>

            {/* Zone 1: Working Core Surfaces — Asymmetric Hairline Editorial Split */}
            <div className="ff-cap-monograph">
              <div className="ff-cap-core-split">
                {corePillars.map((area) => {
                  const Icon = area.icon;
                  return (
                    <article key={area.id} className="ff-cap-core-col">
                      <div className="ff-cap-core-top">
                        <span className="ff-cap-editorial-num" aria-hidden="true">
                          {area.index}
                        </span>
                        <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                          {area.status}
                        </span>
                      </div>

                      <div className="ff-cap-core-heading">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <h3 className="ff-cap-core-title">{area.title}</h3>
                      </div>

                      <p className="ff-cap-core-summary">{area.summary}</p>

                      <ul className="ff-cap-spec-list">
                        {area.items.map((item) => (
                          <li key={item.label} className="ff-cap-spec-row">
                            <span className="ff-cap-spec-name">{item.label}</span>
                            <span className={`ff-status-tag ${statusBadgeClass(item.state)}`}>
                              {item.state}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              {/* Zone 2: Active Modules & Platform Directory */}
              <div className="ff-cap-ledger" role="region" aria-label="Modules and release parity">
                {roadmapDomains.map((area) => {
                  const Icon = area.icon;
                  return (
                    <article key={area.id} className="ff-cap-ledger-row">
                      <div className="ff-cap-ledger-id">
                        <span className="ff-cap-ledger-num">{area.index}</span>
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={15} strokeWidth={1.75} />
                        </span>
                        <div className="ff-cap-ledger-heading">
                          <h3 className="ff-cap-ledger-title">{area.title}</h3>
                          <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                            {area.status}
                          </span>
                        </div>
                      </div>

                      <p className="ff-cap-ledger-summary">{area.summary}</p>

                      <ul className="ff-cap-ledger-items">
                        {area.items.map((item) => (
                          <li key={item.label} className="ff-cap-spec-row">
                            <span className="ff-cap-spec-name">{item.label}</span>
                            <span className={`ff-status-tag ${statusBadgeClass(item.state)}`}>
                              {item.state}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>

            <div className="ff-cap-foot">
              <span className="ff-cap-foot-note">
                MIT License · Windows 11 (x86-64 &amp; ARM64) · Early development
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
