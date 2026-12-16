import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  Clock,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { CRATES, DOCK_APPS, SETTINGS_TABS } from '../content';

const APP_DETAILS = {
  files: {
    area: 'deryxen-platform · shell folders',
    summary: 'Open pinned directories and Windows shell paths directly from the dock.',
    shortcut: 'Win + E',
    tasks: '2 windows',
  },
  browser: {
    area: 'Launcher & task grouping',
    summary: 'Switch between active browser sessions with grouped task badges.',
    shortcut: 'Win + B',
    tasks: '3 windows',
  },
  code: {
    area: 'Daily development',
    summary: 'Always-on-top dock with reserved Windows appbar space so maximized windows stay clear.',
    shortcut: 'Win + C',
    tasks: '1 window',
  },
  terminal: {
    area: 'Cargo & shell workflows',
    summary: 'One-click terminal access paired with lazy CPU, RAM, and Net bandwidth modules.',
    shortcut: 'Win + T',
    tasks: '1 window',
  },
  music: {
    area: 'Background audio',
    summary: 'Keep everyday playback controls close without crowding the taskbar.',
    shortcut: 'Win + M',
    tasks: 'Idle',
  },
  settings: {
    area: '9-tab live workspace',
    summary: 'Immediate JSON-persisted settings with an integrated search palette and hash routing.',
    shortcut: 'Ctrl + K',
    tasks: 'Live apply',
  },
};

const TAB_DESCRIPTIONS = {
  Content: {
    heading: 'Dock items & launchers',
    body: 'Reorder pinned programs, shell folders, and separators stored in versioned config.',
    rows: [
      ['Pinned launchers', '6 applications'],
      ['Separators', 'Grouped by context'],
      ['Config format', 'Versioned JSON (v1+)'],
    ],
  },
  Modules: {
    heading: 'Lazy dock-resident modules',
    body: 'Modules spawn polling only when present on the dock — zero idle overhead when absent.',
    rows: [
      ['Clock', 'Analog & digital · timezone'],
      ['CPU & RAM', 'Gauge or histogram'],
      ['Net meter', 'Per-adapter up / down'],
    ],
  },
  Position: {
    heading: 'Screen placement & DPI',
    body: 'Anchor to monitor edges with per-monitor DPI scaling and Windows appbar reserved space.',
    rows: [
      ['Reserved space', 'Signed pixel gap'],
      ['DPI handling', 'Per-monitor aware'],
      ['Activation', 'Global hotkey'],
    ],
  },
  Behavior: {
    heading: 'Task tracking & clicks',
    body: 'Track running Windows applications with grouping counters and left/right click actions.',
    rows: [
      ['Task grouping', 'Badge counter active'],
      ['Click actions', 'Left / right mapped'],
      ['Auto-hide', 'Hotkey toggle'],
    ],
  },
  Appearance: {
    heading: 'Surface & accent tokens',
    body: 'Tune accent color, surface transparency, and backdrop blur with instant visual preview.',
    rows: [
      ['Transparency', 'Per-pixel layered'],
      ['Accent color', 'Live CSS token update'],
      ['Apply mode', 'Immediate (no OK dialog)'],
    ],
  },
  Effects: {
    heading: 'Transform icon effects',
    body: 'Pair hover and launch interactions with GPU-smooth Magnify, Bounce, Squish, Fade, Spin, or Glow.',
    rows: [
      ['Hover effect', 'Magnify · Glow · Spin'],
      ['Launch effect', 'Bounce · Squish · Fade'],
      ['Motion safety', 'Reduced-motion aware'],
    ],
  },
  Tasks: {
    heading: 'Running application list',
    body: 'Enumerate open Windows processes cleanly via deryxen-platform without shell hooks.',
    rows: [
      ['Window tracking', 'deryxen-platform'],
      ['Indicators', 'Active dot + badge'],
      ['Exclusions', 'Configurable filter'],
    ],
  },
  General: {
    heading: 'System tray & startup',
    body: 'Control Windows tray visibility, toggle dock or settings, and manage persistent config.',
    rows: [
      ['Tray icon', 'Tauri Windows tray'],
      ['Persistence', 'Auto-saved on change'],
      ['Diagnostics', 'Unit-tested core'],
    ],
  },
  About: {
    heading: 'Deryxen v0.1.0',
    body: 'MIT-licensed Rust + Tauri 2 Windows dock project built in the open.',
    rows: [
      ['Target OS', 'Windows 10/11 (x64)'],
      ['Stack', 'Rust + Tauri 2 + TS'],
      ['License', 'MIT'],
    ],
  },
};

const MODES = [
  { id: 'desktop', label: 'Dock & Settings' },
  { id: 'crates', label: 'Crate Layout' },
];

export default function WorkspaceStudy() {
  const [mode, setMode] = useState('desktop');
  const [activeApp, setActiveApp] = useState('code');
  const [activeTab, setActiveTab] = useState('Modules');
  const [searchQuery, setSearchQuery] = useState('');
  const reduceMotion = useReducedMotion();

  const currentApp = DOCK_APPS.find((app) => app.id === activeApp) ?? DOCK_APPS[2];
  const appDetail = APP_DETAILS[currentApp.id];
  const tabDetail = TAB_DESCRIPTIONS[activeTab];
  const ActiveIcon = currentApp.icon;

  const filteredTabs = searchQuery.trim()
    ? SETTINGS_TABS.filter((tab) =>
        tab.toLowerCase().includes(searchQuery.trim().toLowerCase()),
      )
    : SETTINGS_TABS;

  return (
    <div className="showcase" role="region" aria-label="Interactive Deryxen Windows dock and settings showcase">
      <div className="showcase-bar">
        <div className="showcase-bar-left">
          <span className="showcase-window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="showcase-title">Deryxen · Windows 10/11 Workspace</span>
        </div>

        <div className="showcase-mode-switch" role="tablist" aria-label="Showcase mode">
          {MODES.map(({ id, label }) => {
            const selected = mode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={selected ? 'is-active' : ''}
                onClick={() => setMode(id)}
              >
                {selected && (
                  <motion.span
                    className="showcase-mode-pill"
                    layoutId={reduceMotion ? undefined : 'showcase-mode-pill'}
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === 'desktop' ? (
          <motion.div
            key="desktop"
            className="showcase-desktop"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="showcase-windows">
              <div className="showcase-pane showcase-settings">
                <div className="pane-sidebar">
                  <div className="pane-search">
                    <Search size={12} aria-hidden="true" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSearchQuery(val);
                        const match = SETTINGS_TABS.find((t) =>
                          t.toLowerCase().includes(val.trim().toLowerCase()),
                        );
                        if (match) setActiveTab(match);
                      }}
                      placeholder="Filter 9 tabs…"
                      aria-label="Filter settings tabs"
                    />
                  </div>
                  <div className="pane-tab-list" role="group" aria-label="Deryxen settings tabs">
                    {filteredTabs.map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        className={`pane-tab${activeTab === tab ? ' is-active' : ''}`}
                        aria-pressed={activeTab === tab}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                    {filteredTabs.length === 0 && (
                      <span className="pane-empty">No matching tab</span>
                    )}
                  </div>
                </div>

                <div className="pane-content">
                  <div className="pane-content-head">
                    <span className="pane-kicker">Settings / {activeTab}</span>
                    <span className="pane-badge">Live apply</span>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeTab}
                      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                    >
                      <h3 className="pane-heading">{tabDetail.heading}</h3>
                      <p className="pane-body">{tabDetail.body}</p>
                      <dl className="pane-rows">
                        {tabDetail.rows.map(([k, v]) => (
                          <div key={k}>
                            <dt>{k}</dt>
                            <dd>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="showcase-pane showcase-inspector">
                <div className="pane-content-head">
                  <span className="pane-kicker">Focused dock item</span>
                  <kbd className="pane-kbd">{appDetail.shortcut}</kbd>
                </div>

                <div className="inspector-app">
                  <span className="inspector-icon" aria-hidden="true">
                    <ActiveIcon size={18} strokeWidth={1.75} />
                  </span>
                  <div>
                    <strong>{currentApp.name}</strong>
                    <span>{appDetail.tasks}</span>
                  </div>
                </div>

                <p className="inspector-area">{appDetail.area}</p>
                <p className="inspector-summary">{appDetail.summary}</p>

                <div className="inspector-modules">
                  <div className="inspector-mod-head">
                    <Activity size={12} aria-hidden="true" />
                    <span>Dock-resident modules</span>
                  </div>
                  <div className="inspector-mod-grid">
                    <div>
                      <span>Clock</span>
                      <strong><Clock size={11} aria-hidden="true" /> 16:07</strong>
                    </div>
                    <div>
                      <span>CPU</span>
                      <strong>18%</strong>
                    </div>
                    <div>
                      <span>RAM</span>
                      <strong>42%</strong>
                    </div>
                    <div>
                      <span>Net</span>
                      <strong>1.4 MB/s</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="showcase-dock-area">
              <div className="showcase-dock" role="group" aria-label="Interactive Deryxen dock">
                {DOCK_APPS.map(({ id, name, icon: Icon }) => {
                  const isSelected = activeApp === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      className={`showcase-dock-item${isSelected ? ' is-active' : ''}`}
                      aria-label={`Select ${name}`}
                      aria-pressed={isSelected}
                      onClick={() => setActiveApp(id)}
                    >
                      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                      {isSelected && (
                        <motion.span
                          className="showcase-dock-dot"
                          layoutId={reduceMotion ? undefined : 'showcase-dock-dot'}
                          transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
                <span className="showcase-dock-sep" aria-hidden="true" />
                <div className="showcase-dock-module" aria-hidden="true">
                  <Sparkles size={13} />
                  <span>16:07</span>
                </div>
              </div>
              <p className="showcase-caption">
                Interactive product preview · reflects documented dock, 9-tab settings, and lazy modules
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="crates"
            className="showcase-crates"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {CRATES.map((crate) => (
              <div className="crate-card" key={crate.name}>
                <div className="crate-head">
                  <span className="crate-layer">Layer {crate.layer}</span>
                  <Layers size={14} aria-hidden="true" />
                </div>
                <h3 className="crate-name">{crate.name}</h3>
                <p className="crate-role">{crate.role}</p>
                <p className="crate-summary">{crate.summary}</p>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
