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
  changelog: `${REPOSITORY_URL}/blob/main/CHANGELOG.md`,
  contributing: `${REPOSITORY_URL}/blob/main/CONTRIBUTING.md`,
  license: `${REPOSITORY_URL}/blob/main/LICENSE`,
  security: `${REPOSITORY_URL}/blob/main/SECURITY.md`,
};

export const NAV = [
  { href: '#overview', label: 'Overview' },
  { href: '#idea', label: 'Philosophy' },
  { href: '#interface', label: 'Interface' },
  { href: '#areas', label: 'Areas' },
  { href: '#status', label: 'Status' },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'Personal by design',
    body: 'The workspace is meant to adapt to individual preferences rather than impose a single layout.',
  },
  {
    number: '02',
    title: 'Useful at a glance',
    body: 'Relevant information and common actions should stay easy to reach without breaking focus.',
  },
  {
    number: '03',
    title: 'Consistent experience',
    body: 'The separate parts of the desktop should read as one coherent system, not a collection of tools.',
  },
  {
    number: '04',
    title: 'Focused by default',
    body: 'Clarity comes first. Visual noise is treated as something to remove, not something to add.',
  },
];

export const AREAS = [
  {
    number: '01',
    title: 'Application dock',
    description: 'A configurable place for quick access to the applications you use most.',
    icon: Dock,
  },
  {
    number: '02',
    title: 'Desktop widgets',
    description: 'Compact, interactive surfaces for useful information and everyday controls.',
    icon: PanelsTopLeft,
  },
  {
    number: '03',
    title: 'System insights',
    description: 'An at-a-glance view of system activity and resource usage.',
    icon: Activity,
  },
  {
    number: '04',
    title: 'Personalization',
    description: 'Appearance and theme options that shape the workspace around your preferences.',
    icon: Palette,
  },
  {
    number: '05',
    title: 'Shortcuts & controls',
    description: 'Convenient access to common actions and everyday workflows.',
    icon: Keyboard,
  },
];

export const FACTS = [
  ['Project stage', 'Early development'],
  ['Target platform', 'Windows'],
  ['Language direction', 'Rust (intended)'],
  ['Application implementation', 'Not yet public'],
  ['Builds & releases', 'Not available'],
  ['UI framework', 'To be determined'],
  ['License', 'MIT'],
];

export const DOCK_APPS = [
  { id: 'files', name: 'Files', note: 'Project workspace', icon: Folder },
  { id: 'browser', name: 'Browser', note: 'Research and reference', icon: Globe },
  { id: 'code', name: 'Code', note: 'Daily development', icon: Code2 },
  { id: 'terminal', name: 'Terminal', note: 'Command workflows', icon: SquareTerminal },
  { id: 'music', name: 'Music', note: 'Background audio', icon: Music2 },
  { id: 'settings', name: 'Settings', note: 'Appearance and controls', icon: Settings2 },
];
