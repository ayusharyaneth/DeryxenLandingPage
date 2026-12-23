import { Check } from 'lucide-react';
import { CORE_FEATURES } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

export default function CapabilitiesStatusSection() {
  return (
    <section id="capabilities" className="ff-framed-band" aria-labelledby="cap-status-heading">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad ff-cap-pad">
            <SectionReveal className="ff-cap-head-band">
              <div>
                <span className="ff-eyebrow">Available Capabilities</span>
                <h2 id="cap-status-heading" className="ff-section-title">
                  Two focused tools for Windows 11
                </h2>
              </div>

              <div className="ff-cap-head-right">
                <p className="ff-section-lead">
                  Deryxen currently focuses exclusively on Memory Optimizer and Drive Cleaner—giving
                  you practical system maintenance without unnecessary extras.
                </p>
              </div>
            </SectionReveal>

            <div className="ff-cap-duo-grid">
              {CORE_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.id} className="ff-cap-duo-card">
                    <div className="ff-cap-card-top">
                      <span className="ff-cap-card-index">{feature.index}</span>
                      <span className="ff-status-tag is-ready">{feature.status}</span>
                    </div>

                    <div className="ff-cap-duo-head">
                      <span className="ff-cap-duo-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="ff-cap-duo-title">{feature.title}</h3>
                        <span className="ff-cap-duo-sub">{feature.subtitle}</span>
                      </div>
                    </div>

                    <p className="ff-cap-duo-summary">{feature.summary}</p>

                    <ul className="ff-cap-duo-list">
                      {feature.highlights.map((item) => (
                        <li key={item}>
                          <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
