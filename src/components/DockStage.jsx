import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Activity, Clock, Cpu, Search, Wifi } from 'lucide-react';
import {
  DOCK_EDGES,
  DOCK_LAUNCHERS,
  SETTINGS_CATEGORIES,
} from '../data/deryxen';
import { AUTH_EASE } from './MotionPrimitives';

const DEFAULT_EDGE_CLASS = {
  bottom: 'edge-bottom',
  left: 'edge-left',
  right: 'edge-right',
  top: 'edge-top',
};

export default function DockStage({
  edge = 'bottom',
  onSelectEdge,
  effect = 'magnify',
  accent = '#4f8cff',
  reflection = true,
  glassOpacity = 72,
  showModules = true,
  showSettingsOverlay = false,
  activeSettingTab = 'Appearance',
  interactiveControls = false,
  caption = 'Windows 11 x64 · Deryxen Dock v0.1.0',
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedLauncher, setSelectedLauncher] = useState('settings');
  const [launchedId, setLaunchedId] = useState(null);
  const reduceMotion = useReducedMotion();

  const handleLauncherClick = (id) => {
    setSelectedLauncher(id);
    setLaunchedId(id);
    window.setTimeout(() => {
      setLaunchedId((prev) => (prev === id ? null : prev));
    }, 380);
  };

  const activeItem =
    DOCK_LAUNCHERS.find((item) => item.id === selectedLauncher) || DOCK_LAUNCHERS[5];

  const isVertical = edge === 'left' || edge === 'right';
  const dockBgAlpha = (Math.max(40, Math.min(95, glassOpacity)) / 100).toFixed(2);

  const stageStyle = {
    '--stage-accent': accent,
    '--dock-surface-alpha': dockBgAlpha,
  };

  return (
    <div className="dock-stage" style={stageStyle}>
      <div className="stage-topbar">
        <div className="stage-window-meta">
          <span className="stage-dot-group" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="stage-caption">{caption}</span>
        </div>

        <div className="stage-controls">
          {interactiveControls && onSelectEdge ? (
            <div className="edge-switcher" role="group" aria-label="Preview monitor edge">
              {DOCK_EDGES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="edge-chip"
                  aria-pressed={edge === opt.id}
                  onClick={() => onSelectEdge(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <span className="stage-pill-tag">
              Edge: {edge.charAt(0).toUpperCase() + edge.slice(1)} · {effect}
            </span>
          )}
        </div>
      </div>

      <div className={`desktop-canvas ${DEFAULT_EDGE_CLASS[edge] || 'edge-bottom'}`}>
        <div className="desktop-workspace-layer" aria-hidden="true">
          <div className="desktop-grid-glow" />
        </div>

        <div className="desktop-windows-cluster">
          <div className="desktop-window-panel">
            <div className="win-head">
              <div className="win-title">
                <span className="win-badge" />
                <span>
                  {showSettingsOverlay
                    ? `Deryxen Settings · ${activeSettingTab}`
                    : `${activeItem.label} · ${activeItem.kind}`}
                </span>
              </div>
              <span className="win-shortcut">Ctrl+K</span>
            </div>

            {showSettingsOverlay ? (
              <div className="win-settings-preview">
                <div className="win-search-row">
                  <Search size={12} aria-hidden="true" />
                  <span>Filter 9 settings categories...</span>
                </div>
                <div className="win-tab-strip">
                  {SETTINGS_CATEGORIES.slice(0, 6).map((cat) => (
                    <span
                      key={cat.id}
                      className={`win-tab-chip ${cat.label === activeSettingTab ? 'is-active' : ''}`}
                    >
                      {cat.label}
                    </span>
                  ))}
                </div>
                <div className="win-token-row">
                  <span>--accent</span>
                  <code>{accent}</code>
                  <span>--dock-bg</span>
                  <code>{dockBgAlpha}</code>
                </div>
              </div>
            ) : (
              <div className="win-telemetry-grid">
                <div className="win-stat-card">
                  <span className="win-stat-label">
                    <Clock size={12} aria-hidden="true" />
                    Clock
                  </span>
                  <strong>09:41</strong>
                  <small>Module active</small>
                </div>
                <div className="win-stat-card">
                  <span className="win-stat-label">
                    <Cpu size={12} aria-hidden="true" />
                    CPU
                  </span>
                  <strong>14%</strong>
                  <small>Polling only when pinned</small>
                </div>
                <div className="win-stat-card">
                  <span className="win-stat-label">
                    <Activity size={12} aria-hidden="true" />
                    RAM
                  </span>
                  <strong>42%</strong>
                  <small>deryxen-platform</small>
                </div>
                <div className="win-stat-card">
                  <span className="win-stat-label">
                    <Wifi size={12} aria-hidden="true" />
                    Net
                  </span>
                  <strong>1.8 MB/s</strong>
                  <small>Per-adapter</small>
                </div>
              </div>
            )}
          </div>
        </div>

        <motion.div
          layout={!reduceMotion}
          transition={{ duration: 0.34, ease: AUTH_EASE }}
          className={`dock-anchor-wrap ${isVertical ? 'is-vertical' : ''}`}
        >
          <div
            className={`real-dock-pill effect-${effect} ${reflection ? 'with-reflection' : ''}`}
            role="toolbar"
            aria-label="Interactive Deryxen dock preview"
          >
            {DOCK_LAUNCHERS.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedLauncher === item.id;
              const isHovered = hoveredId === item.id;
              const isLaunching = launchedId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`dock-tile ${isSelected ? 'is-selected' : ''} ${
                    isHovered ? 'is-hovered' : ''
                  } ${isLaunching ? 'is-launching' : ''}`}
                  aria-label={`${item.label} (${item.kind})`}
                  aria-pressed={isSelected}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => handleLauncherClick(item.id)}
                >
                  <span className="dock-tile-icon">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  {item.running > 1 && (
                    <span className="dock-tile-count" aria-hidden="true">
                      {item.running}
                    </span>
                  )}
                  {item.running > 0 && <span className="dock-running-dot" aria-hidden="true" />}
                  <span className="dock-tooltip">{item.label}</span>
                </button>
              );
            })}

            {showModules && (
              <>
                <span className="real-dock-sep" aria-hidden="true" />
                <div className="dock-modules-cluster" aria-label="Inline dock modules">
                  <span className="dock-module-badge">
                    <span className="dock-module-dot" aria-hidden="true" />
                    <span>09:41</span>
                  </span>
                  <span className="dock-module-meter" title="CPU load">
                    <span className="dock-meter-label">CPU</span>
                    <strong>14%</strong>
                  </span>
                  <span className="dock-module-meter" title="RAM usage">
                    <span className="dock-meter-label">RAM</span>
                    <strong>42%</strong>
                  </span>
                </div>
              </>
            )}
          </div>
          {reflection && !isVertical && <div className="dock-reflection-strip" aria-hidden="true" />}
        </motion.div>
      </div>
    </div>
  );
}
