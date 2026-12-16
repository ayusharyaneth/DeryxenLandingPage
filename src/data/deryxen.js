import {
  Activity,
  Code2,
  Cpu,
  Dock,
  Folder,
  Globe,
  HardDrive,
  Keyboard,
  Layers,
  Monitor,
  Music2,
  Palette,
  PanelsTopLeft,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  SquareTerminal,
  Terminal,
} from 'lucide-react';

export const REPO_URL = 'https://github.com/ayusharyaneth/Deryxen';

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
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#customize', label: 'Customize' },
  { href: '#foundation', label: 'Foundation' },
  { href: '#status', label: 'Status' },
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
    status: 'Implemented',
    summary:
      'Frameless always-on-top dock with pinned executables, shell folders, running application tracking, count badges, reflections, and six hover/launch transform effects.',
    repoDetail:
      'Core launcher, task enumeration, 4-edge placement, and Magnify/Bounce/Squish/Fade/Spin/Glow build from source.',
    chips: ['44px icon tiles', 'Task badges', '4 monitor edges', '6 transform effects'],
    icon: Dock,
  },
  {
    id: 'widgets',
    index: '02',
    title: 'Desktop Widgets',
    status: 'Partial',
    summary:
      'Compact modular surfaces positioned inline alongside your launchers, engineered so unpinned modules consume zero background cycles.',
    repoDetail:
      'Analog & digital Clock module active today; Recycler, Email checker, and Weather modules remain planned.',
    chips: ['Analog / Digital Clock', 'Lazy activation', 'Recycler (planned)', 'Weather (planned)'],
    icon: PanelsTopLeft,
  },
  {
    id: 'insights',
    index: '03',
    title: 'System Insights',
    status: 'Partial',
    summary:
      'Real-time CPU load, memory occupancy, and per-adapter network throughput rendered cleanly inline inside the dock pill.',
    repoDetail:
      'Live CPU, RAM, and Net meters (gauge & histogram) active today; rich hover popout details are planned.',
    chips: ['Live CPU gauge', 'Memory usage', 'Network histogram', 'Popout details (planned)'],
    icon: Activity,
  },
  {
    id: 'personalization',
    index: '04',
    title: 'Personalization',
    status: 'Implemented',
    summary:
      'Nine-tab desktop customization studio with live accent tokens, frosted backdrop blur, surface transparency, and atomic JSON configuration persistence.',
    repoDetail:
      'Accent tokens (--accent), opacity, blur, and schema-versioned config implemented; external theme packs planned.',
    chips: ['Live --accent token', 'Backdrop blur', '9 settings tabs', 'Theme packs (planned)'],
    icon: Palette,
  },
  {
    id: 'shortcuts',
    index: '05',
    title: 'Shortcuts & Controls',
    status: 'Partial',
    summary:
      'Direct keyboard and pointer workflows: global activation shortcut, configurable left/right click bindings, Ctrl+K settings search, and Windows system tray controls.',
    repoDetail:
      'Global hotkey, click actions, Ctrl+K search, and tray menu work today; screen edge bump & fullscreen auto-hide detection are planned.',
    chips: ['Global hotkey', 'Tray menu', 'Ctrl+K settings search', 'Edge bump (planned)'],
    icon: Keyboard,
  },
];

export const SETTINGS_CATEGORIES = [
  {
    id: 'content',
    label: 'Content',
    badge: 'Implemented',
    note: 'Add or reorder pinned apps, Windows shell folders, and separators stored cleanly in versioned config.',
  },
  {
    id: 'modules',
    label: 'Modules',
    badge: 'Partial',
    note: 'Enable Clock, CPU, RAM, and Net meters inline. Modules only poll while explicitly attached to your dock.',
  },
  {
    id: 'position',
    label: 'Position',
    badge: 'Implemented',
    note: 'Select Bottom, Left, Right, or Top screen edge with per-monitor DPI scaling and offset controls.',
  },
  {
    id: 'behavior',
    label: 'Behavior',
    badge: 'Partial',
    note: 'Configure global activation hotkey, appbar space reservation, and window task grouping behavior.',
  },
  {
    id: 'appearance',
    label: 'Appearance',
    badge: 'Implemented',
    note: 'Adjust live --accent color hex, surface opacity (--dock-bg), glass blur, and optional dock reflections.',
  },
  {
    id: 'effects',
    label: 'Effects',
    badge: 'Implemented',
    note: 'Switch between six CSS transform effects: Magnify, Bounce, Squish, Fade, Spin, and Glow.',
  },
  {
    id: 'tasks',
    label: 'Tasks',
    badge: 'Implemented',
    note: 'Inspect live Windows process & window enumeration supplied by the deryxen-platform crate.',
  },
  {
    id: 'general',
    label: 'General',
    badge: 'Implemented',
    note: 'Manage Windows tray integration, startup persistence, and direct JSON configuration portability.',
  },
  {
    id: 'about',
    label: 'About',
    badge: 'v0.1.0',
    note: 'Cargo workspace v0.1.0 · MIT License · Architecture & capability parity documentation.',
  },
];

export const STACK_LAYERS = [
  {
    layer: '01',
    crate: 'deryxen-core',
    kind: 'Pure Rust',
    icon: Cpu,
    detail:
      'Owns versioned configuration schemas, JSON persistence, settings search metadata, and dock domain rules with zero OS API dependencies.',
  },
  {
    layer: '02',
    crate: 'deryxen-platform',
    kind: 'Windows Crate',
    icon: Layers,
    detail:
      'Isolates native Win32 integration via the windows crate: launching apps, enumerating windows, resolving shell folders, and reserving appbar space.',
  },
  {
    layer: '03',
    crate: 'app/src-tauri',
    kind: 'Tauri 2 + TS/CSS',
    icon: Terminal,
    detail:
      'Runs the frameless transparent dock surface, 9-tab settings UI, WebView2 shell, and system tray over typed Rust IPC commands.',
  },
];

export const PARITY_LEDGER = [
  {
    dimension: 'Project stage',
    icon: ShieldCheck,
    now: 'Early development (v0.1.0 Cargo workspace)',
    scope: 'Honest pre-1.0 source repository',
  },
  {
    dimension: 'Target OS',
    icon: Monitor,
    now: 'Windows 10 & Windows 11 (x64 · WebView2)',
    scope: 'ARM64 Windows not built or tested',
  },
  {
    dimension: 'Implemented today',
    icon: Dock,
    now: 'Dock, task badges, 9-tab settings, Clock/CPU/RAM/Net',
    scope: 'Global hotkey, tray menu, live CSS tokens',
  },
  {
    dimension: 'Planned next',
    icon: SlidersHorizontal,
    now: 'Edge bump, fullscreen detection, theme packs',
    scope: 'Recycler, Email, Weather dock widgets',
  },
  {
    dimension: 'Distribution',
    icon: HardDrive,
    now: 'Build from source (cargo + pnpm tauri build)',
    scope: 'No public installer or signed release yet',
  },
];

export const BUILD_COMMANDS = [
  'git clone https://github.com/ayusharyaneth/Deryxen.git',
  'cd Deryxen',
  'pnpm install',
  'pnpm tauri dev',
];
