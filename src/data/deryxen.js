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
    title: 'Pin once. Track what runs.',
    summary:
      'Keep pinned apps, Windows shell folders, and active tasks in one frameless dock surface. Deryxen enumerates open windows through deryxen-platform and renders crisp running dots and count badges per entry.',
    meta: 'Application Dock · Task Enumeration',
    edge: 'bottom',
    effect: 'magnify',
    showModules: false,
    showSettingsOverlay: false,
  },
  {
    id: 'telemetry',
    num: '02',
    title: 'Dock-resident widgets that wake only when pinned.',
    summary:
      'Add analog or digital Clock, CPU, RAM, and Net bandwidth meters straight to the bar. Modules activate lazily—when removed from your dock, their polling stays completely off.',
    meta: 'Lazy Modules · Zero Idle Polling',
    edge: 'bottom',
    effect: 'glow',
    showModules: true,
    showSettingsOverlay: false,
  },
  {
    id: 'edges',
    num: '03',
    title: 'Anchor to any monitor edge without covering work.',
    summary:
      'Snap cleanly to Bottom, Left, Right, or Top monitor edges with per-monitor DPI scaling and reserved Windows appbar space so maximized windows respect your dock geometry.',
    meta: '4-Edge Placement · AppBar Space',
    edge: 'left',
    effect: 'bounce',
    showModules: true,
    showSettingsOverlay: false,
  },
  {
    id: 'settings',
    num: '04',
    title: 'Tune tokens live across nine settings tabs.',
    summary:
      'Press Ctrl+K inside the Settings window to jump straight to Content, Modules, Position, Behavior, Appearance, Effects, Tasks, General, or About. Accent, blur, and opacity write directly to versioned JSON.',
    meta: '9-Tab Live Settings · JSON Config',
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
      'Frameless always-on-top dock with pinned executables, shell folders, running application tracking, count badges, reflections, and six transform effects.',
    repoDetail:
      'Core launcher, task enumeration, 4-edge placement, and Magnify/Bounce/Squish/Fade/Spin/Glow build from source.',
    items: [
      { label: 'Pinned apps, shell folders & 44px tiles', state: 'Available' },
      { label: 'Running task tracking & grouping badges', state: 'Available' },
      { label: 'Bottom, Left, Right & Top edge placement', state: 'Available' },
      { label: 'Six CSS hover/launch transform effects', state: 'Available' },
    ],
    icon: Dock,
  },
  {
    id: 'widgets',
    index: '02',
    title: 'Desktop Widgets',
    status: 'In Development',
    summary:
      'Compact modular surfaces positioned inline alongside your launchers, engineered so unpinned modules consume zero background cycles.',
    repoDetail:
      'Analog & digital Clock module works today; Recycler, Email checker, and Weather modules remain planned.',
    items: [
      { label: 'Analog & digital Clock dock module', state: 'Available' },
      { label: 'Lazy activation (zero idle polling)', state: 'Available' },
      { label: 'Recycler bin module', state: 'Planned' },
      { label: 'Email checker & Weather modules', state: 'Planned' },
    ],
    icon: PanelsTopLeft,
  },
  {
    id: 'insights',
    index: '03',
    title: 'System Insights',
    status: 'In Development',
    summary:
      'Real-time CPU load, memory occupancy, and per-adapter network throughput rendered cleanly inline inside the dock pill.',
    repoDetail:
      'Live CPU, RAM, and Net meters (gauge & histogram) work today; rich hover popout details are planned.',
    items: [
      { label: 'Live CPU & RAM dock meters', state: 'Available' },
      { label: 'Network bandwidth gauge & histogram', state: 'Available' },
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
      'Nine-tab desktop customization UI with live accent tokens, frosted backdrop blur, surface transparency, and atomic JSON configuration persistence.',
    repoDetail:
      'Accent tokens (--accent), opacity, blur, and schema-versioned config implemented; external theme packs planned.',
    items: [
      { label: '9-tab live-apply Settings UI + Ctrl+K search', state: 'Available' },
      { label: 'Live --accent color, opacity & glass blur', state: 'Available' },
      { label: 'Versioned JSON config persistence', state: 'Available' },
      { label: 'Shareable external theme packs', state: 'Planned' },
    ],
    icon: Palette,
  },
  {
    id: 'shortcuts',
    index: '05',
    title: 'Shortcuts & Controls',
    status: 'In Development',
    summary:
      'Direct keyboard and pointer workflows: global activation shortcut, configurable left/right click bindings, Ctrl+K search, and Windows system tray controls.',
    repoDetail:
      'Global hotkey, click actions, Ctrl+K search, and tray menu work today; screen edge bump & fullscreen auto-hide remain planned.',
    items: [
      { label: 'Global activation hotkey & tray menu', state: 'Available' },
      { label: 'Per-button left/right click bindings', state: 'Available' },
      { label: 'Screen edge bump trigger', state: 'Planned' },
      { label: 'Fullscreen auto-hide detection', state: 'Planned' },
    ],
    icon: Keyboard,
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
