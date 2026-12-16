import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
} from 'lucide-react';
import AboutArchitectureStage from '../components/AboutArchitectureStage';
import AboutScopeSection from '../components/AboutScopeSection';
import GitHubMark from '../components/GitHubMark';
import { SectionReveal } from '../components/MotionPrimitives';
import { DOC_LINKS } from '../data/deryxen';

const VISION_PRINCIPLES = [
  {
    num: '01',
    title: 'Personal by design',
    body: 'Edge placement across all four monitor sides, spacing geometry, hover transforms, accent hex tokens, and attached dock modules adapt cleanly to your desktop setup.',
  },
  {
    num: '02',
    title: 'Useful at a glance',
    body: 'Pinned launchers, running application matching, local time, and CPU, memory, and network bandwidth readouts coexist inside one frameless desktop strip.',
  },
  {
    num: '03',
    title: 'Lazy resource activation',
    body: 'Inline widgets and system samplers remain completely dormant until attached to your dock—preventing background polling timers when unused.',
  },
  {
    num: '04',
    title: 'Single coherent source',
    body: 'Preferences validate and persist through one versioned local JSON store (%APPDATA%\\Deryxen\\config.json) with live UI updates instead of per-widget configs.',
  },
];

const WORKSPACE_LAYERS = [
  {
    path: 'crates/deryxen-core',
    role: 'Pure Rust Core',
    summary:
      'Zero OS dependencies; owns Config v2 serialization, migration, Config::sanitize() bounds clamping, typed DockItem models, and the Settings search registry. Unit tests run on any host.',
  },
  {
    path: 'crates/deryxen-platform',
    role: 'Windows 11 Layer',
    summary:
      'Isolates #[cfg(target_os = "windows")] Win32 calls via the official windows crate: process launching, open-window enumeration (list_tasks), shell folders, and lazy stats sampling (stats.rs).',
  },
  {
    path: 'app/src-tauri',
    role: 'Tauri 2 Shell',
    summary:
      'Thin command and event wrapper hosting the frameless always-on-top Dock window, the 9-tab Settings window, Windows tray integration, and global activation shortcuts.',
  },
  {
    path: 'app/src',
    role: 'TypeScript + CSS UI',
    summary:
      'Framework-free Vite frontend inside Windows Edge WebView2 rendering six dock transform effects, optional reflections, inline telemetry gauges, and instant-apply preferences.',
  },
];

const IMPLEMENTED_ITEMS = [
  'Cargo workspace v0.1.0 with isolated core, platform, and Tauri 2 shell crates',
  'Frameless edge dock across Bottom, Left, Right, and Top monitor edges',
  'Typed dock entries for applications, shell folders, URLs, and separators',
  'Running-window task matching, dot indicators, and combine-with-pins grouping',
  'Six CSS icon transforms (Magnify, Bounce, Squish, Fade, Spin, and Glow)',
  'Lazy Clock (analog/digital), CPU, RAM, and per-adapter Net inline gauges',
  '9-tab instant-apply Settings shell with Ctrl+K filter and Config v2 persistence',
  'Windows system tray menu and global activation hotkey',
];

const UPCOMING_ITEMS = [
  'Official pre-built Windows 11 installer packages (x86-64 and ARM64) — not yet published',
  'Window Dodge auto-hide, fullscreen app detection, and edge bump/swipe activation',
  'Native Windows DWM live task thumbnails and minimize-to-dock animations',
  'Floating dock mode, Explorer drag-and-drop pinning, and middle-click slot overrides',
  'Recycler status, POP3/IMAP Email checker, Weather modules, and external theme packs',
];

const PROFILE_SPECS = [
  ['Target OS', 'Windows 11'],
  ['Architectures', 'x86-64 & ARM64'],
  ['Release State', 'Early Dev · No public installer'],
  ['License', 'MIT Open Source'],
];

export default function AboutPage({ onNavigate }) {
  const handleInternal = (e, to) => {
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="subpage-stack">
      {/* A. Introduction & Runtime Topology */}
      <section className="ff-hero-section sub-hero-section" aria-labelledby="about-heading">
        <div className="container">
          <div className="ff-hero-frame sub-hero-frame">
            <div className="ff-sky-backdrop" aria-hidden="true" />
            <div className="ff-sky-grid" aria-hidden="true" />

            <div className="sub-hero-inner">
              <div className="sub-hero-copy">
                <span className="ff-eyebrow sub-eyebrow">About Deryxen</span>
                <h1 id="about-heading" className="sub-hero-title">
                  Shape your desktop. <span className="ff-title-accent">Your way.</span>
                </h1>
                <p className="sub-hero-lead">
                  Deryxen is an open-source Windows 11 desktop customization workspace built in Rust
                  and Tauri 2. Instead of assembling disconnected launchers, system monitors, and
                  taskbar tweaks, it brings them into one local-first workspace.
                </p>

                <dl className="sub-hero-meta" aria-label="Project summary">
                  <div>
                    <dt>Workspace</dt>
                    <dd>Cargo v0.1.0</dd>
                  </div>
                  <div>
                    <dt>Platform</dt>
                    <dd>Windows 11 · x86-64 &amp; ARM64</dd>
                  </div>
                  <div>
                    <dt>License</dt>
                    <dd>MIT</dd>
                  </div>
                </dl>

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

              <div className="about-hero-stage">
                <AboutArchitectureStage />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Product Vision & Principles (Open Editorial Band) */}
      <section className="about-open-band" aria-labelledby="about-vision-heading">
        <div className="container">
          <div className="about-vision-grid">
            <SectionReveal className="about-vision-lead">
              <span className="ff-eyebrow">Product Vision</span>
              <h2 id="about-vision-heading" className="ff-section-title">
                Built to adapt around daily work—without competing for attention.
              </h2>
              <p className="about-vision-summary">
                A desktop should feel deliberate rather than crowded. Deryxen aims to replace
                scattered desktop utilities with one quiet edge dock whose appearance, geometry,
                and system gauges respond live through Edge WebView2 while keeping heavy Windows
                integration cleanly isolated in Rust.
              </p>
            </SectionReveal>

            <div className="about-vision-ledger" aria-label="Design principles">
              {VISION_PRINCIPLES.map((item) => (
                <article key={item.num} className="about-vision-row">
                  <span className="about-vision-num">{item.num}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Product Scope (Core Surfaces vs Supporting Controls) */}
      <AboutScopeSection />

      {/* D. Architecture & Technology (Open Structured Band) */}
      <section className="about-open-band" aria-labelledby="about-arch-heading">
        <div className="container">
          <SectionReveal className="ff-split-header">
            <div>
              <span className="ff-eyebrow">Architecture &amp; Technology</span>
              <h2 id="about-arch-heading" className="ff-section-title">
                Pure Rust core, isolated Win32 layer, and Tauri 2 shell.
              </h2>
            </div>
            <p className="ff-section-lead">
              Deryxen separates platform-agnostic configuration logic from Windows 11 APIs so the
              frontend stays purely presentational and core state validates cleanly across every
              edit.
            </p>
          </SectionReveal>

          <div className="about-dep-strip" aria-label="Cargo workspace dependency rule">
            <span className="about-dep-badge">Dependency Flow</span>
            <div className="about-dep-chain">
              <code>app/src (WebView2 UI)</code>
              <span className="about-dep-arrow" aria-hidden="true">⇄ IPC</span>
              <code>app/src-tauri (Shell)</code>
              <span className="about-dep-arrow" aria-hidden="true">→</span>
              <code>deryxen-core</code>
              <span className="about-dep-arrow" aria-hidden="true">+</span>
              <code>deryxen-platform (Win32)</code>
            </div>
          </div>

          <div className="about-layer-table" role="region" aria-label="Workspace crate breakdown">
            {WORKSPACE_LAYERS.map((entry) => (
              <div key={entry.path} className="about-layer-row">
                <div className="about-layer-id">
                  <code>{entry.path}</code>
                </div>
                <div className="about-layer-role">{entry.role}</div>
                <p className="about-layer-summary">{entry.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Development Status (Framed Honest Milestone Band) */}
      <section className="ff-framed-band" aria-labelledby="about-status-heading">
        <div className="container">
          <div className="ff-frame-shell ff-status-shell">
            <span className="ff-corner-tick is-tl" aria-hidden="true" />
            <span className="ff-corner-tick is-tr" aria-hidden="true" />

            <div className="ff-section-pad">
              <SectionReveal className="ff-split-header">
                <div>
                  <span className="ff-eyebrow">Development Status</span>
                  <h2 id="about-status-heading" className="ff-section-title">
                    Early development milestone (Cargo v0.1.0).
                  </h2>
                </div>
                <p className="ff-section-lead">
                  Deryxen is in active early development without a public installer yet. Dock core
                  behavior, transform effects, lazy gauges, and Settings persistence are working in
                  the repository while packaged releases and advanced OS integrations remain underway.
                </p>
              </SectionReveal>

              <div className="about-stage-split">
                <div className="about-stage-col">
                  <div className="about-stage-col-head">
                    <CheckCircle2 size={15} className="is-ready-icon" aria-hidden="true" />
                    <h3>Implemented in Repository</h3>
                    <span className="ff-status-tag is-ready">Working</span>
                  </div>
                  <ul className="about-stage-list">
                    {IMPLEMENTED_ITEMS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="about-stage-col">
                  <div className="about-stage-col-head">
                    <Clock3 size={15} className="is-partial-icon" aria-hidden="true" />
                    <h3>In Progress &amp; Planned</h3>
                    <span className="ff-status-tag is-partial">Upcoming</span>
                  </div>
                  <ul className="about-stage-list">
                    {UPCOMING_ITEMS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <dl className="about-profile-bar" aria-label="Target runtime profile">
                {PROFILE_SPECS.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* F. Closing Section */}
      <section className="about-closing-band" aria-labelledby="about-closing-heading">
        <div className="container">
          <div className="about-closing-grid">
            <div className="about-closing-copy">
              <span className="ff-eyebrow">Where Next</span>
              <h2 id="about-closing-heading" className="about-closing-title">
                Transparent foundations before packaged releases ship.
              </h2>
              <p>
                Explore the interactive dock preview on the main landing page, browse schema and
                usage guides in Documentation, or inspect the Cargo workspace directly on GitHub.
              </p>
            </div>

            <nav className="about-closing-links" aria-label="Related Deryxen destinations">
              <a
                href="/"
                className="about-closing-link"
                onClick={(e) => handleInternal(e, '/')}
              >
                <div>
                  <strong>Interactive Overview &amp; Studio</strong>
                  <span>Try edge placement, effects, and live tokens</span>
                </div>
                <ArrowLeft size={16} aria-hidden="true" />
              </a>

              <a
                href="/docs"
                className="about-closing-link"
                onClick={(e) => handleInternal(e, '/docs')}
              >
                <div>
                  <strong>Documentation Hub</strong>
                  <span>Setup notes, Config v2 schema, and troubleshooting</span>
                </div>
                <BookOpen size={16} aria-hidden="true" />
              </a>

              <a
                href={DOC_LINKS.repository}
                className="about-closing-link"
                target="_blank"
                rel="noreferrer"
              >
                <div>
                  <strong>GitHub Repository &amp; Releases</strong>
                  <span>Source crates, CHANGELOG context, and MIT License</span>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
