import { useState } from 'react';
import { ArrowUpRight, Code2, Folder, Globe, Settings2 } from 'lucide-react';
import { ACCENT_PRESETS, DOCK_EDGES, DOC_LINKS, PRODUCT_AREAS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

function statusBadgeClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development' || state === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

const MINI_TILES = [
  { id: 'files', label: 'Files', icon: Folder, badge: 2 },
  { id: 'browser', label: 'Browser', icon: Globe, badge: 3 },
  { id: 'code', label: 'Editor', icon: Code2, badge: 0 },
  { id: 'settings', label: 'Settings', icon: Settings2, badge: 1 },
];

export default function CapabilitiesStatusSection() {
  const [miniEdge, setMiniEdge] = useState('bottom');
  const [miniAccent, setMiniAccent] = useState(ACCENT_PRESETS[0].hex);

  const flagships = PRODUCT_AREAS.slice(0, 2);
  const matrixRows = PRODUCT_AREAS.slice(2);

  return (
    <section id="capabilities" className="ff-framed-band" aria-labelledby="cap-status-heading">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad ff-cap-pad">
            <SectionReveal className="ff-cap-head-band">
              <div className="ff-cap-head-left">
                <span className="ff-eyebrow">Capabilities & Release Status</span>
                <h2 id="cap-status-heading" className="ff-section-title">
                  What Deryxen brings to Windows 11
                </h2>
              </div>

              <div className="ff-cap-head-right">
                <p className="ff-section-lead">
                  Core launcher and styling foundations are working in v0.1.0 today while additional
                  widgets, system popouts, and automation triggers remain in progress.
                </p>
                <div className="ff-cap-legend" aria-label="Capability status legend">
                  <span className="ff-status-tag is-ready">Available</span>
                  <span className="ff-status-tag is-partial">In Development</span>
                  <span className="ff-status-tag is-planned-pill">Planned</span>
                </div>
              </div>
            </SectionReveal>

            {/* Tier 1: Asymmetric Flagship Core Panels (equal row height) */}
            <div className="ff-cap-flagships">
              {flagships.map((area) => {
                const Icon = area.icon;
                const isDock = area.id === 'dock';

                return (
                  <article
                    key={area.id}
                    className={`ff-cap-flagship ${isDock ? 'is-dock' : 'is-tokens'}`}
                    style={!isDock ? { '--mini-accent': miniAccent } : undefined}
                  >
                    <div className="ff-cap-flagship-top">
                      <div className="ff-cap-card-title-wrap">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <div className="ff-cap-title-stack">
                          <span className="ff-cap-index">{area.index} · Core Surface</span>
                          <h3 className="ff-cap-title">{area.title}</h3>
                        </div>
                      </div>
                      <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                        {area.status}
                      </span>
                    </div>

                    <p className="ff-cap-flagship-summary">{area.summary}</p>

                    {isDock ? (
                      <div className="ff-mini-preview ff-mini-dock-scene">
                        <div className="ff-mini-bar-head">
                          <span>Monitor edge</span>
                          <div className="ff-mini-edge-row" role="group" aria-label="Edge options">
                            {DOCK_EDGES.map((edge) => (
                              <button
                                key={edge.id}
                                type="button"
                                className={`ff-mini-chip ${miniEdge === edge.id ? 'is-active' : ''}`}
                                aria-pressed={miniEdge === edge.id}
                                onClick={() => setMiniEdge(edge.id)}
                              >
                                {edge.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className={`ff-mini-dock-stage edge-${miniEdge}`}>
                          <div className="ff-mini-dock-pill">
                            {MINI_TILES.map((tile) => {
                              const TileIcon = tile.icon;
                              return (
                                <span key={tile.id} className="ff-mini-dock-tile" aria-hidden="true">
                                  <TileIcon size={14} strokeWidth={1.8} />
                                  {tile.badge > 0 && (
                                    <span className="ff-mini-dot" />
                                  )}
                                </span>
                              );
                            })}
                            <span className="ff-mini-dock-sep" aria-hidden="true" />
                            <span className="ff-mini-dock-clock">09:41</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="ff-mini-preview ff-mini-token-scene">
                        <div className="ff-mini-bar-head">
                          <span>Live tokens (--accent)</span>
                          <div className="ff-mini-swatch-row" role="group" aria-label="Accent colors">
                            {ACCENT_PRESETS.map((preset) => (
                              <button
                                key={preset.id}
                                type="button"
                                className={`ff-mini-swatch ${
                                  miniAccent === preset.hex ? 'is-active' : ''
                                }`}
                                aria-label={preset.label}
                                aria-pressed={miniAccent === preset.hex}
                                onClick={() => setMiniAccent(preset.hex)}
                              >
                                <span style={{ background: preset.hex }} aria-hidden="true" />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="ff-mini-token-rows">
                          <div className="ff-mini-token-line">
                            <span>--accent</span>
                            <code>
                              <i
                                className="ff-mini-token-dot"
                                style={{ background: miniAccent }}
                                aria-hidden="true"
                              />
                              {miniAccent}
                            </code>
                          </div>
                          <div className="ff-mini-token-line">
                            <span>--dock-bg</span>
                            <code>rgba(15, 19, 27, 0.72)</code>
                          </div>
                          <div className="ff-mini-token-line">
                            <span>Ctrl+K</span>
                            <code>9 settings tabs · JSON</code>
                          </div>
                        </div>
                      </div>
                    )}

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

            {/* Tier 2: Editorial Specification Matrix */}
            <div className="ff-cap-matrix" role="region" aria-label="Module and platform parity">
              {matrixRows.map((area) => {
                const Icon = area.icon;
                return (
                  <article key={area.id} className="ff-cap-matrix-row">
                    <div className="ff-cap-matrix-id">
                      <span className="ff-cap-icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <div className="ff-cap-matrix-meta">
                        <span className="ff-cap-index">{area.index}</span>
                        <h3 className="ff-cap-title">{area.title}</h3>
                      </div>
                      <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                        {area.status}
                      </span>
                    </div>

                    <p className="ff-cap-matrix-summary">{area.summary}</p>

                    <div className="ff-cap-matrix-items">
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
