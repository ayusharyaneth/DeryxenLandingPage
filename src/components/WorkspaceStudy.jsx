import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  Keyboard,
  Layers,
  Palette,
  PanelsTopLeft,
  Search,
} from 'lucide-react';
import { DOCK_APPS, SETTINGS_TABS } from '../content';

const APP_DETAILS = {
  files: {
    area: 'deryxen-platform · shell folders',
    summary: 'Pinned directories and Windows shell paths launched directly from the dock.',
    shortcut: 'Win + E',
  },
  browser: {
    area: 'Launcher & task grouping',
    summary: 'Quick-launch pinned apps with running task indicators and grouping counters.',
    shortcut: 'Win + B',
  },
  code: {
    area: 'Daily development',
    summary: 'Always-on-top dock with reserved Windows appbar space so maximized windows never overlap.',
    shortcut: 'Win + C',
  },
  terminal: {
    area: 'Command workflows',
    summary: 'Instant access to shell sessions alongside lazy CPU, RAM, and Net bandwidth modules.',
    shortcut: 'Win + T',
  },
  music: {
    area: 'Ambient audio',
    summary: 'Compact desktop controls styled to stay calm and out of the way during work.',
    shortcut: 'Win + M',
  },
  settings: {
    area: '9-tab live workspace',
    summary: 'Immediate JSON-persisted settings with an integrated search palette and hash routing.',
    shortcut: 'Win + ,',
  },
};

const TAB_NOTES = {
  Content: 'Manage pinned launchers, folders, and separators stored in versioned config.',
  Modules: 'Toggle lazy dock-resident modules: Clock, CPU, RAM, and Net bandwidth.',
  Position: 'Choose monitor edge, per-monitor DPI sizing, and reserved screen space.',
  Behavior: 'Configure activation hotkey, auto-hide rules, and task grouping.',
  Appearance: 'Adjust accent color, surface transparency, and backdrop blur.',
  Effects: 'Select transform icon effects: Magnify, Bounce, Squish, Fade, Spin, or Glow.',
  Tasks: 'Control running window badges, grouping counters, and click actions.',
  General: 'Startup integration, Windows tray icon behavior, and config management.',
  About: 'Versioned schema details, MIT license, and documentation links.',
};

const CRATES = [
  {
    name: 'deryxen-core',
    role: 'Pure Rust · OS-independent',
    desc: 'Versioned config model, JSON persistence, search index, and feature logic.',
  },
  {
    name: 'deryxen-platform',
    role: 'Windows OS integration',
    desc: 'Process launching, window enumeration, shell folders, appbar space, and tray.',
  },
  {
    name: 'app/src-tauri',
    role: 'Tauri 2 + TypeScript / CSS',
    desc: 'Frameless transparent dock window, 9-tab settings pane, and typed IPC.',
  },
];

const STUDY_VIEWS = [
  { id: 'workspace', label: 'Workspace' },
  { id: 'settings', label: 'Settings (9 tabs)' },
  { id: 'architecture', label: 'Crate layout' },
];

export default function WorkspaceStudy() {
  const [view, setView] = useState('workspace');
  const [activeApp, setActiveApp] = useState('code');
  const [activeTab, setActiveTab] = useState('Appearance');
  const [focusMode, setFocusMode] = useState(true);
  const reduceMotion = useReducedMotion();

  const currentApp = DOCK_APPS.find((app) => app.id === activeApp) ?? DOCK_APPS[2];
  const detail = APP_DETAILS[currentApp.id];
  const ActiveIcon = currentApp.icon;

  return (
    <div className="study">
      <div
        className="study-frame"
        role="region"
        aria-label="Interactive product preview of Deryxen workspace, 9-tab settings, and Rust crate layout"
      >
        <div className="study-head">
          <span className="study-brand">
            <span className="study-mark" aria-hidden="true">D</span>
            <span>Deryxen</span>
            <span className="study-head-sep" aria-hidden="true">/</span>
            <span className="study-head-sub">Windows 10/11</span>
          </span>

          <div className="study-view-tabs" role="tablist" aria-label="Preview mode">
            {STUDY_VIEWS.map(({ id, label }) => {
              const isSelected = view === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`study-view-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => setView(id)}
                >
                  {isSelected && (
                    <motion.span
                      className="study-view-pill"
                      layoutId={reduceMotion ? undefined : 'hero-study-tab'}
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="study-view-label">{label}</span>
                </button>
              );
            })}
          </div>

          <div className="study-head-right">
            <button
              type="button"
              className={`study-focus-chip${focusMode ? ' is-on' : ''}`}
              aria-pressed={focusMode}
              onClick={() => setFocusMode((v) => !v)}
            >
              <span className="study-focus-dot" aria-hidden="true" />
              <span>{focusMode ? 'Focus: Quiet' : 'Focus: Standard'}</span>
            </button>
          </div>
        </div>

        <div className="study-canvas">
          <AnimatePresence mode="wait" initial={false}>
            {view === 'workspace' && (
              <motion.div
                key="workspace"
                className="study-view-pane"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="study-workbench">
                  <div className="study-col study-col-left">
                    <div className="study-card">
                      <div className="study-card-head">
                        <Palette size={12} strokeWidth={1.8} aria-hidden="true" />
                        <span>Personalization</span>
                        <i>04</i>
                      </div>
                      <div className="study-swatches" aria-hidden="true">
                        <i style={{ background: 'var(--accent)' }} />
                        <i style={{ background: '#e4e4e7' }} />
                        <i style={{ background: '#71717a' }} />
                      </div>
                      <p className="study-card-note">Live accent &amp; glass controls</p>
                    </div>

                    <div className="study-card">
                      <div className="study-card-head">
                        <Keyboard size={12} strokeWidth={1.8} aria-hidden="true" />
                        <span>Global hotkey</span>
                        <i>05</i>
                      </div>
                      <div className="study-keys">
                        <span>Win</span>
                        <span>Space</span>
                      </div>
                      <p className="study-card-note">Dock activation &amp; search</p>
                    </div>
                  </div>

                  <div className="study-center-card">
                    <div className="study-center-head">
                      <span className="study-center-badge">
                        <ActiveIcon size={14} strokeWidth={1.8} aria-hidden="true" />
                        <span>{currentApp.name}</span>
                      </span>
                      <span className="study-center-kbd">{detail.shortcut}</span>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentApp.id}
                        className="study-center-body"
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="study-center-area">{detail.area}</p>
                        <p className="study-center-summary">{detail.summary}</p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="study-center-foot">
                      <span>{focusMode ? 'Reserved space active' : 'Standard window bounds'}</span>
                      <span>{currentApp.note}</span>
                    </div>
                  </div>

                  <div className="study-col study-col-right">
                    <div className="study-card">
                      <div className="study-card-head">
                        <Activity size={12} strokeWidth={1.8} aria-hidden="true" />
                        <span>Lazy modules</span>
                        <i>03</i>
                      </div>
                      <div className="study-meters" aria-hidden="true">
                        <span className="study-meter"><i style={{ width: '58%' }} /></span>
                        <span className="study-meter"><i style={{ width: '42%' }} /></span>
                        <span className="study-meter"><i style={{ width: '28%' }} /></span>
                      </div>
                      <p className="study-card-note">CPU · RAM · Net (when docked)</p>
                    </div>

                    <div className="study-card">
                      <div className="study-card-head">
                        <PanelsTopLeft size={12} strokeWidth={1.8} aria-hidden="true" />
                        <span>Icon effects</span>
                        <i>02</i>
                      </div>
                      <div className="study-widget-row">
                        <span className="study-pill">Magnify</span>
                        <span className={`study-toggle${focusMode ? ' is-on' : ''}`} aria-hidden="true">
                          <i />
                        </span>
                      </div>
                      <div className="study-widget-row">
                        <span className="study-pill">Glass</span>
                        <span className="study-slider" aria-hidden="true"><i /></span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="study-dock-wrap">
                  <div className="study-dock" role="group" aria-label="Interactive workspace dock">
                    {DOCK_APPS.map(({ id, name, icon: Icon }) => {
                      const isSelected = activeApp === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          className={`study-app${isSelected ? ' is-active' : ''}`}
                          aria-label={`Preview ${name}`}
                          aria-pressed={isSelected}
                          onClick={() => setActiveApp(id)}
                        >
                          <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
                          {isSelected && (
                            <motion.span
                              className="study-app-dot"
                              layoutId={reduceMotion ? undefined : 'hero-dock-dot'}
                              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {view === 'settings' && (
              <motion.div
                key="settings"
                className="study-settings-pane"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="study-settings-sidebar">
                  <div className="study-settings-search">
                    <Search size={12} aria-hidden="true" />
                    <span>Search settings…</span>
                    <kbd>Ctrl K</kbd>
                  </div>
                  <div className="study-settings-tabs" role="group" aria-label="Deryxen settings tabs">
                    {SETTINGS_TABS.map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        className={`study-settings-tab${activeTab === tab ? ' is-active' : ''}`}
                        aria-pressed={activeTab === tab}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="study-settings-content">
                  <div className="study-settings-header">
                    <span className="study-center-area">Settings / {activeTab}</span>
                    <span className="study-pill">Live apply · JSON</span>
                  </div>
                  <h4>{activeTab} configuration</h4>
                  <p>{TAB_NOTES[activeTab]}</p>
                  <div className="study-settings-rows">
                    <div>
                      <span>Persistence</span>
                      <strong>Versioned config (deryxen-core)</strong>
                    </div>
                    <div>
                      <span>Search indexing</span>
                      <strong>Tab + section + control matching</strong>
                    </div>
                    <div>
                      <span>Scroll isolation</span>
                      <strong>Independent per-tab scroll position</strong>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {view === 'architecture' && (
              <motion.div
                key="architecture"
                className="study-arch-pane"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {CRATES.map((crate, idx) => (
                  <div className="study-crate-card" key={crate.name}>
                    <div className="study-card-head">
                      <Layers size={12} strokeWidth={1.8} aria-hidden="true" />
                      <span>Layer 0{idx + 1}</span>
                      <i>Rust</i>
                    </div>
                    <h4 className="study-crate-name">{crate.name}</h4>
                    <span className="study-crate-role">{crate.role}</span>
                    <p className="study-crate-desc">{crate.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="study-foot">
          <span>Cargo workspace · v0.1.0</span>
          <span>Interactive preview · reflects documented architecture</span>
        </div>
      </div>
    </div>
  );
}
