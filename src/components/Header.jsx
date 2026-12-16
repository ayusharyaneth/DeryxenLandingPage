import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { LINKS, NAV } from '../content';
import Brand from './Brand';
import GitHubMark from './GitHubMark';

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  const label = `Switch to ${isDark ? 'light' : 'dark'} theme`;

  return (
    <button
      className="icon-btn"
      type="button"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        onToggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }}
      aria-label={label}
      title={label}
    >
      {isDark ? <Sun size={15} strokeWidth={1.8} /> : <Moon size={15} strokeWidth={1.8} />}
    </button>
  );
}

export default function Header({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#philosophy');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const sections = NAV.map(({ href }) => document.querySelector(href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="header-shell">
        <Brand />

        <nav className="primary-nav" aria-label="Primary">
          {NAV.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={isActive ? 'true' : undefined}
              >
                {isActive && (
                  <motion.span
                    className="nav-pill"
                    layoutId={reduceMotion ? undefined : 'nav-pill'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span className="nav-link-text">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            className="header-docs-link"
            href={LINKS.readme}
            target="_blank"
            rel="noreferrer"
          >
            Docs
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            className="btn btn-primary btn-sm header-repo"
            href={LINKS.repository}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubMark size={13} />
            <span>GitHub</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <button
            className="icon-btn menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                className="nav-scrim"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setOpen(false)}
              />
              <motion.nav
                id="mobile-navigation"
                className="mobile-nav"
                aria-label="Mobile navigation"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="mobile-nav-link"
                    aria-current={active === item.href ? 'true' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <span>{item.label}</span>
                    <span className="mobile-nav-dot" aria-hidden="true" />
                  </a>
                ))}
                <div className="mobile-nav-foot">
                  <a
                    className="mobile-nav-secondary"
                    href={LINKS.readme}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    Documentation <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    className="mobile-nav-repo"
                    href={LINKS.repository}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <GitHubMark size={15} />
                    <span>Follow on GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
