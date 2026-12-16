import { DOC_LINKS, REPO_URL, SITE_URL } from './deryxen';

export const DOCS_CATEGORIES = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    articleIds: ['introduction', 'getting-started', 'installation-and-updates'],
  },
  {
    id: 'core-features',
    label: 'Core Features',
    articleIds: [
      'application-dock',
      'desktop-widgets',
      'system-insights',
      'personalization',
      'shortcuts-and-controls',
    ],
  },
  {
    id: 'configuration-reference',
    label: 'Reference & Support',
    articleIds: [
      'settings-and-preferences',
      'troubleshooting',
      'technical-reference',
      'development-status-and-faq',
    ],
  },
];

export const DOCS_ARTICLES = [
  {
    id: 'introduction',
    categoryId: 'getting-started',
    categoryLabel: 'Getting Started',
    title: 'Introduction to Deryxen',
    shortTitle: 'Introduction',
    status: 'Early Dev',
    description:
      'What Deryxen is, its Windows 11 design direction, verified capabilities, and how the workspace is organized.',
    relatedIds: ['getting-started', 'installation-and-updates', 'technical-reference'],
    sections: [
      {
        id: 'what-is-deryxen',
        heading: 'What is Deryxen?',
        paragraphs: [
          'Deryxen is an open-source Windows 11 desktop customization workspace built around one goal: bringing application launching, glanceable desktop widgets, live system insights, and appearance tuning into a cohesive, uncluttered interface.',
          'The project pairs a Rust workspace core and Windows platform integration layer with a lightweight TypeScript and CSS UI hosted inside a Tauri 2 desktop shell.',
        ],
        callout: {
          tone: 'info',
          title: 'Project status snapshot',
          body: 'Deryxen is in early development (Cargo workspace v0.1.0). Core dock launching, edge placement, 9-tab settings, live visual tokens, and versioned JSON persistence are active in source; additional modules and public Windows installers remain underway.',
        },
      },
      {
        id: 'key-areas',
        heading: 'Five connected product areas',
        paragraphs: [
          'Deryxen organizes its functionality into five focused domains rather than scattered standalone overlays:',
        ],
        table: {
          headers: ['Area', 'Purpose', 'Current Status'],
          rows: [
            ['Application Dock', 'Pinned app launchers, shell folders, running task tracking, and grouped indicators', 'Available'],
            ['Desktop Widgets', 'Compact inline dock modules (Clock implemented; Recycler, Email, Weather planned)', 'In Development'],
            ['System Insights', 'Lazy CPU load, RAM utilization, and per-adapter Net throughput gauges', 'In Development'],
            ['Personalization', '9-tab live Settings workspace with --accent color, opacity, backdrop blur, and reflections', 'Available'],
            ['Shortcuts & Controls', 'Global hotkeys, Windows system tray icon, click bindings, and planned edge triggers', 'In Development'],
          ],
        },
      },
      {
        id: 'next-steps',
        heading: 'Where to go next',
        paragraphs: [
          'Read System Requirements and First Launch in the Getting Started guide, review the Installation & Updates policy, or inspect Technical Reference to see how configuration state persists on Windows 11.',
        ],
      },
    ],
  },

  {
    id: 'getting-started',
    categoryId: 'getting-started',
    categoryLabel: 'Getting Started',
    title: 'Getting Started & Interface Overview',
    shortTitle: 'Getting Started',
    status: 'Available',
    description:
      'Windows 11 system requirements, first-launch workspace defaults, and navigating the Dock and Settings windows.',
    relatedIds: ['installation-and-updates', 'application-dock', 'settings-and-preferences'],
    sections: [
      {
        id: 'system-requirements',
        heading: 'System requirements',
        paragraphs: [
          'Deryxen targets Windows 11 desktop environments on both x86-64 and ARM64 CPU architectures, using Microsoft Edge WebView2 for rendering the dock surface and Settings interface.',
        ],
        table: {
          headers: ['Requirement', 'Verified Specification'],
          rows: [
            ['Operating System', 'Windows 11'],
            ['Architectures', 'x86-64 and ARM64 (official pre-built builds planned for both)'],
            ['WebView Runtime', 'Microsoft Edge WebView2 (included with Windows 11)'],
            ['Config Storage', 'Local JSON file at %APPDATA%\\Deryxen\\config.json'],
          ],
        },
      },
      {
        id: 'first-launch',
        heading: 'First launch & default layout',
        paragraphs: [
          'On initial launch, Deryxen opens its frameless always-on-top dock centered along the bottom edge of the primary monitor (`monitor: 0`, `edge: "bottom"`, `alignment: "center"`). If no configuration file exists yet, `deryxen-core` writes schema v2 defaults cleanly on startup.',
        ],
        list: [
          'Default resting icon size is 48px with 8px spacing and magnification enabled up to 72px.',
          'Surface defaults to dark appearance (`theme: "dark"`), `#4f8cff` accent color, 30% transparency, background blur, and icon reflections enabled.',
          'Inline Clock, CPU, and RAM modules activate cleanly inside the dock; disabled modules consume zero polling resources.',
          'A system tray icon (`general.showTrayIcon: true`) provides quick visibility and Settings access.',
        ],
      },
      {
        id: 'two-windows',
        heading: 'Understanding the two windows',
        paragraphs: [
          'Deryxen runs two distinct Tauri webview windows driven by a single Rust state backend:',
          'The **Dock window** is a frameless, transparent, skip-taskbar bar anchored to your chosen monitor edge. The **Settings window** is a standard window featuring fixed left tab navigation (`Content` through `About`), instant live previewing, and a `Ctrl+K` quick-search palette.',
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
    status: 'In Development',
    description:
      'Distribution through official pre-built Windows release packages, current release availability, updates, and clean uninstallation.',
    relatedIds: ['getting-started', 'troubleshooting', 'development-status-and-faq'],
    sections: [
      {
        id: 'distribution-policy',
        heading: 'Official pre-built release distribution',
        paragraphs: [
          'Deryxen is designed to be distributed strictly through official pre-built Windows release packages published on GitHub Releases—without requiring end users to open terminals or compile source code.',
        ],
        callout: {
          tone: 'warning',
          title: 'Current release availability: No public release available yet',
          body: 'As verified in the Deryxen GitHub Releases feed, no public pre-built Windows installer or packaged executable has been published yet. Pre-built packages for Windows 11 (x86-64 and ARM64) are upcoming.',
        },
      },
      {
        id: 'installing-release',
        heading: 'Installing an official release (once published)',
        paragraphs: [
          'When an official release becomes available on the Deryxen Download page or GitHub Releases:',
        ],
        list: [
          'Open the Deryxen Download section (`/#download`) or the official GitHub Releases page.',
          'Download the matching Windows 11 installer package for your CPU architecture (`x86-64` or `ARM64`).',
          'Run the graphical Windows installer and follow the on-screen setup prompts.',
          'Launch Deryxen from the Windows Start menu—no command-line steps or manual WebView2 configuration are normally needed on Windows 11.',
        ],
      },
      {
        id: 'updating-uninstalling',
        heading: 'Updating & uninstalling',
        paragraphs: [
          'An automatic in-app update check system is marked Planned. Once pre-built releases ship, updating will consist of running the newer official Windows installer over the existing installation while keeping `%APPDATA%\\Deryxen\\config.json` intact.',
          'To uninstall cleanly, remove Deryxen through Windows Settings -> Installed apps, and optionally delete `%APPDATA%\\Deryxen\\config.json` if you also want to erase saved preferences.',
        ],
        callout: {
          tone: 'info',
          title: 'Documentation status note',
          body: 'Exact installer filenames, checksum verification notes, and in-app update prompts are pending publication of the first official Windows release.',
        },
      },
    ],
  },

  {
    id: 'application-dock',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'Application Dock',
    shortTitle: 'Application Dock',
    status: 'Available',
    description:
      'Managing pinned applications, shell folders, URLs, separators, monitor edge positioning, and live window task tracking.',
    relatedIds: ['desktop-widgets', 'personalization', 'shortcuts-and-controls'],
    sections: [
      {
        id: 'dock-items',
        heading: 'Item types & pinned launchers',
        paragraphs: [
          'Every slot in the dock (`config.items`) is modeled in `deryxen-core::items` as a typed entry (`DockItem`) supporting four payload kinds:',
        ],
        table: {
          headers: ['Kind', 'What It Represents', 'Support Status'],
          rows: [
            ['App', 'Application executable path with optional launch arguments', 'Available'],
            ['Folder', 'Windows shell directory path (with optional menu or Explorer open mode)', 'Available'],
            ['URL', 'Web destination opened through the default handler', 'Available'],
            ['Separator', 'Visual divider line separating launcher groups', 'Available'],
            ['Module', 'Inline live dock widget (`clock`, `cpu`, `ram`, `net`)', 'Available'],
          ],
        },
      },
      {
        id: 'running-tasks',
        heading: 'Running task tracking & grouping',
        paragraphs: [
          'On Windows 11, `deryxen-platform` enumerates active open application windows (`list_tasks`) and matches them against pinned dock entries:',
        ],
        list: [
          '**Combine with pinned icons** (`tasks.combineWithPins`): A pinned app’s existing launcher icon indicates its active state instead of appending a duplicate task icon.',
          '**Group tasks** (`tasks.groupTasks`): Combines multiple open windows from the same application under one dock tile.',
          '**Group indicators** (`tasks.groupIndicator`): Choose `Counter`, `Badge`, `Stack`, or `None` to display open window count.',
          '**Prevent multiple instances** (`behavior.preventMultipleInstances`): Brings the already-running instance to the front instead of launching a second copy.',
        ],
      },
      {
        id: 'placement-appbar',
        heading: 'Edge placement & appbar reservation',
        paragraphs: [
          'The **Position** tab attaches the dock to `Bottom`, `Left`, `Right`, or `Top` on any monitor (`position.monitor`, 0-indexed), with alignment (`start`, `center`, `end`) and pixel edge offset (`-500` to `500` px).',
          'Enabling **Prevent window overlap** (`position.preventOverlap`) reserves Windows appbar desktop space cleanly—accepting a signed pixel gap (`reservedSpace`: `-200` to `500` px) so maximized windows stop short of the dock or tuck cleanly under its shadow.',
        ],
      },
      {
        id: 'dock-limitations',
        heading: 'Current gaps & planned dock features',
        paragraphs: [
          'To keep documentation accurate against current repository implementation, note these areas still under development or planned:',
        ],
        list: [
          '**Drag-and-drop pinning from Explorer**: Planned; currently items are edited via `config.json` or the Content tab removal controls.',
          '**Floating detached dock & Window Dodge**: `dockToEdge: false` and `autoHide: "dodge"` exist in the config schema, while full Windows runtime behavior remains In Development / Planned.',
          '**DWM live window thumbnails & Minimize-to-dock**: Planned; running task indicators currently render counter/badge markers rather than live window previews.',
          '**Notification area hosting**: Hosting Windows taskbar system-tray icons inside the dock is permanently Out of Scope.',
        ],
      },
    ],
  },

  {
    id: 'desktop-widgets',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'Desktop Widgets',
    shortTitle: 'Desktop Widgets',
    status: 'In Development',
    description:
      'Lazy inline dock modules built in Rust and WebView2, active Clock options, and planned desktop widget modules.',
    relatedIds: ['system-insights', 'application-dock', 'settings-and-preferences'],
    sections: [
      {
        id: 'lazy-activation',
        heading: 'Lazy activation architecture',
        paragraphs: [
          'Deryxen’s widgets run inline as dock modules rather than heavy standalone desktop background windows. `ModulesConfig::is_enabled` ensures that any widget disabled or absent from `config.items` triggers zero timers and zero OS polling loops.',
        ],
      },
      {
        id: 'clock-module',
        heading: 'Clock module (Available)',
        paragraphs: [
          'The Clock widget renders directly inside the dock bar and supports per-module customization in the **Modules** settings tab:',
        ],
        table: {
          headers: ['Option', 'Type / Values', 'Default'],
          rows: [
            ['clock.enabled', 'Boolean toggle', 'true'],
            ['clock.style', 'Analog face or Digital readout', 'digital'],
            ['clock.hour24', '24-hour vs 12-hour AM/PM clock', 'true'],
            ['clock.showSeconds', 'Include seconds in digital text or analog sweep', 'false'],
            ['clock.timezone', "IANA timezone string (e.g. 'Europe/Berlin') or 'system'", 'system'],
            ['clock.label', 'Optional short label for multi-timezone docks', 'empty'],
          ],
        },
        callout: {
          tone: 'info',
          title: 'Planned Clock features',
          body: 'Hourly chimes and speech announcements are planned and not yet available in the current Clock implementation.',
        },
      },
      {
        id: 'planned-widgets',
        heading: 'Planned widgets (Not yet available)',
        paragraphs: [
          'The following desktop widget concepts are documented in the roadmap and feature status matrix, and are **not yet implemented**:',
        ],
        list: [
          '**Recycler** (`Planned`): Recycle Bin item/full state indicator with drop-to-delete support.',
          '**Email Checker** (`Planned`): POP3/IMAP unread counter polling without OAuth lock-in.',
          '**Weather** (`Planned`): Current conditions and multi-day forecast module (provider undecided).',
        ],
      },
    ],
  },

  {
    id: 'system-insights',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'System Insights',
    shortTitle: 'System Insights',
    status: 'In Development',
    description:
      'Real-time CPU, RAM, and per-adapter Network telemetry meters powered by deryxen-platform.',
    relatedIds: ['desktop-widgets', 'settings-and-preferences', 'technical-reference'],
    sections: [
      {
        id: 'available-metrics',
        heading: 'Implemented system telemetry meters',
        paragraphs: [
          'System Insights metrics are collected in `crates/deryxen-platform/src/stats.rs` and surfaced to the frontend via the `get_stats` Tauri command only while those modules are enabled:',
        ],
        table: {
          headers: ['Metric Module', 'Visualization Styles', 'Capabilities & Defaults'],
          rows: [
            ['CPU Meter', 'Gauge or Histogram', 'Enabled by default (`histogram`); clicking launches Windows Task Manager (`open_task_manager`).'],
            ['RAM Meter', 'Gauge or Histogram', 'Enabled by default (`gauge`); reports live system memory utilization percentage.'],
            ['Net Meter', 'Gauge or Histogram', 'Disabled by default (`gauge`); reports live download/upload throughput with configurable refresh interval.'],
          ],
        },
      },
      {
        id: 'net-refresh',
        heading: 'Configuration & polling intervals',
        paragraphs: [
          'In the **Modules** tab, you can toggle `CPU`, `RAM`, or `Net` independently and switch any meter between a circular ring **Gauge** and a scrolling **Histogram**. The Net meter also exposes `net.updateIntervalMs`, clamped between `100 ms` and `5000 ms` (default `1000 ms`).',
        ],
      },
      {
        id: 'insights-limitations',
        heading: 'Known limitations',
        paragraphs: [
          'Per-process breakdown tooltips on CPU/RAM hover and per-adapter selector popouts on the Net meter are planned (`Planned`). Clicking the CPU meter invokes Task Manager on Windows.',
        ],
      },
    ],
  },

  {
    id: 'personalization',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'Personalization & Effects',
    shortTitle: 'Personalization',
    status: 'Available',
    description:
      'Customizing themes, --accent tokens, dock transparency, backdrop blur, icon sizing, reflections, and CSS transform effects.',
    relatedIds: ['application-dock', 'settings-and-preferences', 'technical-reference'],
    sections: [
      {
        id: 'appearance-options',
        heading: 'Appearance controls (Live Apply)',
        paragraphs: [
          'Deryxen uses a live-apply personalization model—every slider or toggle change writes immediately to your config and updates the dock CSS custom properties without requiring an OK or Apply button:',
        ],
        table: {
          headers: ['Control', 'Config Key', 'Range / Options & Default'],
          rows: [
            ['Theme', 'general.theme', '`dark`, `light`, or `system` (default `dark`)'],
            ['Accent color', 'general.accentColor', '6-digit hex `#rrggbb` (default `#4f8cff`)'],
            ['Icon size', 'dock.iconSize', '16–256 logical px (default `48`)'],
            ['Icon spacing', 'dock.iconSpacing', '1–64 px gap (default `8`)'],
            ['Magnification size', 'dock.magnificationSize', 'Up to 256 px >= iconSize (default `72`, span `2`)'],
            ['Running indicator', 'dock.indicatorStyle', '`dot`, `bar`, or `glow` (default `dot`)'],
            ['Surface transparency', 'dock.transparency', '0 (opaque) to 100 (invisible), default `30`'],
            ['Backdrop blur & shadow', 'dock.blur / iconDropShadow', 'Booleans (both `true` by default)'],
            ['Reflections', 'dock.reflections / reflectionSize', 'Boolean `true`, height `0–64 px` (default `12`)'],
          ],
        },
      },
      {
        id: 'transform-effects',
        heading: 'Transform effect slots',
        paragraphs: [
          'The **Effects** tab assigns transform animations across three interaction slots: `Mouseover`, `Launch`, and `Attention`, with a configurable `repetitionPauseMs` (`0–10000 ms`, default `600 ms`). Available transform effects are `Magnify`, `Bounce`, `Squish`, `Spin`, `Fade`, `Glow`, and `None`.',
        ],
      },
      {
        id: 'personalization-planned',
        heading: 'Planned visual capabilities',
        paragraphs: [
          'External community **Theme packs** (custom bitmap skins), sprite-sheet particle/water effects, and Normal/Ultra **power-saving throttles** are modelled or noted in settings help text, and remain `Planned`.',
        ],
      },
    ],
  },

  {
    id: 'shortcuts-and-controls',
    categoryId: 'core-features',
    categoryLabel: 'Core Features',
    title: 'Shortcuts & Controls',
    shortTitle: 'Shortcuts & Controls',
    status: 'In Development',
    description:
      'Verified keyboard shortcuts, mouse button bindings for running tasks, Windows tray integration, and planned activation triggers.',
    relatedIds: ['application-dock', 'settings-and-preferences', 'troubleshooting'],
    sections: [
      {
        id: 'keyboard-shortcuts',
        heading: 'Verified keyboard shortcuts',
        paragraphs: [
          'Deryxen registers configurable global hotkeys through Tauri’s `tauri-plugin-global-shortcut` alongside local shortcuts inside the Settings window:',
        ],
        table: {
          headers: ['Shortcut', 'Scope', 'Action & Config Field'],
          rows: [
            ['Ctrl+Space', 'Global (Windows)', 'Reveals or activates a hidden dock (`behavior.activationHotkey`)'],
            ['Ctrl+F11', 'Global (Windows)', 'Opens the Deryxen Settings window (`general.preferencesHotkey`)'],
            ['Ctrl+K', 'Settings window', 'Opens/focuses the instant settings search palette'],
            ['Arrow Up / Down / Enter', 'Settings search', 'Moves between matching settings rows and jumps straight to that control'],
            ['Escape', 'Settings search', 'Closes search palette and restores focus cleanly'],
          ],
        },
      },
      {
        id: 'pointer-controls',
        heading: 'Task click bindings & tray controls',
        paragraphs: [
          'Running task icons accept configurable actions under **Tasks -> Click actions** (`left`, `middle`, and `right`):',
        ],
        list: [
          '**Left click** (default `Front`): Brings the open window to the front or toggles focus (`Front`, `Minimize`, `Restore`, `Close`).',
          '**Middle click** (default `Close`): Configures quick window closing, focus, or window menu.',
          '**Right click** (default `Menu`): Opens the task action menu or closes the window.',
          '**System Tray**: When `general.showTrayIcon` is enabled, right-clicking Deryxen’s tray icon lets you toggle dock visibility or open Preferences.',
        ],
      },
      {
        id: 'controls-limitations',
        heading: 'In development & planned triggers',
        paragraphs: [
          'Hotkeys require a modifier prefix (`Ctrl`, `Alt`, `Shift`, or `Super`) followed by a key (`Ctrl+F11`). Screen **Corner bump**, **Edge bump**, and automatic **Full-screen detection** exclusion lists exist in `BehaviorConfig`, while edge-swipe and full-screen suppression remain `Planned`.',
        ],
      },
    ],
  },

  {
    id: 'settings-and-preferences',
    categoryId: 'configuration-reference',
    categoryLabel: 'Reference & Support',
    title: 'Settings & Preferences',
    shortTitle: 'Settings & Preferences',
    status: 'Available',
    description:
      'Complete breakdown of Deryxen’s 9-tab Settings architecture, live persistence model, search registry, and resetting to defaults.',
    relatedIds: ['personalization', 'technical-reference', 'troubleshooting'],
    sections: [
      {
        id: 'nine-tabs',
        heading: 'Nine configuration categories',
        paragraphs: [
          'Every setting in `deryxen-core::Config` maps cleanly to one of nine tabs in the Settings window:',
        ],
        table: {
          headers: ['Tab', 'Configured Domains', 'Status'],
          rows: [
            ['Content', 'Pinned apps, folders, URLs, separators, running apps toggle, tray icon', 'Available'],
            ['Modules', 'Clock, CPU, RAM, and Net meter activation and update interval', 'In Development'],
            ['Position', 'Screen edge, floating mode, monitor index, alignment, offset, reserved appbar space, Z-order', 'Available'],
            ['Behavior', 'Auto-hide mode/delay/animation, activation hotkey, folder menu behavior, lock items', 'In Development'],
            ['Appearance', 'Icon size/spacing, magnification, indicator style, labels, reflections, transparency, blur', 'Available'],
            ['Effects', 'Mouseover, launch, and attention transform slots plus repetition pause', 'Available'],
            ['Tasks', 'Running app grouping, badge/counter/stack indicator, left/middle/right click maps', 'Available'],
            ['General', 'Start with Windows, theme, accent color, animation speed, tray icon, preferences hotkey', 'Available'],
            ['About', 'Version (0.1.0), Windows target info, license, repository link, config file path', 'Available'],
          ],
        },
      },
      {
        id: 'persistence-reset',
        heading: 'Saving, clamping & resetting configuration',
        paragraphs: [
          'There are no OK or Cancel buttons: every UI adjustment immediately persists via `update_config` into `%APPDATA%\\Deryxen\\config.json`. Before writing, `Config::sanitize()` validates and clamps numeric bounds (`iconSize` 16–256, `iconSpacing` 1–64, `transparency` 0–100, `reservedSpace` -200–500, `accentColor` valid `#rrggbb`).',
          'Because there is not yet an in-UI "Reset all settings" button, deleting `%APPDATA%\\Deryxen\\config.json` while Deryxen is closed restores all defaults cleanly on next launch.',
        ],
      },
    ],
  },

  {
    id: 'troubleshooting',
    categoryId: 'configuration-reference',
    categoryLabel: 'Reference & Support',
    title: 'Troubleshooting',
    shortTitle: 'Troubleshooting',
    status: 'Documentation pending',
    description:
      'Structured diagnostics for launch issues, installer availability, window overlap, module polling, and reporting bugs accurately.',
    relatedIds: ['installation-and-updates', 'settings-and-preferences', 'development-status-and-faq'],
    sections: [
      {
        id: 'no-installer-yet',
        heading: 'Download button is unavailable / Coming Soon',
        paragraphs: [
          '1. **Problem**: Clicking Download navigates to the Download section showing "Coming Soon" rather than starting an `.exe` / `.msi` installer download.',
          '2. **Possible cause**: Deryxen is in early development and no official pre-built Windows installer release has been published on GitHub Releases yet.',
          '3. **Recommended solution**: Check the official GitHub Releases page (`https://github.com/ayusharyaneth/Deryxen/releases`) for when pre-built Windows 11 (`x86-64` / `ARM64`) installers are published.',
          '4. **If the problem persists**: Follow updates in the repository rather than installing unofficial third-party binaries.',
        ],
      },
      {
        id: 'app-does-not-launch',
        heading: 'Application fails to launch or dock window is invisible',
        paragraphs: [
          '1. **Problem**: After starting Deryxen on Windows 11, the dock bar does not appear or Settings fails to open.',
          '2. **Possible cause**: Microsoft Edge WebView2 runtime may be disabled/corrupted, a conflicting global shortcut is bound, or an older/malformed `config.json` placed the dock off-screen (`position.offset` or inactive monitor index).',
          '3. **Recommended solution**: Verify Microsoft Edge WebView2 Runtime is installed in Windows Installed apps, look for the Deryxen tray icon to open Preferences, or close Deryxen and remove `%APPDATA%\\Deryxen\\config.json` to regenerate clean defaults (`monitor: 0`, `edge: "bottom"`).',
          '4. **If the problem persists**: Capture your Windows 11 build number, CPU architecture (`x86-64` or `ARM64`), and steps to reproduce, then open a bug report on GitHub.',
        ],
      },
      {
        id: 'maximized-overlap',
        heading: 'Maximized windows overlap or hide behind the dock',
        paragraphs: [
          '1. **Problem**: Maximized applications either cover the dock or stop too far away from it.',
          '2. **Possible cause**: `position.preventOverlap` is disabled, `position.zOrder` is set to Normal/Bottom, or `position.reservedSpace` uses a negative pixel offset.',
          '3. **Recommended solution**: Open Settings -> **Position**, enable **Prevent window overlap**, confirm Z-order is **Always on top**, and set **Reserved space** to `0 px` or a small positive pixel value.',
          '4. **If the problem persists**: Check whether multi-monitor DPI scaling differs between displays (`monitor` index 0..7) and note full-screen exclusion rules remain planned.',
        ],
      },
      {
        id: 'config-value-reverts',
        heading: 'Accent color or slider setting reverts after edit',
        paragraphs: [
          '1. **Problem**: A manually edited accent hex or config number returns to its previous/default value.',
          '2. **Possible cause**: `deryxen-core::Config::sanitize()` automatically resets malformed `#rrggbb` hex strings to `#4f8cff` and clamps out-of-range numeric fields (such as `transparency > 100` or `iconSize < 16`).',
          '3. **Recommended solution**: Ensure accent colors use a 6-digit hex format (`#rrggbb`) and keep preferences hotkeys formatted as `Modifier+Key` (for example `Ctrl+F11`).',
          '4. **If the problem persists**: Validate JSON syntax inside `%APPDATA%\\Deryxen\\config.json` before saving manual edits.',
        ],
      },
      {
        id: 'reporting-bugs',
        heading: 'Reporting a bug or checking diagnostics',
        paragraphs: [
          '1. **Problem**: An unexpected crash, rendering glitch, or Win32 integration issue occurs that cannot be resolved via configuration.',
          '2. **Possible cause**: Windows runtime regressions (`tauri` / Win32 API interaction) since active development tracks Windows 11 releases continuously.',
          '3. **Recommended solution**: Open an issue at the Deryxen GitHub repository with your Windows 11 version, architecture (`x86-64` or `ARM64`), reproduction steps, and the contents of `%APPDATA%\\Deryxen\\config.json` (which contains only local dock preferences).',
          '4. **If the problem persists**: Check GitHub Issues for existing reports or open a private security report via `SECURITY.md` if the bug affects local privilege or safety.',
        ],
      },
    ],
  },

  {
    id: 'technical-reference',
    categoryId: 'configuration-reference',
    categoryLabel: 'Reference & Support',
    title: 'Technical Reference & Architecture',
    shortTitle: 'Technical Reference',
    status: 'Available',
    description:
      'Cargo workspace layout, crate dependency boundaries, Config v2 JSON schema, Tauri IPC commands, and Windows 11 integration.',
    relatedIds: ['settings-and-preferences', 'system-insights', 'development-status-and-faq'],
    sections: [
      {
        id: 'workspace-layout',
        heading: 'Cargo & frontend workspace structure',
        paragraphs: [
          'Deryxen isolates business logic cleanly from OS-specific Win32 calls and frontend presentation. `deryxen-core` contains zero platform-specific code so unit tests pass cleanly on any host OS, while `deryxen-platform` isolates `#[cfg(target_os = "windows")]` calls through the official `windows` crate.',
        ],
        codeBlock: {
          language: 'text',
          label: 'Workspace Layout',
          code: `Deryxen/
├── Cargo.toml               # Cargo workspace (v0.1.0, edition 2021, MIT)
├── crates/
│   ├── deryxen-core/        # Config schema v2, item models, search index (pure Rust)
│   └── deryxen-platform/    # Windows integration: tasks, stats, launcher, shell folders
└── app/
    ├── src/                 # Frontend: TypeScript + CSS (Dock & 9-tab Settings)
    └── src-tauri/           # Tauri 2 shell: windows, tray, global hotkeys, IPC handlers`,
        },
      },
      {
        id: 'config-schema',
        heading: 'Configuration schema v2 (%APPDATA%\\Deryxen\\config.json)',
        paragraphs: [
          'User preferences serialize to JSON with `CONFIG_VERSION = 2`. Unknown fields from future versions are safely preserved/ignored rather than breaking loads, and `Config::load` migrates older config schemas cleanly:',
        ],
        codeBlock: {
          language: 'json',
          label: 'config.json (verified defaults)',
          code: `{
  "version": 2,
  "general": {
    "startWithWindows": false,
    "theme": "dark",
    "accentColor": "#4f8cff",
    "animationSpeed": 1.0,
    "showTrayIcon": true,
    "preferencesHotkey": "Ctrl+F11"
  },
  "position": {
    "edge": "bottom",
    "dockToEdge": true,
    "monitor": 0,
    "alignment": "center",
    "offset": 0,
    "reservedSpace": 0,
    "preventOverlap": true,
    "zOrder": "alwaysontop"
  },
  "dock": {
    "iconSize": 48,
    "iconSpacing": 8,
    "magnification": true,
    "magnificationSize": 72,
    "transparency": 30,
    "blur": true,
    "reflections": true
  }
}`,
        },
      },
      {
        id: 'ipc-privacy',
        heading: 'Tauri 2 IPC boundary & privacy notes',
        paragraphs: [
          'The TypeScript UI communicates strictly with `app/src-tauri` through typed invoke commands (`get_config`, `update_config`, `search_settings`, `list_tasks`, `launch_item`, `activate_task`, `open_task_manager`, `get_stats`, `reorder_items`, `set_items`). No analytics, remote telemetry, or cloud sync runs inside the dock core—all configuration stays local on your Windows 11 machine.',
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
      'Milestone honesty, MIT License details, GitHub contribution paths, and answers to common questions about Deryxen.',
    relatedIds: ['introduction', 'installation-and-updates', 'technical-reference'],
    sections: [
      {
        id: 'project-status',
        heading: 'Development status & license',
        paragraphs: [
          'Deryxen is licensed under the **MIT License** and actively evolving in its `v0.1.0` Cargo workspace. Core dock launching, typed items, appearance tokens, 9-tab settings, search, and JSON persistence are implemented in source, while packaged GitHub Releases (`x86-64` and `ARM64`), DWM task thumbnails, and external widgets remain underway.',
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
          '**Which Windows versions does Deryxen target?** Windows 11 only, with upcoming pre-built release builds targeting both x86-64 and ARM64 CPU architectures.',
          '**Can I download and install Deryxen today?** Official pre-built Windows installers are upcoming and not yet published. Deryxen distributes via official releases rather than requiring users to compile source or run terminal commands.',
          '**Does Deryxen collect usage data or network telemetry?** No. `deryxen-core` persists settings purely in `%APPDATA%\\Deryxen\\config.json`, and disabled dock widgets do not run background timers.',
          '**Why use Rust + Tauri 2 instead of a heavyweight runtime?** Rust handles Win32 window enumeration, launching, and configuration integrity cleanly while Tauri 2 uses Windows 11’s built-in WebView2 so CSS handles glass transparency and transforms without bundling another browser.',
        ],
      },
    ],
  },
];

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
  return DOCS_ARTICLES.find((a) => a.id === slug) || null;
}
