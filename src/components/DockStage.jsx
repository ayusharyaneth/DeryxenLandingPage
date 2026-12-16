import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Activity, Clock, Cpu, HardDrive, Wifi } from 'lucide-react';
import { DOCK_EDGES, DOCK_LAUNCHERS } from '../data/deryxen';
import { AUTH_EASE } from './MotionPrimitives';

const EDGE_LABELS = {
  bottom: 'Bottom edge · appbar gap reserved',
  left: 'Left edge · vertical dock rail',
  right: 'Right edge · vertical dock rail',
  top: 'Top edge · appbar gap reserved',
};

export default function DockStage({ theme }) {
  const [selectedId, setSelectedId] = useState('code');
  const [edge, setEdge] = useState('bottom');
  const [reflections, setReflections] = useState(true);
  const reduceMotion = useReducedMotion();

  const currentItem = DOCK_LAUNCHERS.find((item) => item.id === selectedId) ?? DOCK_LAUNCHERS[2];
  const CurrentIcon = currentItem.icon;

  return (
    <div
      className="dock-stage"
      data-desktop-theme={theme}
      role="region"
      aria-label="Interactive Deryxen Windows dock preview"
    >
      <div className="stage-topbar">
        <div className="stage-window-meta">
          <span className="stage-dot-group" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="stage-caption">Deryxen Dock · Windows 10/11 Preview</span>
        </div>

        <div className="stage-controls">
          <div className="edge-switcher" role="group" aria-label="Dock screen edge">
            {DOCK_EDGES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={edge === item.id ? 'is-active' : ''}
                aria-pressed={edge === item.id}
                onClick={() => setEdge(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`reflection-toggle${reflections ? ' is-on' : ''}`}
            aria-pressed={reflections}
            onClick={() => setReflections((v) => !v)}
          >
            Reflections {reflections ? 'On' : 'Off'}
          </button>
        </div>
      </div>

      <div className={`desktop-canvas edge-${edge}`}>
        <div className="desktop-window-panel">
          <div className="panel-top-row">
            <span className="panel-tag">{EDGE_LABELS[edge]}</span>
            <span className="panel-state-pill">Tauri 2 · Layer</span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentItem.id}
              className="panel-focus-block"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: AUTH_EASE }}
            >
              <div className="focus-title-row">
                <span className="focus-glyph" aria-hidden="true">
                  <CurrentIcon size={18} strokeWidth={1.8} />
                </span>
                <div>
                  <h3>{currentItem.label}</h3>
                  <p>{currentItem.kind}</p>
                </div>
                <span className="focus-tasks">
                  {currentItem.running > 0
                    ? `${currentItem.running} active ${currentItem.running === 1 ? 'window' : 'windows'}`
                    : 'Pinned launcher'}
                </span>
              </div>

              <div className="focus-metrics-grid">
                <div className="focus-metric">
                  <span><Clock size={12} aria-hidden="true" /> Clock module</span>
                  <strong>16:23 · Local</strong>
                </div>
                <div className="focus-metric">
                  <span><Cpu size={12} aria-hidden="true" /> CPU meter</span>
                  <strong>18% · Gauge</strong>
                </div>
                <div className="focus-metric">
                  <span><HardDrive size={12} aria-hidden="true" /> RAM meter</span>
                  <strong>42% · Live</strong>
                </div>
                <div className="focus-metric">
                  <span><Wifi size={12} aria-hidden="true" /> Net I/O</span>
                  <strong>1.4 MB/s</strong>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="dock-anchor">
          <div
            className="real-dock-pill"
            data-reflections={reflections ? 'on' : 'off'}
            role="group"
            aria-label="Deryxen dock items"
          >
            {DOCK_LAUNCHERS.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`real-dock-item${isSelected ? ' is-selected' : ''}`}
                  aria-label={`${item.label} (${item.kind})`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(item.id)}
                >
                  <span className="real-dock-icon">
                    <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  {reflections && <span className="real-dock-reflection" aria-hidden="true" />}
                  {item.running > 0 && (
                    <span
                      className={`real-dock-dot${item.running > 1 ? ' is-grouped' : ''}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}

            <span className="real-dock-sep" aria-hidden="true" />

            <div className="real-dock-module" aria-label="Illustrative system insight module">
              <Activity size={14} aria-hidden="true" />
              <span>18%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="stage-footer-note">
        <span>Illustrative interactive preview based on app/src/dock &amp; docs/parity-matrix.md</span>
        <span>Not a screenshot of a public installer</span>
      </div>
    </div>
  );
}
