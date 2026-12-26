import { DOC_LINKS, REPO_URL, SITE_URL } from './deryxen';

export const DOCS_CATEGORIES = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    description: 'Overview, Windows 11 requirements, and official release installation.',
    articleIds: ['introduction', 'getting-started', 'installation-and-updates'],
  },
  {
    id: 'core-features',
    label: 'Core Features',
    description: 'Memory Optimizer and Drive Cleaner guides for Windows 11 maintenance.',
    articleIds: ['memory-optimizer', 'drive-cleaner'],
  },
  {
    id: 'configuration-reference',
    label: 'Reference & Support',
    description: 'Troubleshooting, platform details, release status, and frequently asked questions.',
    articleIds: ['troubleshooting', 'technical-reference', 'development-status-and-faq'],
  },
];

export const DOCS_ARTICLES = [
  // =========================================================================
  // GETTING STARTED
  // =========================================================================
  {
    id: 'introduction',
    categoryId: 'getting-started',
    categoryLabel: 'Getting Started',
    title: 'Introduction to Deryxen',
    shortTitle: 'Introduction',
    status: 'Available',
    description:
      'Deryxen is a Windows 11 system optimization and maintenance application currently focused on two core tools: Memory Optimizer and Drive Cleaner.',
    relatedIds: ['getting-started', 'memory-optimizer', 'drive-cleaner'],
    sections: [
      {
        id: 'what-is-deryxen',
        heading: 'What is Deryxen?',
        paragraphs: [
          '**Deryxen** is a focused Windows 11 utility designed to help you keep your system tidy and responsive without bloated maintenance suites or distracting clutter. *Crafted for Seamless Efficiency.*',
          'The current product direction centers strictly on two practical capabilities: **Memory Optimizer** for monitoring and optimizing memory usage, and **Drive Cleaner** for scanning drives and cleaning unnecessary files.',
        ],
        callout: {
          tone: 'info',
          title: 'Project status snapshot',
          body: 'Target OS: **Windows 11** (`x86-64` and `ARM64`). Deryxen is distributed through official pre-built Windows packages via GitHub Releases. Public release installers are not yet published.',
        },
      },
      {
        id: 'key-areas',
        heading: 'Two focused core tools',
        paragraphs: [
          'Every workflow in Deryxen revolves around two straightforward maintenance tools built for daily Windows 11 use:',
        ],
        table: {
          headers: ['Tool', 'Purpose', 'Status'],
          rows: [
            ['Memory Optimizer', 'Monitor system memory usage and run on-demand memory optimization controls.', '**Available**'],
            ['Drive Cleaner', 'Scan drives to identify unnecessary files and perform controlled cleanup operations.', '**Available**'],
          ],
        },
      },
      {
        id: 'next-steps',
        heading: 'Where to go next',
        list: [
          'Review **Getting Started** for Windows 11 system requirements and how to navigate the application.',
          'Check **Installation & Updates** for the official GitHub Releases distribution policy.',
          'Explore **Memory Optimizer** and **Drive Cleaner** for focused guides on each available tool.',
        ],
      },
    ],
  },

  {
    id: 'getting-started',
    categoryId: 'getting-started',
    categoryLabel: 'Getting Started',
    title: 'Getting Started',
    shortTitle: 'Getting Started',
    status: 'Available',
    description:
      'Windows 11 platform requirements, CPU architecture targets, and getting oriented with Deryxen.',
    relatedIds: ['introduction', 'installation-and-updates', 'memory-optimizer'],
    sections: [
      {
        id: 'system-requirements',
        heading: 'System requirements',
        paragraphs: [
          'Deryxen is built exclusively for **Windows 11**. Older versions of Windows are not targeted or tested.',
        ],
        table: {
          headers: ['Requirement', 'Details'],
          rows: [
            ['Operating System', 'Windows 11 (only supported target)'],
            ['CPU Architectures', '`x86-64` and `ARM64`'],
            ['Distribution', 'Official pre-built Windows packages via GitHub Releases'],
            ['License', 'MIT Open Source'],
          ],
        },
      },
      {
        id: 'first-launch',
        heading: 'First launch overview',
        paragraphs: [
          'Once an official pre-built package is installed and opened, Deryxen presents a streamlined workspace organized around its two active tools:',
        ],
        list: [
          '**Memory Optimizer** — view memory usage and run optimization actions on demand.',
          '**Drive Cleaner** — scan drives, review identified unnecessary files, and run cleanup operations.',
        ],
      },
    ],
  },

  {
    id: 'installation-and-updates',
    categoryId: 'getting-started',
    categoryLabel: 'Getting Started',
    title: 'Installation & Updates',
    shortTitle: 'Installation & Updates',
    status: 'Early Dev',
    description:
      'How Deryxen packages will be distributed through official pre-built Windows 11 GitHub Releases.',
    relatedIds: ['getting-started', 'development-status-and-faq', 'troubleshooting'],
    sections: [
      {
        id: 'distribution-policy',
        heading: 'Official release distribution',
        paragraphs: [
          'Deryxen will be distributed exclusively through **official pre-built Windows 11 release packages** published on GitHub Releases (`github.com/ayusharyaneth/Deryxen/releases`).',
          'Terminal commands, package managers, and manual source-code compilation are not required or recommended for end users.',
        ],
        callout: {
          tone: 'warning',
          title: 'Current release availability: No public release available yet',
          body: 'Official pre-built Windows installers are not yet published. Check the **GitHub Releases** page or the **Changelog** page for updates when the first release package ships.',
        },
      },
      {
        id: 'installing-release',
        heading: 'Installing an official release',
        paragraphs: [
          'When official builds are published, select the package matching your Windows 11 CPU architecture (`x86-64` or `ARM64`):',
        ],
        list: [
          'Open `github.com/ayusharyaneth/Deryxen/releases` in your browser.',
          'Download the official pre-built Windows 11 installer matching your architecture.',
          'Run the installer and follow the standard Windows setup prompts.',
        ],
      },
      {
        id: 'updating-uninstalling',
        heading: 'Updating and uninstalling',
        paragraphs: [
          'Updates are obtained by downloading newer official packages from GitHub Releases. Standard Windows 11 **Installed apps** settings handle removal cleanly once an installer is released.',
        ],
      },
    ],
  },

  // =========================================================================
  // CORE FEATURES
  // =========================================================================
  {
    id: 'memory-optimizer',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'Memory Optimizer',
    shortTitle: 'Memory Optimizer',
    status: 'Available',
    description:
      'Monitor Windows 11 memory usage and run straightforward on-demand optimization actions from one focused view.',
    relatedIds: ['drive-cleaner', 'getting-started', 'troubleshooting'],
    sections: [
      {
        id: 'memory-overview',
        heading: 'Overview',
        paragraphs: [
          '**Memory Optimizer** is one of Deryxen’s two core features. It gives Windows 11 users a clear place to check system memory usage and trigger optimization actions when needed.',
          'The focus is clarity and direct user control—helping you review memory activity and run optimization without unnecessary clutter.',
        ],
      },
      {
        id: 'memory-workflow',
        heading: 'Workflow',
        list: [
          '**Monitor** — inspect current system memory usage inside a dedicated view.',
          '**Control** — run memory optimization on demand using straightforward controls.',
          '**Review** — keep track of memory optimization activity from the same workspace.',
        ],
      },
      {
        id: 'memory-scope',
        heading: 'Scope notes',
        paragraphs: [
          'Deryxen does not make guaranteed benchmark claims about fixed percentages or megabytes reclaimed, because actual results vary depending on your active Windows 11 apps and system workload.',
        ],
      },
    ],
  },

  {
    id: 'drive-cleaner',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'Drive Cleaner',
    shortTitle: 'Drive Cleaner',
    status: 'Available',
    description:
      'Scan your Windows 11 drives to identify unnecessary files and perform controlled cleanup operations.',
    relatedIds: ['memory-optimizer', 'getting-started', 'troubleshooting'],
    sections: [
      {
        id: 'cleaner-overview',
        heading: 'Overview',
        paragraphs: [
          '**Drive Cleaner** is Deryxen’s second core feature. It streamlines routine drive maintenance by guiding you through scanning for unnecessary files and cleaning them safely from a single interface.',
        ],
      },
      {
        id: 'cleaner-workflow',
        heading: 'Workflow',
        list: [
          '**Scan** — run a focused scan to locate unnecessary files on your drives.',
          '**Identify** — review storage information and flagged items before making changes.',
          '**Clean** — perform controlled cleanup operations directly from Drive Cleaner.',
        ],
      },
      {
        id: 'cleaner-scope',
        heading: 'Best practices',
        paragraphs: [
          'Always review what a scan identifies before confirming cleanup, and keep important personal files and active application data outside temporary locations.',
        ],
      },
    ],
  },

  // =========================================================================
  // REFERENCE & SUPPORT
  // =========================================================================
  {
    id: 'troubleshooting',
    categoryId: 'configuration-reference',
    categoryLabel: 'Reference & Support',
    title: 'Troubleshooting',
    shortTitle: 'Troubleshooting',
    status: 'Available',
    description:
      'Common questions about release availability, Windows 11 compatibility, and reporting issues on GitHub.',
    relatedIds: ['installation-and-updates', 'memory-optimizer', 'drive-cleaner'],
    sections: [
      {
        id: 'no-installer-yet',
        heading: 'No installer appears on GitHub Releases',
        paragraphs: [
          'Deryxen is currently in early development and has not published a public pre-built Windows 11 installer yet. Follow the **Changelog** page or watch `github.com/ayusharyaneth/Deryxen/releases` for the first official build.',
        ],
      },
      {
        id: 'windows-compatibility',
        heading: 'Windows version compatibility',
        paragraphs: [
          'Deryxen targets **Windows 11** (`x86-64` and `ARM64`) exclusively. Running on older Windows versions is not supported.',
        ],
      },
      {
        id: 'reporting-bugs',
        heading: 'Reporting issues',
        paragraphs: [
          'If you encounter an issue or want to share feedback, open an issue on `github.com/ayusharyaneth/Deryxen/issues` with your Windows 11 version, CPU architecture (`x86-64` or `ARM64`), and steps to reproduce.',
        ],
      },
    ],
  },

  {
    id: 'technical-reference',
    categoryId: 'configuration-reference',
    categoryLabel: 'Reference & Support',
    title: 'Platform & Project Reference',
    shortTitle: 'Platform Reference',
    status: 'Available',
    description:
      'Verified platform targets, licensing, distribution channels, and repository information for Deryxen.',
    relatedIds: ['introduction', 'installation-and-updates', 'development-status-and-faq'],
    sections: [
      {
        id: 'platform-profile',
        heading: 'Target platform profile',
        table: {
          headers: ['Attribute', 'Value'],
          rows: [
            ['Product Focus', 'Windows system optimization & maintenance'],
            ['Core Features', 'Memory Optimizer & Drive Cleaner'],
            ['Target OS', 'Windows 11'],
            ['CPU Architectures', '`x86-64` and `ARM64`'],
            ['Distribution', 'Official pre-built Windows packages (GitHub Releases)'],
            ['License', 'MIT Open Source'],
          ],
        },
      },
      {
        id: 'repo-note',
        heading: 'Repository synchronization note',
        paragraphs: [
          'The public GitHub repository (`github.com/ayusharyaneth/Deryxen`) is used for official release tracking and licensing. Documentation on this site stays aligned with the current two-tool direction (**Memory Optimizer** and **Drive Cleaner**).',
        ],
      },
    ],
  },

  {
    id: 'development-status-and-faq',
    categoryId: 'configuration-reference',
    categoryLabel: 'Reference & Support',
    title: 'Development Status & FAQ',
    shortTitle: 'Status & FAQ',
    status: 'Early Dev',
    description:
      'Release status, MIT License details, official links, and answers to common questions about Deryxen.',
    relatedIds: ['introduction', 'installation-and-updates', 'technical-reference'],
    sections: [
      {
        id: 'project-status',
        heading: 'Development status & links',
        paragraphs: [
          'Deryxen is licensed under the **MIT License**. Its two core features are **Memory Optimizer** and **Drive Cleaner**, while official pre-built Windows 11 release packages (`x86-64` and `ARM64`) are upcoming.',
        ],
        table: {
          headers: ['Resource', 'Destination'],
          rows: [
            ['Source Repository', 'github.com/ayusharyaneth/Deryxen'],
            ['Releases Feed', 'github.com/ayusharyaneth/Deryxen/releases (no public release yet)'],
            ['License', 'MIT License (LICENSE in repository)'],
            ['Official Website', 'deryxen.ayusharyan.in'],
          ],
        },
      },
      {
        id: 'faq',
        heading: 'Frequently asked questions',
        paragraphs: [
          '**What features does Deryxen currently include?** Deryxen currently provides two core features: **Memory Optimizer** and **Drive Cleaner**.',
          '**Which Windows versions does Deryxen target?** Windows 11 only, with official pre-built release builds targeting both `x86-64` and `ARM64` CPU architectures.',
          '**Can I download and install Deryxen today?** Official pre-built Windows 11 installers are not yet published. Check the **Download** section or **Changelog** page for updates when releases ship.',
          '**Do I need to use a terminal to install Deryxen?** No. Deryxen will be distributed through official pre-built Windows packages via GitHub Releases.',
        ],
      },
    ],
  },
];

// Graceful aliases for previously linked documentation slugs
const LEGACY_SLUG_ALIASES = {
  'application-dock': 'memory-optimizer',
  'desktop-widgets': 'memory-optimizer',
  'system-insights': 'memory-optimizer',
  personalization: 'drive-cleaner',
  'shortcuts-and-controls': 'getting-started',
  'settings-and-preferences': 'getting-started',
};

export const DOCS_EXTERNAL_LINKS = {
  repository: DOC_LINKS.repository,
  releases: DOC_LINKS.releases,
  license: DOC_LINKS.license,
  contributing: DOC_LINKS.contributing,
  security: DOC_LINKS.security,
  website: SITE_URL,
  repoRoot: REPO_URL,
};

export function findDocArticle(slug) {
  const resolvedSlug = LEGACY_SLUG_ALIASES[slug] || slug;
  return DOCS_ARTICLES.find((a) => a.id === resolvedSlug) || null;
}
