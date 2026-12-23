import { Cpu, HardDrive } from 'lucide-react';

export const REPO_URL = 'https://github.com/ayusharyaneth/Deryxen';
export const SITE_URL = 'https://deryxen.ayusharyan.in/';

// Verified pre-built Windows release metadata; set when an official release asset is published.
export const OFFICIAL_RELEASE = null;

export const DOC_LINKS = {
  repository: REPO_URL,
  releases: `${REPO_URL}/releases`,
  readme: `${REPO_URL}/blob/main/README.md`,
  architecture: `${REPO_URL}/blob/main/docs/architecture.md`,
  build: `${REPO_URL}/blob/main/docs/build.md`,
  testing: `${REPO_URL}/blob/main/docs/testing.md`,
  changelog: `${REPO_URL}/blob/main/CHANGELOG.md`,
  contributing: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
  license: `${REPO_URL}/blob/main/LICENSE`,
  security: `${REPO_URL}/blob/main/SECURITY.md`,
};

export const NAV_ITEMS = [
  { href: '#experience', label: 'Experience', kind: 'anchor' },
  { href: '#capabilities', label: 'Capabilities', kind: 'anchor' },
  { href: '/about', label: 'About', kind: 'route' },
  { href: '/docs', label: 'Docs', kind: 'route' },
  { href: '/changelog', label: 'Changelog', kind: 'route' },
];

export const CORE_FEATURES = [
  {
    id: 'memory-optimizer',
    index: '01',
    title: 'Memory Optimizer',
    status: 'Available',
    subtitle: 'System memory maintenance',
    summary:
      'Monitor system memory usage and run straightforward optimization actions to keep your Windows 11 environment responsive during daily work.',
    highlights: [
      'Memory usage monitoring',
      'On-demand memory optimization',
      'Clear optimization controls',
      'Dedicated activity overview',
    ],
    icon: Cpu,
  },
  {
    id: 'drive-cleaner',
    index: '02',
    title: 'Drive Cleaner',
    status: 'Available',
    subtitle: 'Drive storage maintenance',
    summary:
      'Scan your drives to identify unnecessary files and carry out focused cleanup operations without sifting through nested system folders.',
    highlights: [
      'Guided drive scanning',
      'Identification of unnecessary files',
      'Controlled cleanup operations',
      'Clear storage overview',
    ],
    icon: HardDrive,
  },
];

export const EXPERIENCE_WORKFLOWS = [
  {
    id: 'memory-optimizer',
    num: '01',
    tabLabel: 'Memory Optimizer',
    title: 'Inspect usage, then optimize with intent.',
    summary:
      'Memory Optimizer gives Windows users a focused place to check memory usage and run practical optimization actions without background clutter.',
    meta: 'Core Tool · Memory Maintenance',
    icon: Cpu,
    stages: [
      {
        step: '01',
        label: 'Monitor',
        detail: 'Check current system memory usage inside a clear, dedicated view.',
      },
      {
        step: '02',
        label: 'Control',
        detail: 'Trigger optimization on demand using straightforward controls.',
      },
      {
        step: '03',
        label: 'Review',
        detail: 'Follow optimization activity from one consistent workspace.',
      },
    ],
    specs: [
      ['Primary role', 'Memory monitoring & optimization'],
      ['Target platform', 'Windows 11 (x86-64 & ARM64)'],
      ['Availability', 'Core feature currently available'],
    ],
  },
  {
    id: 'drive-cleaner',
    num: '02',
    tabLabel: 'Drive Cleaner',
    title: 'Scan drives cleanly before removing files.',
    summary:
      'Drive Cleaner streamlines routine drive upkeep—helping you scan for unnecessary files and review storage cleanup in one straightforward flow.',
    meta: 'Core Tool · Storage Maintenance',
    icon: HardDrive,
    stages: [
      {
        step: '01',
        label: 'Scan',
        detail: 'Run a focused drive scan to locate unnecessary files.',
      },
      {
        step: '02',
        label: 'Identify',
        detail: 'Review storage information and unneeded items before cleanup.',
      },
      {
        step: '03',
        label: 'Clean',
        detail: 'Execute cleanup operations directly from a single utility.',
      },
    ],
    specs: [
      ['Primary role', 'Drive scanning & file cleanup'],
      ['Target platform', 'Windows 11 (x86-64 & ARM64)'],
      ['Availability', 'Core feature currently available'],
    ],
  },
];
