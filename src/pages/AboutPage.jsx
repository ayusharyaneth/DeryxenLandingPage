import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  History,
  Monitor,
  Package,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import AboutScopeSection from '../components/AboutScopeSection';
import GitHubMark from '../components/GitHubMark';
import { SectionReveal } from '../components/MotionPrimitives';
import { DOC_LINKS } from '../data/deryxen';

const PHILOSOPHY_ITEMS = [
  {
    num: '01',
    title: 'Focused scope',
    body: 'Instead of bundling unrelated utilities, Deryxen concentrates on two practical maintenance tasks: optimizing memory usage and cleaning unnecessary drive files.',
  },
  {
    num: '02',
    title: 'Clear controls',
    body: 'Actions are initiated directly by the user with readable workflows—monitor before optimizing, and scan before cleaning—without buried legacy dialogs.',
  },
  {
    num: '03',
    title: 'No exaggerated claims',
    body: 'Deryxen avoids fabricated speed benchmarks, artificial cleanup scores, or vague optimization promises. Actual results reflect your active Windows 11 system.',
  },
  {
    num: '04',
    title: 'Straightforward delivery',
    body: 'When public builds ship, Deryxen will distribute official pre-built Windows 11 packages via GitHub Releases—no terminal setup required.',
  },
];

const APPROACH_ITEMS = [
  {
    icon: Monitor,
    label: 'Platform Target',
    value: 'Windows 11 only',
    detail: 'Focused on modern Windows 11 behavior without splitting effort across older OS versions.',
  },
  {
    icon: ShieldCheck,
    label: 'Architecture Support',
    value: 'x86-64 & ARM64',
    detail: 'Release planning covers both mainstream x86-64 PCs and ARM64 Windows 11 devices.',
  },
  {
    icon: Package,
    label: 'Distribution Model',
    value: 'Official GitHub Releases',
    detail: 'Pre-built graphical Windows packages only—never asking users to compile source code.',
  },
  {
    icon: Scale,
    label: 'Licensing',
    value: 'MIT Open Source',
    detail: 'Public repository and release feed hosted transparently at github.com/ayusharyaneth/Deryxen.',
  },
];

const AVAILABLE_ITEMS = [
  'Memory Optimizer — memory usage monitoring, on-demand optimization, and clear controls',
  'Drive Cleaner — guided drive scanning, unnecessary file identification, and cleanup operations',
  'Windows 11 product direction targeting x86-64 and ARM64 architectures',
  'MIT-licensed project repository and updated product documentation',
];

const UPCOMING_ITEMS = [
  'Official pre-built Windows 11 installer packages (x86-64 and ARM64) on GitHub Releases',
  'First verified public release entry in the Deryxen Changelog',
  'Ongoing refinement and stability improvements across Memory Optimizer and Drive Cleaner',
];

const PROFILE_SPECS = [
  ['Target OS', 'Windows 11'],
  ['Architectures', 'x86-64 & ARM64'],
  ['Core Features', 'Memory Optimizer & Drive Cleaner'],
  ['Public Release', 'Coming soon (GitHub Releases)'],
];

export default function AboutPage({ onNavigate }) {
  const handleInternal = (e, to) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(to);
  };

  return (
    <div className="ab-page">
      {/* A. Minimal Hero harmonized with the landing page's sky-grid frame */}
      <section className="ab-hero-section" aria-labelledby="ab-hero-heading">
        <div className="container">
          <div className="ff-hero-frame ab-hero-frame">
            <div className="ff-sky-backdrop" aria-hidden="true" />
            <div className="ff-sky-grid" aria-hidden="true" />

            <div className="ab-hero-inner">
              <span className="ab-hero-kicker">About Deryxen</span>

              <h1 id="ab-hero-heading" className="ab-hero-title">
                Practical system maintenance for{' '}
                <span className="ff-title-accent ff-nowrap">Windows 11.</span>
              </h1>

              <p className="ab-hero-lead">
                Deryxen is a focused Windows 11 utility designed to keep everyday system upkeep
                straightforward—centered exclusively on <strong>Memory Optimizer</strong> and{' '}
                <strong>Drive Cleaner</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. The Idea Behind Deryxen (Asymmetric Editorial Split) */}
      <section className="ab-band ab-story-band" aria-labelledby="ab-idea-heading">
        <div className="container">
          <SectionReveal className="ab-story-grid">
            <div className="ab-story-anchor">
              <span className="ab-eyebrow">01 / The Idea Behind Deryxen</span>
              <h2 id="ab-idea-heading" className="ab-story-heading">
                Routine maintenance shouldn’t feel noisy or complicated.
              </h2>
              <blockquote className="ab-tagline-quote">
                “Crafted for Seamless Efficiency.”
              </blockquote>
            </div>

            <div className="ab-story-prose">
              <p>
                Many Windows system utilities try to do everything at once—layering pop-ups,
                overlapping dashboards, and exaggerated optimization scores over simple everyday
                tasks. Checking memory usage or clearing unnecessary drive files often ends up
                taking more effort than it should.
              </p>
              <p>
                Deryxen takes a quieter, more focused approach. By narrowing the product down to
                Memory Optimizer and Drive Cleaner, the interface stays predictable, readable, and
                built around actions you actually choose to run.
              </p>
              <p>
                No fake benchmarks, no filler utilities, and no unnecessary clutter—just clear
                tools intended for dependable Windows 11 upkeep.
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* C. Product Philosophy (Hairline 2x2 Editorial Grid) */}
      <section className="ab-band" aria-labelledby="ab-philosophy-heading">
        <div className="container">
          <SectionReveal className="ab-section-head">
            <div className="ab-head-left">
              <span className="ab-eyebrow">02 / Product Philosophy</span>
              <h2 id="ab-philosophy-heading" className="ab-section-title">
                Clarity and restraint over utility bloat.
              </h2>
            </div>
            <p className="ab-section-lead">
              Four practical principles guiding how Deryxen approaches Windows 11 system
              maintenance and software distribution.
            </p>
          </SectionReveal>

          <div className="ab-principles-grid">
            {PHILOSOPHY_ITEMS.map((item) => (
              <article key={item.num} className="ab-principle-cell">
                <div className="ab-principle-top">
                  <span className="ab-principle-num">{item.num}</span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Current Capabilities (Editorial 2-Row Ledger) */}
      <AboutScopeSection />

      {/* E. Technical Approach & Platform Direction */}
      <section className="ab-band" aria-labelledby="ab-approach-heading">
        <div className="container">
          <SectionReveal className="ab-section-head">
            <div className="ab-head-left">
              <span className="ab-eyebrow">04 / Technical Approach</span>
              <h2 id="ab-approach-heading" className="ab-section-title">
                Built specifically for modern Windows 11 systems.
              </h2>
            </div>
            <p className="ab-section-lead">
              Keeping the platform target narrow allows Deryxen to stay honest about compatibility,
              architecture support, and how packages are delivered.
            </p>
          </SectionReveal>

          <div className="ab-approach-grid">
            {APPROACH_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.label} className="ab-approach-cell">
                  <div className="ab-approach-head">
                    <span className="ab-scope-icon" aria-hidden="true">
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <div>
                      <span className="ab-approach-label">{item.label}</span>
                      <h3>{item.value}</h3>
                    </div>
                  </div>
                  <p>{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Development Status (Honest Release Overview) */}
      <section className="ab-band" aria-labelledby="ab-status-heading">
        <div className="container">
          <SectionReveal className="ab-section-head">
            <div className="ab-head-left">
              <span className="ab-eyebrow">05 / Current Status</span>
              <h2 id="ab-status-heading" className="ab-section-title">
                Focused product scope, preparing official releases.
              </h2>
            </div>
            <p className="ab-section-lead">
              Deryxen’s public installer packages are not yet published. Below is an honest summary
              of what is currently defined and what comes next.
            </p>
          </SectionReveal>

          <dl className="ab-profile-strip" aria-label="Target runtime profile">
            {PROFILE_SPECS.map(([label, value]) => (
              <div key={label} className="ab-profile-cell">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="ab-status-columns">
            <div className="ab-status-col">
              <div className="ab-status-col-head">
                <CheckCircle2 size={15} className="is-ready-icon" aria-hidden="true" />
                <h3>Currently Available</h3>
                <span className="ff-status-tag is-ready">Active</span>
              </div>
              <ul className="ab-status-list">
                {AVAILABLE_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ab-status-col">
              <div className="ab-status-col-head">
                <Clock3 size={15} className="is-partial-icon" aria-hidden="true" />
                <h3>Upcoming</h3>
                <span className="ff-status-tag is-partial">In Progress</span>
              </div>
              <ul className="ab-status-list">
                {UPCOMING_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* G. Minimal Closing Section */}
      <section className="ab-closing" aria-labelledby="ab-closing-heading">
        <div className="container">
          <div className="ab-closing-grid">
            <div className="ab-closing-copy">
              <span className="ab-eyebrow">Where Next</span>
              <h2 id="ab-closing-heading" className="ab-closing-title">
                Explore the tools, docs, and upcoming releases.
              </h2>
              <p>
                Return to the overview page to inspect the Memory Optimizer and Drive Cleaner
                workflows, read the documentation, or track future releases on GitHub.
              </p>
            </div>

            <nav className="ab-closing-nav" aria-label="Deryxen destinations">
              <a href="/" className="ab-closing-link" onClick={(e) => handleInternal(e, '/')}>
                <div>
                  <strong>Product Overview</strong>
                  <span>Memory Optimizer &amp; Drive Cleaner overview</span>
                </div>
                <ArrowLeft size={15} aria-hidden="true" />
              </a>

              <a
                href="/docs"
                className="ab-closing-link"
                onClick={(e) => handleInternal(e, '/docs')}
              >
                <div>
                  <strong>Documentation Hub</strong>
                  <span>Getting started, tool guides, and platform reference</span>
                </div>
                <BookOpen size={15} aria-hidden="true" />
              </a>

              <a
                href="/changelog"
                className="ab-closing-link"
                onClick={(e) => handleInternal(e, '/changelog')}
              >
                <div>
                  <strong>Changelog</strong>
                  <span>Verified release history as packages become available</span>
                </div>
                <History size={15} aria-hidden="true" />
              </a>

              <a
                href={DOC_LINKS.repository}
                className="ab-closing-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>GitHub Repository</strong>
                  <span>Releases feed, project status, and MIT License</span>
                </div>
                <span className="ab-closing-ext">
                  <GitHubMark size={14} />
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}
