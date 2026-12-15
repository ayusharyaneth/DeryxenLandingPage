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

export const REPOSITORY_URL = 'https://github.com/ayusharyaneth/Deryxen';

export const LINKS = {
  repository: REPOSITORY_URL,
  readme: `${REPOSITORY_URL}/blob/main/README.md`,
  architecture: `${REPOSITORY_URL}/blob/main/docs/architecture.md`,
  parity: `${REPOSITORY_URL}/blob/main/docs/parity-matrix.md`,
  build: `${REPOSITORY_URL}/blob/main/docs/build.md`,
  changelog: `${REPOSITORY_URL}/blob/main/CHANGELOG.md`,
  contributing: `${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`,
  license: `${REPOSITORY_URL}/blob/main/LICENSE`,
  security: `${REPOSITORY_URL}/blob/main/SECURITY.md`,
};

export const NAV = [
  { href: '#overview', label: 'Overview' },
  { href: '#idea', label: 'Philosophy' },
  { href: '#interface', label: 'Interface' },
  { href: '#areas', label: 'Capabilities' },
  { href: '#status', label: 'Status' },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Personal by design',
    body: 'Every change in the 9-tab settings workspace applies live and persists to versioned JSON — adapting to your layout rather than locking you into defaults.',
  },
  {
    number: '02',
    title: 'Useful at a glance',
    body: 'Lazy dock modules only activate when placed on the dock, keeping Clock, CPU, RAM, and Net insights within reach with zero idle overhead.',
  },
  {
    number: '03',
    title: 'Consistent architecture',
    body: 'A pure Rust core (deryxen-core) and isolated Windows integration crate (deryxen-platform) drive one cohesive Tauri 2 interface.',
  },
  {
    number: '04',
    title: 'Focused by default',
    body: 'Clarity comes first. Frameless transparency, per-monitor DPI awareness, and reserved screen space keep the desktop calm.',
  },
];

export const AREAS = [
  {
    number: '01',
    title: 'Application dock',
    description:
      'Frameless, always-on-top dock with app launcher, running task grouping, reserved screen space, and transform icon effects.',
    state: 'Working',
    detail: 'deryxen-core · app/src/dock',
    icon: Dock,
  },
  {
    number: '02',
    title: 'Dock-resident modules',
    description:
      'Lazy modules that activate only when present on the dock: analog/digital Clock, CPU, RAM, and Net meters (Recycler, Email, and Weather planned).',
    state: 'Partial',
    detail: 'Lazy activation · zero cost when absent',
    icon: PanelsTopLeft,
  },
  {
    number: '03',
    title: 'System insights',
    description:
      'Live processor, memory, and per-adapter bandwidth meters with Task Manager click-through on Windows.',
    state: 'Partial',
    detail: 'Live CPU · RAM · Net bandwidth',
    icon: Activity,
  },
  {
    number: '04',
    title: 'Settings & personalization',
    description:
      '9-tab settings workspace with instant search palette, live-apply accent/transparency controls, and versioned JSON persistence.',
    state: 'Working',
    detail: '9 tabs · instant search palette',
    icon: Palette,
  },
  {
    number: '05',
    title: 'Shortcuts & Windows controls',
    description:
      'Global activation hotkey, system tray controls, and per-monitor DPI sizing, with edge-bump and full-screen detection planned.',
    state: 'Partial',
    detail: 'Hotkey + tray · edge activation planned',
    icon: Keyboard,
  },
];

export const FACTS = [
  ['Project stage', 'Early development (v0.1.0)'],
  ['Target platform', 'Windows 10/11 (x64)'],
  ['Core language', 'Rust (Cargo workspace)'],
  ['UI shell', 'Tauri 2 + TypeScript / CSS'],
  ['Dock & settings', 'Working from source'],
  ['Public installer', 'Not yet released (source build)'],
  ['License', 'MIT'],
];

export const DOCK_APPS = [
  { id: 'files', name: 'Files', note: 'Shell folders & launcher', icon: Folder },
  { id: 'browser', name: 'Browser', note: 'Pinned web workspace', icon: Globe },
  { id: 'code', name: 'Code', note: 'Daily development', icon: Code2 },
  { id: 'terminal', name: 'Terminal', note: 'Cargo & shell workflows', icon: SquareTerminal },
  { id: 'music', name: 'Music', note: 'Background audio', icon: Music2 },
  { id: 'settings', name: 'Settings', note: '9-tab live workspace', icon: Settings2 },
];

export const SETTINGS_TABS = [
  'Content',
  'Modules',
  'Position',
  'Behavior',
  'Appearance',
  'Effects',
  'Tasks',
  'General',
  'About',
];

export const DOCK_EFFECTS = [
  { id: 'magnify', label: 'Magnify', note: 'Scale lift on hover' },
  { id: 'bounce', label: 'Bounce', note: 'Spring pulse on launch' },
  { id: 'glow', label: 'Glow', note: 'Accent halo focus' },
  { id: 'spin', label: 'Spin', note: 'Subtle rotation cue' },
];
