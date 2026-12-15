import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Activity,
  Keyboard,
  Palette,
  PanelsTopLeft,
} from 'lucide-react';
import { DOCK_APPS } from '../content';

const APP_DETAILS = {
  files: {
    area: 'Workspace & navigation',
    summary: 'Pinned project folders and recent directories within one keystroke.',
    shortcut: 'Win + E',
  },
  browser: {
    area: 'Reference & research',
    summary: 'Jump straight to active documentation without hunting through open windows.',
    shortcut: 'Win + B',
  },
  code: {
    area: 'Daily development',
    summary: 'Primary editor surface paired with live system metrics and focus controls.',
    shortcut: 'Win + C',
  },
  terminal: {
    area: 'Command workflows',
    summary: 'Quick-launch shell access anchored to the configurable workspace dock.',
    shortcut: 'Win + T',
  },
  music: {
    area: 'Ambient audio',
    summary: 'Compact playback controls inside glanceable desktop widgets.',
    shortcut: 'Win + M',
  },
  settings: {
    area: 'Personalization',
    summary: 'Theme mode, accent tokens, and layout density shaped around your setup.',
    shortcut: 'Win + ,',
  },
};

export default function WorkspaceStudy() {
  const [activeApp, setActiveApp] = useState('code');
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
        aria-label="Interactive direction study of the planned Deryxen Windows workspace"
      >
        <div className="study-head">
          <span className="study-brand">
            <span className="study-mark" aria-hidden="true">D</span>
            <span>Deryxen</span>
            <span className="study-head-sep" aria-hidden="true">/</span>
            <span className="study-head-sub">Windows workspace</span>
          </span>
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
            <span className="study-meta">Study <b>01</b></span>
          </div>
        </div>

        <div className="study-canvas">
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
                <p className="study-card-note">Theme and accent options</p>
              </div>

              <div className="study-card">
                <div className="study-card-head">
                  <Keyboard size={12} strokeWidth={1.8} aria-hidden="true" />
                  <span>Shortcuts</span>
                  <i>05</i>
                </div>
                <div className="study-keys">
                  <span>Win</span>
                  <span>Space</span>
                </div>
                <p className="study-card-note">Everyday actions, closer</p>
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
                <span>{focusMode ? 'Distractions muted' : 'All alerts visible'}</span>
                <span>{currentApp.note}</span>
              </div>
            </div>

            <div className="study-col study-col-right">
              <div className="study-card">
                <div className="study-card-head">
                  <Activity size={12} strokeWidth={1.8} aria-hidden="true" />
                  <span>System insights</span>
                  <i>03</i>
                </div>
                <div className="study-meters" aria-hidden="true">
                  <span className="study-meter"><i style={{ width: '62%' }} /></span>
                  <span className="study-meter"><i style={{ width: '44%' }} /></span>
                  <span className="study-meter"><i style={{ width: '30%' }} /></span>
                </div>
                <p className="study-card-note">Activity at a glance</p>
              </div>

              <div className="study-card">
                <div className="study-card-head">
                  <PanelsTopLeft size={12} strokeWidth={1.8} aria-hidden="true" />
                  <span>Widgets</span>
                  <i>02</i>
                </div>
                <div className="study-widget-row">
                  <span className="study-pill">Focus</span>
                  <span className={`study-toggle${focusMode ? ' is-on' : ''}`} aria-hidden="true">
                    <i />
                  </span>
                </div>
                <div className="study-widget-row">
                  <span className="study-pill">Display</span>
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
        </div>

        <div className="study-foot">
          <span>Product direction</span>
          <span>Illustrative · not a screenshot of released software</span>
        </div>
      </div>
    </div>
  );
}
