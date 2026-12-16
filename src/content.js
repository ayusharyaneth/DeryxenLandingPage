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
  testing: `${REPOSITORY_URL}/blob/main/docs/testing.md`,
  changelog: `${REPOSITORY_URL}/blob/main/CHANGELOG.md`,
  contributing: `${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`,
  license: `${REPOSITORY_URL}/blob/main/LICENSE`,
  security: `${REPOSITORY_URL}/blob/main/SECURITY.md`,
};

export const NAV = [
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#interface', label: 'Interface' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#faq', label: 'FAQ' },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Personal by design',
    body: 'Every change in the 9-tab settings workspace applies live and persists to versioned JSON — adapting to your workflow rather than locking you into defaults.',
  },
  {
    number: '02',
    title: 'Zero idle module cost',
    body: 'Lazy dock modules only spawn polling when placed on the dock, keeping Clock, CPU, RAM, and Net bandwidth metrics efficient.',
  },
  {
    number: '03',
    title: 'Separated Rust core',
    body: 'Pure domain logic (deryxen-core) and isolated Windows OS calls (deryxen-platform) keep core behavior unit-testable outside Windows.',
  },
  {
    number: '04',
    title: 'Focused by default',
    body: 'Frameless transparency, per-monitor DPI sizing, and reserved Windows appbar space keep maximized windows clear and visual clutter minimal.',
  },
];

export const AREAS = [
  {
    number: '01',
    title: 'Application dock & launcher',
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
      'Lazy modules that activate only when docked: analog/digital Clock, CPU, RAM, and Net meters (Recycler, Email, and Weather planned).',
    state: 'Partial',
    detail: 'Lazy activation · zero cost when absent',
    icon: PanelsTopLeft,
  },
  {
    number: '03',
    title: 'System insights',
    description:
      'Live processor, memory, and per-adapter bandwidth meters with direct click-through to Windows Task Manager.',
    state: 'Partial',
    detail: 'Live CPU · RAM · Net bandwidth',
    icon: Activity,
  },
  {
    number: '04',
    title: '9-tab live settings & search',
    description:
      'Dedicated settings window with left navigation, instant search palette across all tabs, and live-apply versioned JSON persistence.',
    state: 'Working',
    detail: '9 tabs · instant search palette',
    icon: Palette,
  },
  {
    number: '05',
    title: 'Shortcuts & Windows controls',
    description:
      'Global activation hotkey, Windows tray menu, and per-monitor DPI sizing — with edge-bump and full-screen detection planned.',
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
  { id: 'bounce', label: 'Bounce', note: 'Spring pulse on hover' },
  { id: 'glow', label: 'Glow', note: 'Accent halo focus' },
  { id: 'spin', label: 'Spin', note: 'Subtle rotation cue' },
];

export const CRATES = [
  {
    layer: '01',
    name: 'deryxen-core',
    role: 'Pure Rust · OS-independent',
    summary:
      'Owns the versioned config schema, JSON persistence, settings search index, and feature logic with zero platform dependencies so unit tests run on any OS.',
  },
  {
    layer: '02',
    name: 'deryxen-platform',
    role: 'Windows OS integration',
    summary:
      'Isolates Windows APIs via the windows crate: process launching, window enumeration, shell folders, per-monitor DPI sizing, and appbar reserved space.',
  },
  {
    layer: '03',
    name: 'app/src-tauri',
    role: 'Tauri 2 + TypeScript / CSS',
    summary:
      'Renders the frameless transparent dock window, 9-tab live settings pane, and search palette over typed IPC commands with zero business logic in the UI.',
  },
];

export const FAQS = [
  {
    q: 'Is there a Windows installer or executable I can download?',
    a: 'Not yet. Deryxen is in early development (v0.1.0). The application builds from source on Windows 10/11 x64 using Cargo and the MSVC toolchain, and a signed public installer is still ahead.',
  },
  {
    q: 'What actually works today in the repository?',
    a: 'The working dock includes application launching, running task tracking with grouping counters, 9-tab live-apply settings with instant search, persistent versioned JSON config, transform icon effects, and initial Clock, CPU, RAM, and Net modules.',
  },
  {
    q: 'Why does Deryxen use Rust with Tauri 2?',
    a: 'Rust (deryxen-core and deryxen-platform) handles state, persistence, and native Windows integrations reliably, while Tauri 2 with TypeScript and CSS enables crisp typography, per-pixel transparency, and responsive UI surfaces.',
  },
  {
    q: 'Which Windows versions and architectures are supported?',
    a: 'Deryxen targets Windows 10 and Windows 11 on x64 (relying on WebView2, which is standard on Windows 10/11). ARM64 is not built or tested, and macOS/Linux builds are only used for UI/core unit testing.',
  },
  {
    q: 'Where can I check what is implemented versus planned?',
    a: 'The parity matrix in the GitHub repository (docs/parity-matrix.md) documents every capability honestly as Done, Partial, Planned, or Out of scope.',
  },
];
