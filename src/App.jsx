import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Activity, ArrowRight, ArrowUpRight, Code2, Dock, Keyboard, Layers3,
  Menu, Monitor, Moon, Palette, PanelsTopLeft, Sun, X,
} from 'lucide-react';

const REPOSITORY_URL = 'https://github.com/ayusharyaneth/Deryxen';
const README_URL = REPOSITORY_URL + '/blob/main/README.md#overview';
const CHANGELOG_URL = REPOSITORY_URL + '/blob/main/CHANGELOG.md';

const plannedAreas = [
  { number: '01', title: 'Application dock', description: 'A configurable place for quick access to the applications you use most.', icon: Dock },
  { number: '02', title: 'Desktop widgets', description: 'Compact, interactive surfaces for useful information and everyday controls.', icon: PanelsTopLeft },
  { number: '03', title: 'System insights', description: 'An at-a-glance view of system activity and resource usage.', icon: Activity },
  { number: '04', title: 'Personalization', description: 'Appearance and theme options that let the workspace reflect your preferences.', icon: Palette },
  { number: '05', title: 'Shortcuts & controls', description: 'Convenient access to common actions and everyday workflows.', icon: Keyboard },
];

const projectFacts = [
  ['Project stage', 'Early development'],
  ['Target platform', 'Windows'],
  ['Language direction', 'Rust (intended)'],
  ['Public application build', 'Not available'],
  ['Installer / release', 'Not published'],
  ['UI framework', 'To be determined'],
  ['License', 'MIT'],
];

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Deryxen home">
      <span className="brand-mark" aria-hidden="true">D</span>
      <span className="brand-name">Deryxen</span>
    </a>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  return (
    <button className="icon-button theme-toggle" type="button" onClick={onToggle}
      aria-label={'Switch to ' + (isDark ? 'light' : 'dark') + ' theme'}
      title={'Switch to ' + (isDark ? 'light' : 'dark') + ' theme'}>
      {isDark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
    </button>
  );
}

function ConceptWorkspace({ reduceMotion }) {
  return (
    <motion.div className="concept-wrap"
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}>
      <div className="concept-frame" role="img"
        aria-label="Concept illustration of the planned Deryxen workspace. It is not a screenshot of an existing application.">
        <div className="concept-frame-head">
          <span className="concept-brand"><span className="concept-mark">D</span> DERYXEN</span>
          <span className="concept-head-note">WORKSPACE STUDY <span> / </span> 01</span>
        </div>
        <div className="concept-desktop">
          <div className="concept-grid" aria-hidden="true" />
          <div className="concept-desktop-label">
            <span>DESKTOP ENVIRONMENT</span><span>ILLUSTRATIVE DIRECTION</span>
          </div>
          <div className="concept-content">
            <div className="concept-main-panel">
              <div className="concept-panel-top">
                <span className="concept-small-mark">D</span><span>APPLICATION DOCK</span><span className="concept-panel-index">01</span>
              </div>
              <div className="concept-dock-icons" aria-hidden="true">
                <span><Monitor size={17} /></span><span><Layers3 size={17} /></span>
                <span><Code2 size={17} /></span><span><Palette size={17} /></span>
                <span><PanelsTopLeft size={17} /></span>
              </div>
              <div className="concept-panel-caption">A considered home for frequently used apps.</div>
            </div>
            <div className="concept-side-stack">
              <div className="concept-side-panel">
                <div className="concept-panel-top"><Activity size={13} /><span>SYSTEM INSIGHTS</span><span className="concept-panel-index">03</span></div>
                <div className="concept-insight-lines" aria-hidden="true"><i /><i /><i /></div>
                <span className="concept-panel-caption">Activity at a glance</span>
              </div>
              <div className="concept-side-panel concept-side-panel-secondary">
                <div className="concept-panel-top"><PanelsTopLeft size={13} /><span>DESKTOP WIDGETS</span><span className="concept-panel-index">02</span></div>
                <div className="concept-widget-shapes" aria-hidden="true"><i /><i /><i /></div>
                <span className="concept-panel-caption">Information close at hand</span>
              </div>
            </div>
          </div>
          <div className="concept-desktop-bottom">
            <span>PERSONALIZATION</span><span>SHORTCUTS &amp; CONTROLS</span>
            <span>05 AREAS IN THE PROJECT DIRECTION</span>
          </div>
        </div>
        <div className="concept-frame-foot"><span>PRODUCT DIRECTION</span><span>NOT AN APPLICATION SCREENSHOT</span></div>
      </div>
      <div className="concept-aside"><span className="concept-aside-line" />A visual explanation of the idea—not a representation of released software.</div>
    </motion.div>
  );
}

function PlannedExperience() {
  return (
    <div className="experience-layout">
      <div className="experience-intro">
        <span className="section-index">02 <span /> THE PLANNED EXPERIENCE</span>
        <h2>Five connected parts.<br /><span>One considered space.</span></h2>
        <p>The project direction brings everyday desktop interactions into a more consistent workspace. These are planned capabilities, not features available in a public build.</p>
        <a className="text-link" href={README_URL} target="_blank" rel="noreferrer">Read the project overview <ArrowUpRight size={15} /></a>
      </div>
      <div className="planned-list">
        {plannedAreas.map(({ number, title, description, icon: Icon }) => (
          <article className="planned-row" key={number}>
            <span className="planned-number">{number}</span>
            <span className="planned-icon"><Icon size={18} strokeWidth={1.7} /></span>
            <div className="planned-copy"><h3>{title}</h3><p>{description}</p></div>
            <span className="planned-state">Planned</span>
          </article>
        ))}
      </div>
    </div>
  );
}

function DevelopmentStatus() {
  return (
    <section className="status-section" id="status" aria-labelledby="status-heading">
      <div className="section-index">03 <span /> DEVELOPMENT STATUS</div>
      <div className="status-layout">
        <div className="status-copy">
          <h2 id="status-heading">Documented in the open.<br /><span>Still taking shape.</span></h2>
          <p>Deryxen is at an early stage. The public repository currently documents the product direction and contribution guidance; the application implementation and release process have not yet been published.</p>
          <div className="status-actions">
            <a className="button button-primary" href={REPOSITORY_URL} target="_blank" rel="noreferrer">Follow development <ArrowUpRight size={16} /></a>
            <a className="text-link" href={CHANGELOG_URL} target="_blank" rel="noreferrer">Read changelog <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="status-panel">
          <div className="status-panel-head"><span>PROJECT RECORD</span><span className="status-panel-state"><i /> DOCUMENTED</span></div>
          <dl>
            {projectFacts.map(([label, value]) => (
              <div className="fact-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="status-panel-foot"><span>Source: public project repository</span>
            <a href={REPOSITORY_URL} target="_blank" rel="noreferrer" aria-label="Open Deryxen repository"><ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const reduceMotion = useReducedMotion();
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('deryxen-theme') === 'light' ? 'light' : 'dark'; }
    catch { return 'dark'; }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('theme-dark', theme === 'dark');
    root.classList.toggle('theme-light', theme === 'light');
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa');
    try { localStorage.setItem('deryxen-theme', theme); }
    catch { /* The page remains usable when storage is unavailable. */ }
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
            <a href="#overview" onClick={closeMenu}>Overview</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#status" onClick={closeMenu}>Development</a>
          </nav>
          <div className="header-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a className="header-repo" href={REPOSITORY_URL} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={14} /></a>
            <button className="icon-button menu-toggle" type="button" aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMenuOpen((open) => !open)}>
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="overview">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-rule" /> WINDOWS DESKTOP CUSTOMIZATION</div>
            <h1>Your desktop,<br /><span>on your terms.</span></h1>
            <p className="hero-description">Deryxen is a Windows desktop customization project exploring a more personal workspace—with an application dock, useful widgets and system insights designed to work together.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={REPOSITORY_URL} target="_blank" rel="noreferrer">Explore Deryxen <ArrowUpRight size={16} /></a>
              <a className="button button-secondary" href="#experience">See the planned experience <ArrowRight size={15} /></a>
            </div>
            <div className="hero-facts" aria-label="Project details">
              <span><Monitor size={14} /> Windows</span><i />
              <span><Code2 size={14} /> Rust direction</span><i />
              <span><Layers3 size={14} /> MIT license</span>
            </div>
          </div>
          <ConceptWorkspace reduceMotion={reduceMotion} />
        </section>

        <section className="availability-band section-wrap" aria-label="Availability notice">
          <span className="availability-mark"><Code2 size={17} /></span>
          <div className="availability-copy">
            <strong>Early development — no public build yet.</strong>
            <p>There is currently no downloadable application or installer. The published repository describes the project direction.</p>
          </div>
          <a href={README_URL} target="_blank" rel="noreferrer">Current project details <ArrowUpRight size={14} /></a>
        </section>

        <section className="overview-section section-wrap" aria-labelledby="overview-heading">
          <div className="section-index">01 <span /> THE IDEA</div>
          <div className="overview-content">
            <h2 id="overview-heading">Make the space you use every day <span>more useful.</span></h2>
            <div className="overview-description">
              <p>Your desktop is where apps, information and everyday actions meet. Deryxen’s goal is to bring those elements into one cohesive experience—easy to reach, straightforward to shape and focused by default.</p>
              <p>The project is being developed around clarity and practical customization, rather than adding visual noise to the desktop.</p>
            </div>
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience"><PlannedExperience /></section>

        <section className="workflow-section section-wrap" aria-labelledby="workflow-heading">
          <div className="workflow-heading">
            <div className="section-index">— <span /> THE INTENDED RHYTHM</div>
            <h2 id="workflow-heading">Less searching.<br /><span>More doing.</span></h2>
          </div>
          <div className="workflow-steps">
            <article className="workflow-step"><span className="workflow-number">01 / REACH</span><h3>Open what matters.</h3><p>Keep frequently used applications close through a configurable dock.</p></article>
            <article className="workflow-step"><span className="workflow-number">02 / GLANCE</span><h3>Keep context nearby.</h3><p>Use compact widgets and system insights to surface useful information.</p></article>
            <article className="workflow-step"><span className="workflow-number">03 / SHAPE</span><h3>Make it feel yours.</h3><p>Bring appearance options and everyday controls into one consistent direction.</p></article>
          </div>
          <p className="workflow-note">These describe the intended product experience, not currently available workflows.</p>
        </section>

        <div className="section-wrap"><DevelopmentStatus /></div>

        <section className="closing-section section-wrap">
          <div className="closing-rule" />
          <div className="closing-copy">
            <div className="section-index">04 <span /> FOLLOW THE PROJECT</div>
            <h2>A clearer desktop<br /><span>starts with an idea.</span></h2>
            <p>Follow the repository for project updates as Deryxen moves from concept towards implementation.</p>
            <a className="button button-primary" href={REPOSITORY_URL} target="_blank" rel="noreferrer">Follow Deryxen on GitHub <ArrowUpRight size={16} /></a>
          </div>
          <div className="closing-side" aria-hidden="true">
            <div className="closing-monogram">D<span> / </span>01</div>
            <div className="closing-side-line" />
            <span>SHAPE YOUR DESKTOP.<br />YOUR WAY.</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner section-wrap">
          <div className="footer-main"><Brand /><span className="footer-tagline">A more personal Windows desktop.</span></div>
          <div className="footer-links">
            <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a>
            <a href={CHANGELOG_URL} target="_blank" rel="noreferrer">Changelog <ArrowUpRight size={13} /></a>
            <a href={REPOSITORY_URL + '/blob/main/LICENSE'} target="_blank" rel="noreferrer">MIT License <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Deryxen</span><span>Early development · Windows</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </div>
  );
}
