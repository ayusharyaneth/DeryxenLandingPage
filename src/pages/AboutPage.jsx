import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Cpu,
  Layers,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import DockStage from '../components/DockStage';
import GitHubMark from '../components/GitHubMark';
import { SectionReveal } from '../components/MotionPrimitives';
import { DOC_LINKS, PRODUCT_AREAS, SITE_URL } from '../data/deryxen';

const PHILOSOPHY_PRINCIPLES = [
  {
    num: '01',
    title: 'Personal by design',
    body: 'Adapt screen edge, alignment, hover transforms, accent hex tokens, surface transparency, and active modules cleanly to your workflow.',
  },
  {
    num: '02',
    title: 'Lazy resource activation',
    body: 'Inline Clock, CPU, RAM, and Net modules stay dormant unless pinned to your dock—preventing unnecessary background polling timers.',
  },
  {
    num: '03',
    title: 'Single source of state',
    body: 'All preferences persist through deryxen-core in versioned local JSON (%APPDATA%\\Deryxen\\config.json) with live UI updates and bounds validation.',
  },
  {
    num: '04',
    title: 'Focused without clutter',
    body: 'Keep application launching, window tracking, glanceable system metrics, and nine-tab configuration cohesive on Windows 11.',
  },
];

const ARCHITECTURE_LAYERS = [
  {
    layer: 'deryxen-core',
    role: 'Pure Rust core',
    detail:
      'Owns Config v2 schema serialization, migration, field clamping (sanitize), typed dock item models, and the Settings search registry with zero OS dependencies.',
  },
  {
    layer: 'deryxen-platform',
    role: 'Windows 11 integration',
    detail:
      'Isolates native Win32 process launching, open window enumeration, shell folders, and CPU/RAM/Net sampling via the windows crate.',
  },
  {
    layer: 'app/src-tauri',
    role: 'Tauri 2 desktop shell',
    detail:
      'Hosts dual webviews (frameless Dock window and top-level Settings window), tray integration, global hotkeys, and typed IPC command handlers.',
  },
  {
    layer: 'app/src',
    role: 'TypeScript + CSS UI',
    detail:
      'Renders dock transforms, reflections, inline module gauges, and the live-apply 9-tab Settings experience inside Windows WebView2.',
  },
];

function areaStatusClass(status) {
  if (status === 'Available') return 'is-ready';
  if (status === 'In Development' || status === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

export default function AboutPage({ onNavigate }) {
  const coreFiveAreas = PRODUCT_AREAS.slice(0, 5);

  const handleInternal = (e, to) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="subpage-stack">
      {/* A. About Hero */}
      <section className="ff-hero-section sub-hero-section" aria-labelledby="about-heading">
        <div className="container">
          <div className="ff-hero-frame sub-hero-frame">
            <div className="ff-sky-backdrop" aria-hidden="true" />
            <div className="ff-sky-grid" aria-hidden="true" />

            <div className="sub-hero-inner">
              <div className="sub-hero-copy">
                <a
                  href="/"
                  className="sub-back-link"
                  onClick={(e) => handleInternal(e, '/')}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Back to Deryxen Home</span>
                </a>

                <span className="ff-eyebrow sub-eyebrow">About Deryxen</span>
                <h1 id="about-heading" className="sub-hero-title">
                  Shape your desktop. <span className="ff-title-accent">Your way.</span>
                </h1>
                <p className="sub-hero-lead">
                  Deryxen is an open-source Windows 11 desktop customization workspace built in Rust
                  and Tauri 2—uniting an application dock, lazy inline widgets, system insights,
                  and live visual configuration under one coherent architecture.
                </p>

                <div className="sub-hero-actions">
                  <a
                    href="/docs"
                    className="cta-pill cta-lg"
                    onClick={(e) => handleInternal(e, '/docs')}
                  >
                    <BookOpen size={15} aria-hidden="true" />
                    <span>Read Documentation</span>
                  </a>
                  <a
                    href={DOC_LINKS.repository}
                    className="ff-secondary-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubMark size={15} />
                    <span>GitHub Repository</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="about-hero-stage" aria-label="Deryxen dock and settings preview">
                <DockStage
                  edge="bottom"
                  effect="magnify"
                  showModules
                  showSettingsOverlay
                  activeSettingTab="Appearance"
                  caption="Windows 11 · Rust + Tauri 2 · Workspace v0.1.0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. What is Deryxen? & C. Product Philosophy */}
      <section className="ff-framed-band" aria-labelledby="about-purpose-heading">
        <div className="container">
          <div className="ff-frame-shell">
            <span className="ff-corner-tick is-tl" aria-hidden="true" />
            <span className="ff-corner-tick is-tr" aria-hidden="true" />

            <div className="ff-section-pad">
              <SectionReveal className="about-purpose-grid">
                <div>
                  <span className="ff-eyebrow">Purpose &amp; Audience</span>
                  <h2 id="about-purpose-heading" className="ff-section-title">
                    What is Deryxen?
                  </h2>
                </div>
                <div className="about-prose">
                  <p>
                    Deryxen is a desktop customization workspace built specifically for Windows 11.
                    Rather than forcing users to assemble mismatched utilities for application
                    launching, system monitors, and appearance personalization, Deryxen models them
                    inside one schema-backed Rust workspace.
                  </p>
                  <p>
                    Designed for users who want direct control over monitor placement, visual
                    tokens, and resource footprint, the dock isolates Win32 system integration inside
                    Rust while rendering its chrome cleanly through Windows Edge WebView2.
                  </p>
                </div>
              </SectionReveal>

              <div className="about-principles-grid" aria-label="Product engineering principles">
                {PHILOSOPHY_PRINCIPLES.map((item) => (
                  <article key={item.num} className="about-principle-cell">
                    <span className="about-cell-num">{item.num}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Core Product Areas */}
      <section className="ff-framed-band" aria-labelledby="about-areas-heading">
        <div className="container">
          <div className="ff-frame-shell">
            <span className="ff-corner-tick is-tl" aria-hidden="true" />
            <span className="ff-corner-tick is-tr" aria-hidden="true" />

            <div className="ff-section-pad">
              <SectionReveal className="ff-split-header">
                <div>
                  <span className="ff-eyebrow">Product Scope</span>
                  <h2 id="about-areas-heading" className="ff-section-title">
                    Five core functional areas
                  </h2>
                </div>
                <p className="ff-section-lead">
                  Each domain reflects its real verification status inside the Deryxen Cargo
                  workspace—clearly separating active implementation from ongoing work.
                </p>
              </SectionReveal>

              <div className="about-areas-list">
                {coreFiveAreas.map((area) => {
                  const Icon = area.icon;
                  return (
                    <article key={area.id} className="about-area-row">
                      <div className="about-area-head">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <div>
                          <h3>{area.title}</h3>
                          <span className={`ff-status-tag ${areaStatusClass(area.status)}`}>
                            {area.status}
                          </span>
                        </div>
                      </div>
                      <p className="about-area-summary">{area.summary}</p>
                      <ul className="about-area-items">
                        {area.items.map((sub) => (
                          <li key={sub.label}>
                            <span>{sub.label}</span>
                            <span className={`ff-status-tag ${areaStatusClass(sub.state)}`}>
                              {sub.state}
                            </span>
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

      {/* E. Technology & Architecture + F. Development Status */}
      <section className="ff-framed-band" aria-labelledby="about-arch-heading">
        <div className="container">
          <div className="ff-frame-shell ff-status-shell">
            <span className="ff-corner-tick is-tl" aria-hidden="true" />
            <span className="ff-corner-tick is-tr" aria-hidden="true" />

            <div className="ff-section-pad">
              <SectionReveal className="ff-split-header">
                <div>
                  <span className="ff-eyebrow">Engineering Stack</span>
                  <h2 id="about-arch-heading" className="ff-section-title">
                    Architecture &amp; development status
                  </h2>
                </div>
                <p className="ff-section-lead">
                  Strict separation keeps core config logic platform-agnostic while isolating
                  Windows 11 Win32 calls inside <code>deryxen-platform</code>.
                </p>
              </SectionReveal>

              <div className="about-arch-grid">
                {ARCHITECTURE_LAYERS.map((entry) => (
                  <article key={entry.layer} className="about-arch-card">
                    <div className="about-arch-top">
                      <code>{entry.layer}</code>
                      <span>{entry.role}</span>
                    </div>
                    <p>{entry.detail}</p>
                  </article>
                ))}
              </div>

              <div className="about-status-box">
                <div className="about-status-main">
                  <div className="about-status-title-row">
                    <ShieldCheck size={17} aria-hidden="true" />
                    <h3>Early development milestone (Cargo v0.1.0)</h3>
                  </div>
                  <p>
                    Implemented functionality includes launcher dock chrome, typed items,
                    running-app grouping indicators, 6 transform effects, lazy Clock/CPU/RAM/Net
                    meters, the 9-tab Settings shell with search, and Config v2 persistence.
                    Upcoming work focuses on Windows 11 packaged pre-built installers (x86-64 and
                    ARM64), DWM task thumbnails, Window Dodge auto-hide, and additional widgets.
                  </p>
                </div>
                <div className="about-status-specs">
                  <div>
                    <Cpu size={14} aria-hidden="true" />
                    <span>Windows 11 · x86-64 &amp; ARM64 target</span>
                  </div>
                  <div>
                    <Layers size={14} aria-hidden="true" />
                    <span>Rust 1.85+ · Tauri 2 · WebView2</span>
                  </div>
                  <div>
                    <Sliders size={14} aria-hidden="true" />
                    <span>MIT License · No public installer yet</span>
                  </div>
                </div>
              </div>

              {/* G. Useful Destinations */}
              <div className="about-destinations" aria-label="Useful Deryxen destinations">
                <a
                  href="/docs"
                  className="about-dest-link"
                  onClick={(e) => handleInternal(e, '/docs')}
                >
                  <div>
                    <strong>Documentation Hub</strong>
                    <span>Read setup guides, config v2 reference, and troubleshooting</span>
                  </div>
                  <BookOpen size={16} aria-hidden="true" />
                </a>

                <a
                  href={SITE_URL}
                  className="about-dest-link"
                  onClick={(e) => handleInternal(e, '/')}
                >
                  <div>
                    <strong>Landing Page &amp; Interactive Studio</strong>
                    <span>Test live dock edges, accent tokens, and transform effects</span>
                  </div>
                  <ArrowLeft size={16} aria-hidden="true" />
                </a>

                <a
                  href={DOC_LINKS.repository}
                  className="about-dest-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <strong>GitHub Repository</strong>
                    <span>Inspect Rust crates, source code, and MIT License</span>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <a
                  href={DOC_LINKS.releases}
                  className="about-dest-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  <div>
                    <strong>GitHub Releases</strong>
                    <span>Pre-built Windows 11 release packages (no public release yet)</span>
                  </div>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
