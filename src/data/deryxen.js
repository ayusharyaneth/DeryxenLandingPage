import {
  Activity,
  Code2,
  Dock,
  Folder,
  Globe,
  Keyboard,
  Music2,
  Palette,
  PanelsTopLeft,
  Settings2,
  SquareTerminal,
} from 'lucide-react';

export const REPO_URL = 'https://github.com/ayusharyaneth/Deryxen';

export const DOC_LINKS = {
  repository: REPO_URL,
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
  { id: 'magnify', label: 'Magnify', detail: 'Scale lift on hover' },
  { id: 'bounce', label: 'Bounce', detail: 'Vertical launch pulse' },
  { id: 'squish', label: 'Squish', detail: 'Tactile press compression' },
  { id: 'glow', label: 'Glow', detail: 'Focused accent halo' },
  { id: 'spin', label: 'Spin', detail: 'Subtle icon rotation' },
];

export const ACCENT_PRESETS = [
  { id: 'cobalt', label: 'Deryxen Blue', hex: '#4f8cff' },
  { id: 'indigo', label: 'Deep Indigo', hex: '#2563eb' },
  { id: 'emerald', label: 'Mint Slate', hex: '#10b981' },
  { id: 'amber', label: 'Warm Amber', hex: '#d97706' },
];

export const PRODUCT_AREAS = [
  {
    id: 'dock',
    index: '01',
    title: 'Application Dock',
    status: 'Implemented',
    summary:
      'A customizable, always-on-top launcher with running task tracking, grouping badges, reserved Windows appbar space, and transform icon effects.',
    repoDetail: 'Core launcher, task badges, edge placement, and 6 transform effects build from source.',
    icon: Dock,
  },
  {
    id: 'widgets',
    index: '02',
    title: 'Desktop Widgets',
    status: 'Partial',
    summary:
      'Compact dock-resident surfaces for everyday information and controls that activate lazily only when placed on the dock.',
    repoDetail: 'Analog/digital Clock implemented; Recycler, Email checker, and Weather are planned.',
    icon: PanelsTopLeft,
  },
  {
    id: 'insights',
    index: '03',
    title: 'System Insights',
    status: 'Partial',
    summary:
      'At-a-glance monitoring of processor, memory, and per-adapter network bandwidth directly inside the dock.',
    repoDetail: 'Live CPU, RAM, and Net meters (gauge & histogram) active; hover details planned.',
    icon: Activity,
  },
  {
    id: 'personalization',
    index: '04',
    title: 'Personalization',
    status: 'Implemented',
    summary:
      'A 9-tab settings window with live-apply appearance tokens, surface transparency, blur toggles, and instant search across settings.',
    repoDetail: 'Accent color, transparency, blur, and versioned JSON persistence active; theme packs planned.',
    icon: Palette,
  },
  {
    id: 'shortcuts',
    index: '05',
    title: 'Shortcuts & Controls',
    status: 'Partial',
    summary:
      'Convenient access to everyday desktop actions through global hotkeys, per-button click mapping, and a Windows tray menu.',
    repoDetail: 'Global activation hotkey, tray menu, and left/right click actions active; edge bump planned.',
    icon: Keyboard,
  },
];

export const SETTINGS_CATEGORIES = [
  { id: 'content', label: 'Content', note: 'Pinned apps, folders, and separators stored in versioned config.' },
  { id: 'modules', label: 'Modules', note: 'Lazy Clock, CPU, RAM, and Net meters — zero cost when absent.' },
  { id: 'position', label: 'Position', note: 'Bottom, Left, Right, or Top monitor edge with per-monitor DPI sizing.' },
  { id: 'behavior', label: 'Behavior', note: 'Global activation hotkey, reserved screen gap, and task grouping.' },
  { id: 'appearance', label: 'Appearance', note: 'Live accent token (--accent), backdrop blur, and surface opacity.' },
  { id: 'effects', label: 'Effects', note: 'Transform-family hover & launch effects: Magnify, Bounce, Squish, Fade, Spin, Glow.' },
  { id: 'tasks', label: 'Tasks', note: 'Running Windows applications enumerated cleanly via deryxen-platform.' },
  { id: 'general', label: 'General', note: 'Windows tray integration and auto-persisted JSON config.' },
  { id: 'about', label: 'About', note: 'Cargo workspace v0.1.0 · MIT License · Parity documentation.' },
];

export const STACK_LAYERS = [
  {
    layer: '01',
    crate: 'deryxen-core',
    kind: 'Pure Rust',
    detail:
      'Owns the versioned configuration model, JSON persistence, search index, and core logic with zero OS dependencies.',
  },
  {
    layer: '02',
    crate: 'deryxen-platform',
    kind: 'Windows API',
    detail:
      'Isolates Windows integration via the windows crate: program launching, window enumeration, shell folders, and appbar space.',
  },
  {
    layer: '03',
    crate: 'app/src-tauri',
    kind: 'Tauri 2 + TS/CSS',
    detail:
      'Renders the frameless transparent dock window, 9-tab settings experience, and system tray over typed IPC commands.',
  },
];

export const REPO_STATUS = [
  ['Project stage', 'Early development (v0.1.0)'],
  ['Target OS', 'Windows 10 / Windows 11 (x64)'],
  ['ARM64 Windows', 'Not built or tested'],
  ['Core & shell', 'Rust Cargo workspace + Tauri 2'],
  ['Frontend stack', 'TypeScript + CSS'],
  ['Implemented today', 'Working dock, task tracking, 9-tab settings, Clock/CPU/RAM/Net'],
  ['Distribution', 'Source build only — no public installer or signed release yet'],
  ['License', 'MIT'],
];
