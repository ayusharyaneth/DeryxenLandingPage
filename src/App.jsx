import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, Command, Dock,
  Monitor, PanelsTopLeft, Palette, Activity, Keyboard, Github, Menu, X,
  MousePointer2, Sparkles, Layers3, Sun, Moon, Laptop, GithubIcon
} from 'lucide-react';

const repoUrl = 'https://github.com/ayusharyaneth/Deryxen';
const features = [
  { number: '01', icon: Dock, title: 'Application dock', text: 'Keep the applications you use most within easy reach, arranged around the way you work.' },
  { number: '02', icon: PanelsTopLeft, title: 'Desktop widgets', text: 'Bring useful information and everyday controls into view without opening another window.' },
  { number: '03', icon: Activity, title: 'System insights', text: 'A clearer glance at system activity and resource usage, right where you need it.' },
  { number: '04', icon: Palette, title: 'Personalization', text: 'Shape the appearance of your workspace with a visual language that feels like yours.' },
  { number: '05', icon: Keyboard, title: 'Shortcuts & controls', text: 'Reach common actions through convenient, configurable interactions.' }
];
const principles = [
  ['01', 'Personal by design', 'A workspace that adapts to your preferences, not the other way around.'],
  ['02', 'Useful at a glance', 'Keep everyday actions and relevant information close, without adding noise.'],
  ['03', 'One cohesive experience', 'Dock, widgets, insights, and appearance designed to work together.']
];

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduce ? 0 : 0.65, delay, ease: [0.16, 1, 0.3, 1] }}>{children}</motion.div>;
}

function Brand({ footer = false }) {
  return <a className="brand" href="#top" aria-label="Deryxen home"><span className="brand-mark">D</span><span>Deryxen</span>{footer && <span className="brand-footer-note"> / Windows desktop</span>}</a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const reduce = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa');
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);
  const navLinks = [['Vision', '#vision'], ['Experience', '#experience'], ['Principles', '#principles']];

  return (
    <div className="site-shell" id="top">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            {navLinks.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          </nav>
          <div className="header-actions">
            <span className="stage-indicator"><span className="status-dot" /> Early development</span>
            <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button>
            <a className="github-link" href={repoUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
            <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <Reveal><div className="eyebrow"><span className="eyebrow-line"/> A more personal Windows desktop</div></Reveal>
            <Reveal delay={0.08}><h1>Shape your desktop.<br/><span>Your way.</span></h1></Reveal>
            <Reveal delay={0.16}><p className="hero-lede">A calmer, more considered space for the apps, information, and controls that make your desktop yours.</p></Reveal>
            <Reveal delay={0.24}><div className="hero-actions"><a className="button button-primary" href="#experience">Explore the vision <ArrowRight size={16}/></a><a className="text-link" href={repoUrl} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={15}/></a></div></Reveal>
            <Reveal delay={0.32}><div className="hero-meta"><span><span className="meta-dot"/> Designed for Windows</span><span className="meta-divider"/> <span>Built with Rust</span><span className="meta-divider"/> <span>In active development</span></div></Reveal>
          </div>
          <Reveal delay={0.2} className="hero-visual-wrap">
            <div className="hero-visual">
              <div className="visual-topbar"><div className="window-dots"><i/><i/><i/></div><span>DERYXEN / WORKSPACE</span><span className="visual-status"><span/> LOCAL CONCEPT</span></div>
              <div className="desktop-scene">
                <div className="scene-grid"/>
                <div className="scene-caption"><span>YOUR SPACE</span><span>01 — 05</span></div>
                <div className="scene-date"><span className="scene-day">MONDAY</span><strong>09<span>:</span>41</strong><span className="scene-sub">A clear start to the day.</span></div>
                <div className="scene-widget scene-widget-left"><span className="widget-label"><Activity size={12}/> SYSTEM</span><strong>Performance</strong><div className="meter"><span style={{width:'64%'}}/></div><div className="widget-foot"><span>CPU</span><b>24%</b></div><div className="meter"><span style={{width:'42%'}}/></div><div className="widget-foot"><span>MEMORY</span><b>42%</b></div></div>
                <div className="scene-widget scene-widget-right"><span className="widget-label"><Sparkles size={12}/> QUICK NOTE</span><strong>Stay in flow.</strong><span className="widget-sub">Keep the essentials close.</span></div>
                <div className="dock-preview"><div className="dock-app app-a"><Monitor size={17}/></div><div className="dock-app app-b"><Layers3 size={17}/></div><div className="dock-app app-c"><Command size={17}/></div><div className="dock-app app-d"><Palette size={17}/></div><div className="dock-separator"/><div className="dock-app app-e"><Activity size={17}/></div></div>
                <div className="scene-corner">CONCEPT INTERFACE<br/>NOT A PRODUCT SCREENSHOT</div>
              </div>
              <div className="visual-bottom"><span>FIG 01. / A WORKSPACE CONCEPT</span><span>DESIGN DIRECTION <ArrowUpRight size={12}/></span></div>
            </div>
          </Reveal>
        </section>

        <section className="notice-band section-wrap">
          <div className="notice-icon"><Laptop size={17}/></div>
          <div><strong>Early development</strong><p>Deryxen is being shaped. The interface above is a conceptual illustration, not a screenshot of a released application.</p></div>
          <span className="notice-code">STATUS / 00.1</span>
        </section>

        <section className="intro-section section-wrap" id="vision">
          <Reveal><div className="section-kicker">01 <span/> THE VISION</div></Reveal>
          <div className="intro-grid">
            <Reveal><h2>A desktop should feel like <em>your space.</em></h2></Reveal>
            <Reveal delay={0.12}><div className="intro-body"><p>Deryxen is a desktop customization project focused on bringing application access, glanceable information, system insights, and visual personalization into one unified Windows experience.</p><p>Instead of adding more to your screen, the goal is to make what matters easier to reach—and everything else feel a little less distracting.</p><a href="#principles" className="inline-link">What guides the design <ArrowDownRight size={16}/></a></div></Reveal>
          </div>
        </section>

        <section className="experience-section section-wrap" id="experience">
          <Reveal><div className="section-heading"><div><div className="section-kicker">02 <span/> THE EXPERIENCE</div><h2>Designed around your day.</h2></div><p>Five connected areas.<br/>One considered workspace.</p></div></Reveal>
          <div className="feature-grid">
            {features.map((feature, index) => { const Icon = feature.icon; return <Reveal key={feature.number} delay={index * 0.055} className={`feature-card ${index === 0 ? 'feature-card-wide' : ''}`}><div className="feature-card-top"><span>{feature.number} / 05</span><Icon size={19} strokeWidth={1.6}/></div><h3>{feature.title}</h3><p>{feature.text}</p><span className="feature-arrow"><ArrowUpRight size={15}/></span></Reveal>; })}
          </div>
          <p className="planned-note"><span/> These are planned areas of the product. Functionality and scope may evolve during development.</p>
        </section>

        <section className="principles-section section-wrap" id="principles">
          <Reveal><div className="section-kicker">03 <span/> DESIGN PRINCIPLES</div><h2>Simple ideas.<br/><em>Thoughtful details.</em></h2></Reveal>
          <div className="principle-list">{principles.map(([num,title,text],i)=><Reveal key={num} delay={i*.07} className="principle-row"><span className="principle-num">{num}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight size={16}/></Reveal>)}</div>
        </section>

        <section className="closing-section section-wrap">
          <Reveal><div className="closing-card"><div className="closing-orbit" aria-hidden="true"/><div className="section-kicker">04 <span/> FOLLOW THE PROJECT</div><h2>A more personal<br/><em>desktop starts here.</em></h2><p>Follow Deryxen as the idea takes shape. Development updates and future releases will be shared on GitHub.</p><div className="closing-actions"><a className="button button-primary" href={repoUrl} target="_blank" rel="noreferrer">Explore the repository <ArrowUpRight size={16}/></a><span><Github size={15}/> Open source project</span></div></div></Reveal>
          </section>
      </main>

      <footer className="site-footer section-wrap"><div className="footer-main"><Brand footer/><span className="footer-tagline">Shape your desktop. Your way.</span><a href="#top" className="back-top">Back to top <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Deryxen</span><span>Made with intention. <span className="footer-accent">✳</span></span><a href={repoUrl} target="_blank" rel="noreferrer">Source repository <ArrowUpRight size={12}/></a></div></footer>
    </div>
  );
}

export default App;