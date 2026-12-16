import { useState } from 'react';
import {
  Activity,
  Cpu,
  Database,
  Layers,
  Monitor,
  Settings2,
  ShieldCheck,
} from 'lucide-react';

const FLOW_MODES = [
  {
    id: 'config',
    label: 'Live Config',
    ipc: 'update_config · Config::sanitize()',
    activeNodes: ['settings', 'core', 'json', 'dock'],
    routeLabel: 'Settings WebView -> deryxen-core -> config.json -> Dock WebView',
    summary:
      'Changes in the 9-tab Settings shell clamp numeric & hex bounds via Config::sanitize(), write schema v2 JSON, and sync the frameless Dock immediately.',
  },
  {
    id: 'tasks',
    label: 'Task Enum',
    ipc: 'list_tasks · Win32 HWND match',
    activeNodes: ['win32', 'platform', 'dock'],
    routeLabel: 'Windows 11 -> deryxen-platform -> Dock WebView',
    summary:
      'Native Win32 enumeration matches open top-level windows against pinned DockItem entries to update active indicators and running counts.',
  },
  {
    id: 'telemetry',
    label: 'Lazy Stats',
    ipc: 'get_stats · dormant unless pinned',
    activeNodes: ['win32', 'platform', 'dock'],
    routeLabel: 'stats.rs -> deryxen-platform -> Inline Modules',
    summary:
      'CPU, RAM, and Net sampling inside crates/deryxen-platform/src/stats.rs runs only while inline dock modules are enabled.',
  },
];

const BLUEPRINT_TIERS = [
  {
    tier: 'Tier 01 · WebView2 Surfaces (app/src)',
    nodes: [
      {
        id: 'dock',
        title: 'Dock WebView',
        meta: 'Frameless · Always-on-top',
        icon: Monitor,
        targetMode: 'tasks',
      },
      {
        id: 'settings',
        title: 'Settings WebView',
        meta: '9 Tabs · Ctrl+K filter',
        icon: Settings2,
        targetMode: 'config',
      },
    ],
  },
  {
    tier: 'Tier 02 · Cargo Workspace Crates',
    nodes: [
      {
        id: 'core',
        title: 'deryxen-core',
        meta: 'Config v2 · sanitize()',
        icon: ShieldCheck,
        targetMode: 'config',
      },
      {
        id: 'platform',
        title: 'deryxen-platform',
        meta: 'Win32 API · stats.rs',
        icon: Cpu,
        targetMode: 'telemetry',
      },
    ],
  },
  {
    tier: 'Tier 03 · Local State & OS Host',
    nodes: [
      {
        id: 'json',
        title: '%APPDATA%\\Deryxen',
        meta: 'config.json · Zero cloud',
        icon: Database,
        targetMode: 'config',
      },
      {
        id: 'win32',
        title: 'Windows 11 Host',
        meta: 'x86-64 & ARM64 · Win32',
        icon: Layers,
        targetMode: 'tasks',
      },
    ],
  },
];

export default function AboutArchitectureStage() {
  const [modeId, setModeId] = useState('config');
  const activeMode = FLOW_MODES.find((mode) => mode.id === modeId) || FLOW_MODES[0];

  const handleTabKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIndex =
      e.key === 'ArrowRight'
        ? (index + 1) % FLOW_MODES.length
        : (index - 1 + FLOW_MODES.length) % FLOW_MODES.length;
    setModeId(FLOW_MODES[nextIndex].id);
  };

  return (
    <div className="about-blueprint" aria-label="Interactive Deryxen runtime topology">
      <div className="about-blueprint-grid" aria-hidden="true" />

      <div className="about-bp-top">
        <div className="about-bp-title">
          <Activity size={13} aria-hidden="true" />
          <span>Runtime Topology · Tauri 2</span>
        </div>

        <div className="about-bp-tabs" role="tablist" aria-label="Runtime signal flows">
          {FLOW_MODES.map((mode, idx) => {
            const isSelected = mode.id === modeId;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                className={`about-bp-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setModeId(mode.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="about-bp-ipc-bar">
        <span className="about-bp-ipc-label">Typed IPC</span>
        <code key={activeMode.ipc} className="about-bp-ipc-code">
          {activeMode.ipc}
        </code>
      </div>

      <div className="about-bp-tiers">
        {BLUEPRINT_TIERS.map((group) => (
          <div key={group.tier} className="about-bp-tier">
            <span className="about-bp-tier-label">{group.tier}</span>
            <div className="about-bp-node-row">
              {group.nodes.map((node) => {
                const Icon = node.icon;
                const isLit = activeMode.activeNodes.includes(node.id);
                return (
                  <button
                    key={node.id}
                    type="button"
                    className={`about-bp-node ${isLit ? 'is-lit' : ''}`}
                    onClick={() => setModeId(node.targetMode)}
                    aria-pressed={isLit}
                  >
                    <div className="about-bp-node-head">
                      <span className="about-bp-node-icon" aria-hidden="true">
                        <Icon size={13} strokeWidth={1.85} />
                      </span>
                      <span className="about-bp-node-dot" aria-hidden="true" />
                    </div>
                    <strong>{node.title}</strong>
                    <small>{node.meta}</small>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="about-bp-trace" aria-live="polite">
        <div className="about-bp-trace-route">
          <span className="about-bp-trace-pill">Flow</span>
          <code>{activeMode.routeLabel}</code>
        </div>
        <p>{activeMode.summary}</p>
      </div>
    </div>
  );
}
