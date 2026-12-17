import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Cpu,
  History,
  Layers,
  Monitor,
  TerminalSquare,
} from 'lucide-react';
import AboutScopeSection from '../components/AboutScopeSection';
import GitHubMark from '../components/GitHubMark';
import { SectionReveal } from '../components/MotionPrimitives';
import { DOC_LINKS } from '../data/deryxen';

const PHILOSOPHY_ITEMS = [
  {
    num: '01',
    title: 'Personal by design',
    body: 'Choose any of the four Windows 11 monitor edges, tune spacing geometry and reflection styling, pick from six icon hover transforms, and customize accent hex tokens directly.',
  },
  {
    num: '02',
    title: 'Useful at a glance',
    body: 'Keep pinned applications, Windows shell folders, open-window badges, local clocks, and CPU, memory, and network readouts inside one consistent workspace strip.',
  },
  {
    num: '03',
    title: 'Zero dormant overhead',
    body: 'Clock and telemetry samplers stay completely dormant unless pinned to your dock—honoring strict lazy activation without hidden background timers.',
  },
  {
    num: '04',
    title: 'Single-source configuration',
    body: 'Every preference change validates in Rust, applies live across the dock chrome, and persists through one versioned local config file with no Apply-button guesswork.',
  },
];

const WORKSPACE_LAYERS = [
  {
    id: 'frontend',
    path: 'app/src',
    role: 'WebView2 Frontend',
    title: 'TypeScript + CSS Presentation',
    icon: Monitor,
    boundary: 'Owns presentation only — no direct OS calls or persistence state',
    summary:
      'Framework-free Vite TypeScript and CSS UI rendered inside Windows Edge WebView2 for crisp typography, translucent dock surfaces, six icon transform effects, and the 9-tab Settings shell.',
    responsibilities: [
      'Renders frameless dock chrome, badges, and reflections',
      'Dispatches typed Tauri commands & subscribes to backend events',
      'Provides Ctrl+K quick filtering across every settings section',
    ],
  },
  {
    id: 'shell',
    path: 'app/src-tauri',
    role: 'Tauri 2 Shell',
    title: 'Window, Tray & IPC Coordinator',
    icon: Layers,
    boundary: 'Bridges app/src ⇄ deryxen-core + deryxen-platform',
    summary:
      'Thin Rust command and event shell managing the transparent, always-on-top skip-taskbar Dock window, Settings window lifecycle, Windows tray menu, and global activation hotkeys.',
    responsibilities: [
      'Manages edge AppBar positioning and window geometry',
      'Emits window-list changes, config reloads, and module ticks',
      'Handles tray icon interactions and global shortcut triggers',
    ],
  },
  {
    id: 'core',
    path: 'crates/deryxen-core',
    role: 'Pure Rust Core',
    title: 'OS-Agnostic State & Logic',
    icon: Cpu,
    boundary: 'Zero OS dependencies — unit tests execute cleanly on any host',
    summary:
      'Holds Config v2 serialization, migration logic, bounds clamping via Config::sanitize(), typed DockItem models (app, folder, URL, separator), and Settings search indexing.',
    responsibilities: [
      'Single source of truth persisted as versioned JSON config',
      'Config round-trip, migration & search index test suites',
      'Feature models cleanly decoupled from Windows FFI details',
    ],
  },
  {
    id: 'platform',
    path: 'crates/deryxen-platform',
    role: 'Windows 11 Layer',
    title: 'Isolated Win32 Integration',
    icon: TerminalSquare,
    boundary: '#[cfg(target_os = "windows")] gated via official windows crate',
    summary:
      'Encapsulates every OS touchpoint behind plain Rust functions: shell process launching, active-window enumeration (list_tasks), shell folder lookups, and lazy system stats sampling.',
    responsibilities: [
      'Safe Win32 bindings without ad-hoc hand-written FFI blobs',
      'Task enumeration & active application pin matching',
      'On-demand CPU, RAM & per-adapter bandwidth sampling',
    ],
  },
];

const STACK_NOTES = [
  ['Why Rust Core', 'Deterministic state validation, zero garbage collection stalls, and portable core unit tests.'],
  ['Why Tauri 2 + WebView2', 'Clean edge transparency, always-on-top control, and full CSS typography without rolling bespoke Win32 widgets.'],
  ['Cross-Architecture Target', 'Structured to compile official Windows 11 builds across both x86-64 and ARM64 targets.'],
];

const IMPLEMENTED_ITEMS = [
  'Cargo workspace v0.1.0 with isolated core, platform, and Tauri 2 crates',
  'Frameless edge dock supporting Bottom, Left, Right, and Top monitor edges',
  'Typed dock entries for applications, Windows shell folders, URLs, and separators',
  'Open-window task matching, running dot indicators, and combine-with-pins grouping',
  'Six CSS transforms (Magnify, Bounce, Squish, Fade, Spin, and Glow)',
  'Lazy Clock (analog/digital, timezone), CPU, RAM, and per-adapter Net inline gauges',
  '9-tab instant-apply Settings window with Ctrl+K filter and Config v2 persistence',
  'Windows system tray menu controls and global activation shortcut',
];

const IN_PROGRESS_AND_PLANNED = [
  'Official pre-built Windows 11 packages for x86-64 & ARM64 — no public release yet',
  'Window Dodge auto-hide when maximized or overlapping windows approach the dock',
  'Edge bump / swipe activation and fullscreen application exclusion detection',
  'Windows DWM live taskbar hover thumbnails and minimize-to-dock animations',
  'Floating dock positioning, Explorer drag-and-drop pinning, and middle-click overrides',
  'Recycler bin widget, POP3/IMAP mail count checker, Weather widget, and external theme packs',
];

const PROFILE_SPECS = [
  ['Target OS', 'Windows 11'],
  ['Architectures', 'x86-64 & ARM64'],
  ['Workspace', 'Cargo v0.1.0 (Source)'],
  ['Distribution', 'No public release yet'],
];

export default function AboutPage({ onNavigate }) {
  const [selectedLayerId, setSelectedLayerId] = useState('core');

  const handleInternal = (e, to) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(to);
  };

  const activeLayer =
    WORKSPACE_LAYERS.find((layer) => layer.id === selectedLayerId) || WORKSPACE_LAYERS[2];
  const ActiveLayerIcon = activeLayer.icon;

  return (
    <div className="ab-page">
      {/* A. Minimal Editorial Hero (Resend precision + Vogelhaus warmth + Interfere clarity) */}
      <section className="ab-hero" aria-labelledby="ab-hero-heading">
        <div className="ab-hero-grid-bg" aria-hidden="true" />
        <div className="container ab-hero-inner">
          <div className="ab-hero-emblem" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path
                d="M7.5 6.5h4.2a5.5 5.5 0 0 1 0 11H7.5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <span className="ab-hero-kicker">About Deryxen</span>

          <h1 id="ab-hero-heading" className="ab-hero-title">
            A focused desktop workspace built cleanly for{' '}
            <span className="ff-nowrap">Windows 11.</span>
          </h1>

          <p className="ab-hero-lead">
            Deryxen is an open-source desktop dock and system utility crafted in Rust and Tauri
            2—bringing application launching, running-window tracking, lazy telemetry meters, and
            live customization into one coherent edge surface.
          </p>
        </div>
      </section>

      {/* B. The Idea Behind Deryxen (AccessGrid split narrative + me.sh grounded storytelling) */}
      <section className="ab-band ab-story-band" aria-labelledby="ab-idea-heading">
        <div className="container">
          <SectionReveal className="ab-story-grid">
            <div className="ab-story-anchor">
              <span className="ab-eyebrow">01 / The Idea Behind Deryxen</span>
              <h2 id="ab-idea-heading" className="ab-story-heading">
                Your desktop shouldn’t compete for attention while you work.
              </h2>
              <blockquote className="ab-tagline-quote">
                “Shape your desktop. Your way.”
              </blockquote>
            </div>

            <div className="ab-story-prose">
              <p>
                Desktop customization tools on Windows have long been split between aging shell
                overlays weighed down by scattered dialogs and lightweight launchers that stop short
                of everyday system awareness. Setting up something personal often meant wiring
                separate utilities just to pin folders, watch bandwidth, and adjust spacing cleanly.
              </p>
              <p>
                Deryxen starts from a more restrained premise: a single frameless edge dock that
                adapts to how you arrange your monitor—combining fast application access, real open
                window matching, and optional inline widgets inside one predictable workspace.
              </p>
              <p>
                Rather than hiding configuration behind nested legacy dialogs or bundling novelty
                clutter, every visual token, hover effect, and attached meter updates immediately and
                stays accountable to a single versioned configuration store in Rust.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* C. Product Philosophy (Interfere hairline grid + numbered clarity) */}
      <section className="ab-band" aria-labelledby="ab-philosophy-heading">
        <div className="container">
          <SectionReveal className="ab-section-head">
            <div className="ab-head-left">
              <span className="ab-eyebrow">02 / Product Philosophy</span>
              <h2 id="ab-philosophy-heading" className="ab-section-title">
                Practical utility and restraint over surface noise.
              </h2>
            </div>
            <p className="ab-section-lead">
              Four engineering decisions visible throughout the Deryxen repository—prioritizing
              predictable behavior, clean resource use, and direct user control.
            </p>
          </SectionReveal>

          <div className="ab-principles-grid">
            {PHILOSOPHY_ITEMS.map((item) => (
              <article key={item.num} className="ab-principle-cell">
                <div className="ab-principle-top">
                  <span className="ab-principle-num">{item.num}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Product Scope (Refactored editorial ledger without repetitive cards) */}
      <AboutScopeSection />

      {/* E. Architecture & Technology (Interactive layer map + Tauri 2 rationale) */}
      <section className="ab-band" aria-labelledby="ab-arch-heading">
        <div className="container">
          <SectionReveal className="ab-section-head">
            <div className="ab-head-left">
              <span className="ab-eyebrow">04 / Architecture &amp; Technology</span>
              <h2 id="ab-arch-heading" className="ab-section-title">
                Pure Rust state core, isolated Win32 layer, and Tauri 2 shell.
              </h2>
            </div>
            <p className="ab-section-lead">
              Deryxen keeps presentation cleanly separated from Windows APIs: the frontend talks only
              through typed Tauri commands, while business logic stays OS-agnostic and testable in
              <code> deryxen-core</code>.
            </p>
          </SectionReveal>

          <div className="ab-arch-workbench">
            {/* Coded interactive architecture stack */}
            <div className="ab-arch-diagram" role="region" aria-label="Workspace layer selector">
              <div className="ab-arch-diagram-head">
                <span className="ab-arch-diagram-label">Interactive Crate Architecture</span>
                <span className="ab-arch-diagram-hint">Select a layer to inspect</span>
              </div>

              <div className="ab-arch-nodes">
                {WORKSPACE_LAYERS.map((layer, idx) => {
                  const Icon = layer.icon;
                  const isActive = layer.id === activeLayer.id;
                  return (
                    <div key={layer.id} className="ab-arch-node-wrap">
                      <button
                        type="button"
                        className={`ab-arch-node${isActive ? ' is-selected' : ''}`}
                        aria-pressed={isActive}
                        onClick={() => setSelectedLayerId(layer.id)}
                      >
                        <span className="ab-arch-node-icon" aria-hidden="true">
                          <Icon size={15} strokeWidth={1.8} />
                        </span>
                        <span className="ab-arch-node-meta">
                          <code>{layer.path}</code>
                          <span>{layer.role}</span>
                        </span>
                      </button>
                      {idx < WORKSPACE_LAYERS.length - 1 && (
                        <div className="ab-arch-connector" aria-hidden="true">
                          <span>{idx === 0 ? 'Typed Tauri IPC' : idx === 1 ? 'Wires crates' : '+'}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active layer inspector panel */}
            <div className="ab-arch-inspector" aria-live="polite">
              <div className="ab-arch-inspector-top">
                <span className="ab-arch-inspector-icon" aria-hidden="true">
                  <ActiveLayerIcon size={17} strokeWidth={1.8} />
                </span>
                <div>
                  <code>{activeLayer.path}</code>
                  <h3>{activeLayer.title}</h3>
                </div>
              </div>

              <p className="ab-arch-boundary">{activeLayer.boundary}</p>
              <p className="ab-arch-summary">{activeLayer.summary}</p>

              <ul className="ab-arch-list">
                {activeLayer.responsibilities.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>

              <dl className="ab-stack-notes">
                {STACK_NOTES.map(([title, note]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* F. Development Approach & Current Status (Honest repository reality) */}
      <section className="ab-band" aria-labelledby="ab-status-heading">
        <div className="container">
          <SectionReveal className="ab-section-head">
            <div className="ab-head-left">
              <span className="ab-eyebrow">05 / Development &amp; Current Status</span>
              <h2 id="ab-status-heading" className="ab-section-title">
                Early development milestone on Cargo v0.1.0.
              </h2>
            </div>
            <p className="ab-section-lead">
              Deryxen compiles from source today while packaged installers and deeper Windows 11
              integrations are still in progress. The split below mirrors{' '}
              <code>docs/parity-matrix.md</code> directly.
            </p>
          </SectionReveal>

          <dl className="ab-profile-strip" aria-label="Target runtime profile">
            {PROFILE_SPECS.map(([label, value]) => (
              <div key={label} className="ab-profile-cell">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="ab-status-columns">
            <div className="ab-status-col">
              <div className="ab-status-col-head">
                <CheckCircle2 size={15} className="is-ready-icon" aria-hidden="true" />
                <h3>Implemented in Source</h3>
                <span className="ff-status-tag is-ready">Working</span>
              </div>
              <ul className="ab-status-list">
                {IMPLEMENTED_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ab-status-col">
              <div className="ab-status-col-head">
                <Clock3 size={15} className="is-partial-icon" aria-hidden="true" />
                <h3>In Progress &amp; Planned</h3>
                <span className="ff-status-tag is-partial">Upcoming</span>
              </div>
              <ul className="ab-status-list">
                {IN_PROGRESS_AND_PLANNED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* G. Minimal Closing Section */}
      <section className="ab-closing" aria-labelledby="ab-closing-heading">
        <div className="container">
          <div className="ab-closing-grid">
            <div className="ab-closing-copy">
              <span className="ab-eyebrow">Where Next</span>
              <h2 id="ab-closing-heading" className="ab-closing-title">
                Inspect the codebase or try the dock model live.
              </h2>
              <p>
                Explore interactive edge placement on the overview page, review configuration docs,
                track upcoming releases in the changelog, or read the Cargo crates directly on
                GitHub.
              </p>
            </div>

            <nav className="ab-closing-nav" aria-label="Deryxen destinations">
              <a href="/" className="ab-closing-link" onClick={(e) => handleInternal(e, '/')}>
                <div>
                  <strong>Product Overview &amp; Dock Studio</strong>
                  <span>Interactive dock preview and capabilities summary</span>
                </div>
                <ArrowLeft size={15} aria-hidden="true" />
              </a>

              <a
                href="/docs"
                className="ab-closing-link"
                onClick={(e) => handleInternal(e, '/docs')}
              >
                <div>
                  <strong>Documentation Hub</strong>
                  <span>Architecture, Config v2 schema, and setup notes</span>
                </div>
                <BookOpen size={15} aria-hidden="true" />
              </a>

              <a
                href="/changelog"
                className="ab-closing-link"
                onClick={(e) => handleInternal(e, '/changelog')}
              >
                <div>
                  <strong>Changelog &amp; Release Baseline</strong>
                  <span>Verified release history as packages become available</span>
                </div>
                <History size={15} aria-hidden="true" />
              </a>

              <a
                href={DOC_LINKS.repository}
                className="ab-closing-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>GitHub Repository</strong>
                  <span>Source crates, parity matrix, and MIT License</span>
                </div>
                <span className="ab-closing-ext">
                  <GitHubMark size={14} />
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
