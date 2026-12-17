import {
  Activity,
  Dock,
  Keyboard,
  Palette,
  PanelsTopLeft,
  SlidersHorizontal,
} from 'lucide-react';
import { SectionReveal } from './MotionPrimitives';

const CORE_SURFACES = [
  {
    index: '01',
    title: 'Application Dock',
    role: 'Primary Surface',
    status: 'Available',
    icon: Dock,
    summary:
      'Frameless always-on-top Windows 11 launcher anchored to Bottom, Left, Right, or Top screen edges—uniting pinned apps, folders, URLs, open-window indicators, and six CSS icon transforms.',
    highlights: [
      'Typed DockItem launchers & separators',
      'Running-window task matching & grouping',
      'Window Dodge auto-hide & DWM thumbnails planned',
    ],
  },
  {
    index: '02',
    title: 'Desktop Widgets',
    role: 'Lazy Modules',
    status: 'In Development',
    icon: PanelsTopLeft,
    summary:
      'Inline dock-resident widgets engineered around strict lazy activation so unpinned modules consume zero background polling cycles.',
    highlights: [
      'Analog & digital Clock with 24-h & per-item timezone',
      'Zero polling cost while detached from the dock',
      'Recycler, POP3/IMAP Email & Weather planned',
    ],
  },
  {
    index: '03',
    title: 'System Insights',
    role: 'Telemetry Gauges',
    status: 'In Development',
    icon: Activity,
    summary:
      'Glanceable CPU, memory, and per-adapter network gauges rendered inline inside the dock bar via native Windows sampling.',
    highlights: [
      'Live CPU & RAM meters (gauge or histogram)',
      'Per-adapter Network bandwidth up/down rates',
      'Hover detail breakdowns & power cadence planned',
    ],
  },
];

const SUPPORTING_LAYERS = [
  {
    index: '04',
    title: 'Personalization & Settings',
    role: 'Configuration Layer',
    status: 'Available',
    icon: Palette,
    summary:
      'Dedicated 9-tab Settings window with Content-first navigation and Ctrl+K search—applying accent hex tokens, surface opacity, blur, and reflections live into Config v2.',
    highlights: [
      'Instant-apply settings persisted cleanly to JSON',
      'Built-in search across tabs, sections & controls',
      'External theme packs, Sounds & Advanced tabs planned',
    ],
  },
  {
    index: '05',
    title: 'Shortcuts, Tray & Triggers',
    role: 'Input & Shell Wiring',
    status: 'In Development',
    icon: Keyboard,
    summary:
      'Global activation hotkeys, Windows system tray integration, and pointer slot bindings that keep dock access fast without obstructing full-screen work.',
    highlights: [
      'Global toggle hotkey & Windows tray menu',
      'Left & right pointer actions per dock slot',
      'Edge bump/swipe & middle-click overrides planned',
    ],
  },
];

function statusClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development' || state === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

function ScopeLedgerGroup({ kicker, note, items }) {
  return (
    <div className="ab-scope-group">
      <div className="ab-scope-group-head">
        <span className="ab-scope-group-kicker">{kicker}</span>
        <span className="ab-scope-group-note">{note}</span>
      </div>

      <div className="ab-scope-ledger">
        {items.map((domain) => {
          const Icon = domain.icon;
          return (
            <article key={domain.index} className="ab-scope-row">
              <div className="ab-scope-col-id">
                <span className="ab-scope-num">{domain.index}</span>
                <span className="ab-scope-icon" aria-hidden="true">
                  <Icon size={15} strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="ab-scope-title">{domain.title}</h3>
                  <span className="ab-scope-role">{domain.role}</span>
                </div>
              </div>

              <div className="ab-scope-col-body">
                <p className="ab-scope-summary">{domain.summary}</p>
                <ul className="ab-scope-points">
                  {domain.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="ab-scope-col-status">
                <span className={`ff-status-tag ${statusClass(domain.status)}`}>
                  {domain.status}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default function AboutScopeSection() {
  return (
    <section className="ab-band" aria-labelledby="ab-scope-heading">
      <div className="container">
        <SectionReveal className="ab-section-head">
          <div className="ab-head-left">
            <span className="ab-eyebrow">03 / Product Scope</span>
            <h2 id="ab-scope-heading" className="ab-section-title">
              Core desktop surfaces, paired with focused controls.
            </h2>
          </div>
          <div className="ab-head-right">
            <p className="ab-section-lead">
              Deryxen separates the visible dock and its inline modules from supporting
              configuration and shell wiring—tracking progress directly against the repository parity
              matrix.
            </p>
            <div className="ab-legend" aria-label="Capability status legend">
              <span className="ff-status-tag is-ready">Available</span>
              <span className="ff-status-tag is-partial">In Development</span>
              <span className="ff-status-tag is-planned-pill">Planned</span>
            </div>
          </div>
        </SectionReveal>

        <ScopeLedgerGroup
          kicker="Group A · Core Desktop Surfaces"
          note="Rendered directly on any monitor edge"
          items={CORE_SURFACES}
        />

        <ScopeLedgerGroup
          kicker="Group B · Supporting Capabilities"
          note="Configuration tooling & input orchestration"
          items={SUPPORTING_LAYERS}
        />

        <div className="ab-scope-footnote">
          <span className="ab-scope-footnote-label">
            <SlidersHorizontal size={13} aria-hidden="true" />
            <span>Deliberate v1 boundaries</span>
          </span>
          <p>
            Hosting native Windows 11 notification area icons inside the dock, novelty fish widgets,
            and modal <code>OK / Cancel / Apply</code> preference dialogs are intentionally omitted
            in favor of stability and instant live-apply behavior.
          </p>
        </div>
      </div>
    </section>
  );
}
