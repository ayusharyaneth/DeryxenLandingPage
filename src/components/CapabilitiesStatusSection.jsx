import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS, PRODUCT_AREAS, RELEASE_FACTS } from '../data/deryxen';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

function statusBadgeClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development') return 'is-partial';
  return 'is-planned-pill';
}

export default function CapabilitiesStatusSection() {
  const [selectedAreaId, setSelectedAreaId] = useState(PRODUCT_AREAS[0].id);
  const reduceMotion = useReducedMotion();

  const selectedArea =
    PRODUCT_AREAS.find((item) => item.id === selectedAreaId) || PRODUCT_AREAS[0];
  const SelectedIcon = selectedArea.icon;

  return (
    <section id="capabilities" className="ff-framed-band" aria-labelledby="cap-status-heading">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad">
            <SectionReveal className="ff-split-header">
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

            <div className="ff-env-strip" role="region" aria-label="Platform and release summary">
              {RELEASE_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.label} className="ff-env-item">
                    <div className="ff-env-label">
                      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                      <span>{fact.label}</span>
                    </div>
                    <div className="ff-env-val">{fact.value}</div>
                    <div className="ff-env-note">{fact.note}</div>
                  </div>
                );
              })}
            </div>

            <div className="ff-capabilities-bench">
              <div
                className="ff-capability-list"
                role="tablist"
                aria-label="Deryxen capabilities and parity status"
              >
                {PRODUCT_AREAS.map((area) => {
                  const Icon = area.icon;
                  const active = area.id === selectedArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`ff-capability-row ${active ? 'is-active' : ''}`}
                      onClick={() => setSelectedAreaId(area.id)}
                    >
                      <span className="ff-cap-index">{area.index}</span>
                      <span className="ff-cap-icon">
                        <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="ff-cap-label">{area.title}</span>
                      <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                        {area.status}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.article
                  key={selectedArea.id}
                  className="ff-capability-sheet"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: AUTH_EASE }}
                >
                  <div className="ff-sheet-ambient" aria-hidden="true" />
                  <div className="ff-sheet-inner">
                    <div className="ff-sheet-top">
                      <div className="ff-sheet-badge-group">
                        <span className="ff-sheet-icon-box">
                          <SelectedIcon size={20} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <span className="ff-sheet-idx">Capability {selectedArea.index}</span>
                          <h3 className="ff-sheet-title">{selectedArea.title}</h3>
                        </div>
                      </div>
                      <span className={`ff-status-tag ${statusBadgeClass(selectedArea.status)}`}>
                        {selectedArea.status}
                      </span>
                    </div>

                    <p className="ff-sheet-summary">{selectedArea.summary}</p>

                    <div className="ff-parity-items">
                      {selectedArea.items.map((item) => (
                        <div key={item.label} className="ff-parity-item-row">
                          <span className="ff-parity-item-name">{item.label}</span>
                          <span className={`ff-status-tag ${statusBadgeClass(item.state)}`}>
                            {item.state}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="ff-sheet-foot">
                      <a
                        className="inline-link"
                        href={DOC_LINKS.parity}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Inspect full docs/parity-matrix.md</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
