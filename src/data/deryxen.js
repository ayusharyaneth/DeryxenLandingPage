import {
  Activity,
  Code2,
  Dock,
  Folder,
  Globe,
  HardDrive,
  Keyboard,
  Monitor,
  Music2,
  Palette,
  PanelsTopLeft,
  Settings2,
  ShieldCheck,
  SquareTerminal,
} from 'lucide-react';

export const REPO_URL = 'https://github.com/ayusharyaneth/Deryxen';

// Verified pre-built Windows release metadata; set when an official release asset is published.
export const OFFICIAL_RELEASE = null;

export const DOC_LINKS = {
  repository: REPO_URL,
  releases: `${REPO_URL}/releases`,
  readme: `${REPO_URL}/blob/main/README.md`,
  architecture: `${REPO_URL}/blob/main/docs/architecture.md`,
  parity: `${REPO_URL}/blob/main/docs/parity-matrix.md`,
  build: `${REPO_URL}/blob/main/docs/build.md`,
  testing: `${REPO_URL}/blob/main/docs/testing.md`,
  changelog: `${REPO_URL}/blob/main/CHANGELOG.md`,
  contributing: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
  license: `${REPO_URL}/blob/main/LICENSE`,
  security: `${REPO_URL}/blob/main/SECURITY.md`,
};

export const NAV_ITEMS = [
  { href: '#experience', label: 'Experience' },
  { href: '#customize', label: 'Customize' },
  { href: '#capabilities', label: 'Capabilities' },
];

export const DOCK_LAUNCHERS = [
  { id: 'files', label: 'Files', kind: 'Shell folder', running: 2, icon: Folder },
  { id: 'browser', label: 'Browser', kind: 'Pinned app', running: 3, icon: Globe },
  { id: 'code', label: 'Editor', kind: 'Pinned app', running: 1, icon: Code2 },
  { id: 'terminal', label: 'Terminal', kind: 'Pinned app', running: 1, icon: SquareTerminal },
  { id: 'music', label: 'Audio', kind: 'Pinned app', running: 0, icon: Music2 },
  { id: 'settings', label: 'Settings', kind: 'Deryxen 9-tab UI', running: 1, icon: Settings2 },
];

export const DOCK_EDGES = [
  { id: 'bottom', label: 'Bottom' },
  { id: 'left', label: 'Left' },
  { id: 'right', label: 'Right' },
  { id: 'top', label: 'Top' },
];

export const DOCK_EFFECTS = [
  { id: 'magnify', label: 'Magnify', detail: 'Smooth upward scale lift on pointer hover' },
  { id: 'bounce', label: 'Bounce', detail: 'Spring launch pulse on icon click' },
  { id: 'squish', label: 'Squish', detail: 'Tactile press compression feedback' },
  { id: 'glow', label: 'Glow', detail: 'Focused --accent perimeter halo' },
  { id: 'spin', label: 'Spin', detail: 'Subtle rotational flourish on hover' },
  { id: 'fade', label: 'Fade', detail: 'Soft opacity focus across sibling tiles' },
];

export const ACCENT_PRESETS = [
  { id: 'cobalt', label: 'Deryxen Blue', hex: '#4f8cff' },
  { id: 'indigo', label: 'Royal Cobalt', hex: '#155dfc' },
  { id: 'emerald', label: 'Signal Mint', hex: '#10b981' },
  { id: 'amber', label: 'Warm Amber', hex: '#d97706' },
];

export const STORY_STEPS = [
  {
    id: 'launch',
    num: '01',
    tabLabel: 'Launch & Track',
    title: 'Pin once. Track what runs.',
    summary:
      'Keep pinned applications, Windows shell folders, and active tasks in one frameless dock surface. Deryxen enumerates open windows via deryxen-platform and renders running indicators and count badges cleanly.',
    meta: 'Application Dock · Task Enumeration',
    specs: [
      ['Tile geometry', '44px launchers with task badges'],
      ['Enumeration', 'Native Win32 via deryxen-platform'],
      ['Effects', 'Magnify hover lift (6 transforms available)'],
    ],
    edge: 'bottom',
    effect: 'magnify',
    showModules: false,
    showSettingsOverlay: false,
  },
  {
    id: 'telemetry',
    num: '02',
    tabLabel: 'Lazy Insights',
    title: 'Widgets that wake only when pinned.',
    summary:
      'Place analog or digital Clock, CPU, RAM, and per-adapter Net meters directly inside the dock pill. Unpinned modules stay completely dormant with zero background polling overhead.',
    meta: 'Inline Modules · Lazy Polling',
    specs: [
      ['Active modules', 'Clock, CPU load, RAM & Net meter'],
      ['Idle cost', 'Zero polling cycles when removed'],
      ['Layout', 'Compact monospace badges inline'],
    ],
    edge: 'bottom',
    effect: 'glow',
    showModules: true,
    showSettingsOverlay: false,
  },
  {
    id: 'edges',
    num: '03',
    tabLabel: 'Edge & AppBar',
    title: 'Anchor to any monitor edge cleanly.',
    summary:
      'Snap to Bottom, Left, Right, or Top monitor edges with per-monitor DPI scaling and reserved Windows appbar space so maximized windows never collide with your dock.',
    meta: '4-Edge Placement · AppBar Space',
    specs: [
      ['Edges', 'Bottom, Left, Right & Top supported'],
      ['Workspace safety', 'Reserves Windows desktop appbar region'],
      ['Per-display', 'DPI-aware sizing per monitor'],
    ],
    edge: 'left',
    effect: 'bounce',
    showModules: true,
    showSettingsOverlay: false,
  },
  {
    id: 'settings',
    num: '04',
    tabLabel: '9-Tab Settings',
    title: 'Adjust tokens live across nine settings tabs.',
    summary:
      'Press Ctrl+K inside the Settings window to jump to Content, Modules, Position, Behavior, Appearance, Effects, Tasks, General, or About. Changes write straight to versioned JSON config.',
    meta: 'Live Tokens · Versioned JSON',
    specs: [
      ['Quick jump', 'Ctrl+K filter across all 9 tabs'],
      ['Live styling', '--accent hex, surface opacity & blur'],
      ['Storage', 'Schema-versioned JSON via deryxen-core'],
    ],
    edge: 'bottom',
    effect: 'squish',
    showModules: true,
    showSettingsOverlay: true,
  },
];

export const PRODUCT_AREAS = [
  {
    id: 'dock',
    index: '01',
    title: 'Application Dock',
    status: 'Available',
    summary:
      'Frameless always-on-top Windows dock with pinned apps, shell folders, running window badges, and icon transform effects.',
    items: [
      { label: 'Pinned apps & 44px icon tiles', state: 'Available' },
      { label: 'Task tracking & grouping badges', state: 'Available' },
      { label: '4 monitor edges & 6 transform effects', state: 'Available' },
    ],
    icon: Dock,
  },
  {
    id: 'widgets',
    index: '02',
    title: 'Desktop Widgets',
    status: 'In Development',
    summary:
      'Modular inline dock widgets built so unpinned surfaces stay inactive without consuming background resources.',
    items: [
      { label: 'Analog & digital Clock module', state: 'Available' },
      { label: 'Lazy activation (zero idle cost)', state: 'Available' },
      { label: 'Recycler, Email & Weather widgets', state: 'Planned' },
    ],
    icon: PanelsTopLeft,
  },
  {
    id: 'insights',
    index: '03',
    title: 'System Insights',
    status: 'In Development',
    summary:
      'At-a-glance CPU, memory, and per-adapter network bandwidth readouts rendered inline inside the dock pill.',
    items: [
      { label: 'Live CPU & RAM dock meters', state: 'Available' },
      { label: 'Network gauge & histogram', state: 'Available' },
      { label: 'Rich hover popout breakdowns', state: 'Planned' },
    ],
    icon: Activity,
  },
  {
    id: 'personalization',
    index: '04',
    title: 'Personalization',
    status: 'Available',
    summary:
      'Nine-tab live-apply settings workspace for accent color tokens, backdrop blur, surface transparency, and reflections.',
    items: [
      { label: '9-tab Settings UI + Ctrl+K search', state: 'Available' },
      { label: 'Live --accent, opacity & glass blur', state: 'Available' },
      { label: 'External community theme packs', state: 'Planned' },
    ],
    icon: Palette,
  },
  {
    id: 'shortcuts',
    index: '05',
    title: 'Shortcuts & Controls',
    status: 'In Development',
    summary:
      'Keyboard and pointer workflows including global activation hotkey, click bindings, and a Windows system tray menu.',
    items: [
      { label: 'Global activation hotkey & tray', state: 'Available' },
      { label: 'Left / right click bindings', state: 'Available' },
      { label: 'Edge bump & fullscreen detection', state: 'Planned' },
    ],
    icon: Keyboard,
  },
  {
    id: 'platform',
    index: '06',
    title: 'Platform & Release',
    status: 'Early Dev',
    summary:
      'Pre-1.0 Rust and Tauri 2 desktop foundation targeting Windows 10 and 11 (x64), with official installers upcoming.',
    items: [
      { label: 'Rust + Tauri 2 workspace (v0.1.0)', state: 'Available' },
      { label: 'Windows 10 & 11 x64 (WebView2)', state: 'Available' },
      { label: 'Packaged GitHub Releases', state: 'Planned' },
    ],
    icon: ShieldCheck,
  },
];

export const RELEASE_FACTS = [
  {
    label: 'Project Stage',
    value: 'Early development (v0.1.0 Cargo + Tauri 2)',
    note: 'MIT License · Open source',
    icon: ShieldCheck,
  },
  {
    label: 'Target Platform',
    value: 'Windows 10 & Windows 11 (x64 · WebView2)',
    note: 'ARM64 Windows not built or tested',
    icon: Monitor,
  },
  {
    label: 'Distribution',
    value: 'Pre-built releases coming soon (no public release yet)',
    note: 'Windows 10/11 x64 installers planned via GitHub Releases',
    icon: HardDrive,
  },
];

export const SETTINGS_CATEGORIES = [
  {
    id: 'content',
    label: 'Content',
    badge: 'Available',
    note: 'Add or reorder pinned apps, Windows shell folders, and separators stored cleanly in versioned config.',
  },
  {
    id: 'modules',
    label: 'Modules',
    badge: 'In Development',
    note: 'Enable Clock, CPU, RAM, and Net meters inline. Modules only poll while explicitly attached to your dock.',
  },
  {
    id: 'position',
    label: 'Position',
    badge: 'Available',
    note: 'Select Bottom, Left, Right, or Top screen edge with per-monitor DPI scaling and offset controls.',
  },
  {
    id: 'behavior',
    label: 'Behavior',
    badge: 'In Development',
    note: 'Configure global activation hotkey, appbar space reservation, and window task grouping behavior.',
  },
  {
    id: 'appearance',
    label: 'Appearance',
    badge: 'Available',
    note: 'Adjust live --accent color hex, surface opacity (--dock-bg), glass blur, and optional dock reflections.',
  },
  {
    id: 'effects',
    label: 'Effects',
    badge: 'Available',
    note: 'Switch between six CSS transform effects: Magnify, Bounce, Squish, Fade, Spin, and Glow.',
  },
  {
    id: 'tasks',
    label: 'Tasks',
    badge: 'Available',
    note: 'Inspect live Windows process & window enumeration supplied by the deryxen-platform crate.',
  },
  {
    id: 'general',
    label: 'General',
    badge: 'Available',
    note: 'Manage Windows tray integration, startup persistence, and direct JSON configuration portability.',
  },
  {
    id: 'about',
    label: 'About',
    badge: 'v0.1.0',
    note: 'Cargo workspace v0.1.0 · MIT License · Architecture & capability parity documentation.',
  },
];
