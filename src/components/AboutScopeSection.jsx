import {
  Activity,
  Dock,
  Keyboard,
  Palette,
  PanelsTopLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { SectionReveal } from './MotionPrimitives';

const CORE_ANCHOR = {
  index: '01',
  title: 'Application Dock',
  role: 'Primary Surface',
  status: 'Available',
  icon: Dock,
  summary:
    'Frameless always-on-top Windows 11 launcher strip anchored cleanly to any monitor edge—uniting pinned apps, shell folders, active task matching, and hover transforms.',
  specs: ['4 Monitor Edges', 'Typed DockItems', '6 CSS Transforms'],
  items: [
    { label: 'Pinned apps, folders, URLs & separators', state: 'Available' },
    { label: '6 transform effects (Magnify, Bounce, Squish, Glow, Spin, Fade)', state: 'Available' },
    { label: 'Task matching, AppBar reserve, timed hide & DPI scaling', state: 'In Development' },
    { label: 'Window Dodge auto-hide, floating mode & DWM thumbnails', state: 'Planned' },
  ],
};

const CORE_SECONDARY = [
  {
    index: '02',
    title: 'Desktop Widgets',
    role: 'Lazy Modules',
    status: 'In Development',
    icon: PanelsTopLeft,
    summary:
      'Modular dock-resident widgets engineered around lazy activation so unpinned items consume zero background polling cycles.',
    items: [
      { label: 'Analog & digital Clock (24-h & per-item timezone)', state: 'Available' },
      { label: 'Lazy activation (dormant unless pinned)', state: 'Available' },
      { label: 'Recycler state, POP3/IMAP Email & Weather widgets', state: 'Planned' },
    ],
  },
  {
    index: '03',
    title: 'System Insights',
    role: 'Telemetry Gauges',
    status: 'In Development',
    icon: Activity,
    summary:
      'Glanceable CPU, memory, and per-adapter network gauges rendered inside the dock bar via native Windows sampling.',
    items: [
      { label: 'Live CPU & RAM meters (gauge or histogram)', state: 'Available' },
      { label: 'Per-adapter Network bandwidth up/down rates', state: 'Available' },
      { label: 'Rich hover breakdowns & power cadence throttles', state: 'Planned' },
    ],
  },
];

const SUPPORTING_AREAS = [
  {
    index: '04',
    title: 'Personalization & Settings',
    role: 'Live Configuration',
    status: 'Available',
    icon: Palette,
    summary:
      'Nine-tab Settings shell applying --accent hex tokens, surface transparency, blur, and reflections directly into Config v2.',
    items: [
      { label: '9-tab Settings workspace & Ctrl+K search palette', state: 'Available' },
      { label: 'Live --accent, opacity & backdrop blur tokens', state: 'Available' },
      { label: 'External theme packs, Sounds & Advanced tabs', state: 'Planned' },
    ],
  },
  {
    index: '05',
    title: 'Shortcuts, Tray & Controls',
    role: 'Input & Shell Triggers',
    status: 'In Development',
    icon: Keyboard,
    summary:
      'Keyboard shortcuts, Windows tray controls, and slot click bindings that integrate dock visibility cleanly into daily workflows.',
    items: [
      { label: 'Global activation hotkey & Windows tray menu', state: 'Available' },
      { label: 'Left / right pointer actions per dock slot', state: 'Available' },
      { label: 'Edge bump/swipe triggers, fullscreen & middle-click map', state: 'Planned' },
    ],
  },
];

function statusClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development' || state === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

export default function AboutScopeSection() {
  const AnchorIcon = CORE_ANCHOR.icon;

  return (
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
                  Core surfaces &amp; supporting controls
                </h2>
              </div>
              <div className="about-scope-intro">
                <p className="ff-section-lead">
                  Deryxen pairs three core desktop surfaces with two supporting control layers,
                  reflecting verified capability progress in the project repository.
                </p>
                <div className="about-scope-legend" aria-label="Capability status legend">
                  <span className="ff-status-tag is-ready">Available</span>
                  <span className="ff-status-tag is-partial">In Development</span>
                  <span className="ff-status-tag is-planned-pill">Planned</span>
                </div>
              </div>
            </SectionReveal>

            {/* Group 01: Core Desktop Experience */}
            <div className="about-scope-group">
              <div className="about-scope-group-head">
                <span className="about-scope-group-num">01 · Core Desktop Experience</span>
                <span className="about-scope-group-note">
                  Primary surfaces rendered directly on the Windows 11 desktop
                </span>
              </div>

              <article className="about-scope-anchor">
                <div className="about-scope-anchor-lead">
                  <div className="about-scope-title-row">
                    <span className="ff-cap-icon" aria-hidden="true">
                      <AnchorIcon size={16} strokeWidth={1.75} />
                    </span>
                    <div>
                      <div className="about-scope-kicker-row">
                        <span className="about-scope-index">{CORE_ANCHOR.index}</span>
                        <span className="about-scope-role">{CORE_ANCHOR.role}</span>
                      </div>
                      <h3>{CORE_ANCHOR.title}</h3>
                    </div>
                    <span className={`ff-status-tag ${statusClass(CORE_ANCHOR.status)}`}>
                      {CORE_ANCHOR.status}
                    </span>
                  </div>

                  <p className="about-scope-desc">{CORE_ANCHOR.summary}</p>

                  <div className="about-scope-tags" aria-label="Dock fundamentals">
                    {CORE_ANCHOR.specs.map((spec) => (
                      <span key={spec}>{spec}</span>
                    ))}
                  </div>
                </div>

                <ul className="about-scope-list">
                  {CORE_ANCHOR.items.map((item) => (
                    <li key={item.label}>
                      <span>{item.label}</span>
                      <span className={`ff-status-tag ${statusClass(item.state)}`}>
                        {item.state}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>

              <div className="about-scope-pair">
                {CORE_SECONDARY.map((domain) => {
                  const Icon = domain.icon;
                  return (
                    <article key={domain.index} className="about-scope-cell">
                      <div className="about-scope-title-row">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <div>
                          <div className="about-scope-kicker-row">
                            <span className="about-scope-index">{domain.index}</span>
                            <span className="about-scope-role">{domain.role}</span>
                          </div>
                          <h3>{domain.title}</h3>
                        </div>
                        <span className={`ff-status-tag ${statusClass(domain.status)}`}>
                          {domain.status}
                        </span>
                      </div>

                      <p className="about-scope-desc">{domain.summary}</p>

                      <ul className="about-scope-list">
                        {domain.items.map((item) => (
                          <li key={item.label}>
                            <span>{item.label}</span>
                            <span className={`ff-status-tag ${statusClass(item.state)}`}>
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

            {/* Group 02: Supporting Capabilities */}
            <div className="about-scope-group">
              <div className="about-scope-group-head">
                <span className="about-scope-group-num">02 · Supporting Capabilities</span>
                <span className="about-scope-group-note">
                  Configuration tooling &amp; system workflow triggers
                </span>
              </div>

              <div className="about-scope-pair is-supporting">
                {SUPPORTING_AREAS.map((domain) => {
                  const Icon = domain.icon;
                  return (
                    <article key={domain.index} className="about-scope-cell">
                      <div className="about-scope-title-row">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <div>
                          <div className="about-scope-kicker-row">
                            <span className="about-scope-index">{domain.index}</span>
                            <span className="about-scope-role">{domain.role}</span>
                          </div>
                          <h3>{domain.title}</h3>
                        </div>
                        <span className={`ff-status-tag ${statusClass(domain.status)}`}>
                          {domain.status}
                        </span>
                      </div>

                      <p className="about-scope-desc">{domain.summary}</p>

                      <ul className="about-scope-list">
                        {domain.items.map((item) => (
                          <li key={item.label}>
                            <span>{item.label}</span>
                            <span className={`ff-status-tag ${statusClass(item.state)}`}>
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

            {/* Compact Scope Boundaries */}
            <div className="about-scope-boundary">
              <span className="about-scope-boundary-badge">
                <SlidersHorizontal size={13} aria-hidden="true" />
                <span>Scope Boundaries</span>
              </span>
              <p>
                Intentionally out of scope for v1 to keep Windows 11 reliability high: hosting
                native system tray notification icons inside the dock, modal OK/Cancel/Apply
                buttons (replaced by instant live apply), and novelty widgets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
