import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { DOC_LINKS, NAV_ITEMS } from '../data/deryxen';
import Brand from './Brand';
import GitHubMark from './GitHubMark';
import { AUTH_EASE } from './MotionPrimitives';

function useDesktopFlag() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 900 : true,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#experience');
  const [isScrolled, setIsScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const isDesktop = useDesktopFlag();

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 260, damping: 32, mass: 0.7 });
  const navMaxWidth = useTransform(smoothScroll, [0, 140], [1136, 800]);
  const navPadX = useTransform(smoothScroll, [0, 140], [0, 16]);
  const pillOpacity = useTransform(smoothScroll, [16, 110], [0, 1]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const targets = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(Boolean);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const topEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (topEntry) setActive(`#${topEntry.target.id}`);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.2, 0.5] },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const isDark = theme === 'dark';

  return (
    <motion.header
      className={`site-header${isScrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: AUTH_EASE }}
    >
      <motion.nav
        className="nav-shell"
        aria-label="Primary navigation"
        style={
          isDesktop && !reduceMotion
            ? { maxWidth: navMaxWidth, paddingLeft: navPadX, paddingRight: navPadX }
            : undefined
        }
      >
        <motion.div
          className="nav-glass-backdrop"
          aria-hidden="true"
          style={
            isDesktop && !reduceMotion
              ? { opacity: pillOpacity }
              : { opacity: isScrolled || open ? 1 : 0 }
          }
        />

        <div className="nav-left">
          <Brand />
        </div>

        <div className="nav-links">
          {NAV_ITEMS.map((item) => {
            const isCurrent = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={isCurrent ? 'true' : undefined}
              >
                <span>{item.label}</span>
                {isCurrent && (
                  <motion.span
                    className="nav-active-dot"
                    layoutId={reduceMotion ? undefined : 'nav-active-dot'}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="nav-right">
          <button
            className="theme-btn"
            type="button"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              onToggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
          >
            {isDark ? <Sun size={15} strokeWidth={1.8} /> : <Moon size={15} strokeWidth={1.8} />}
          </button>

          <a
            className="cta-pill nav-cta"
            href={DOC_LINKS.repository}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubMark size={13} />
            <span>View Source</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`hamburger-lines${open ? ' is-open' : ''}`} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                className="mobile-scrim"
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setOpen(false)}
              />
              <motion.div
                id="mobile-drawer"
                className="mobile-drawer"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: AUTH_EASE }}
              >
                <div className="mobile-drawer-links">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="mobile-drawer-link"
                      aria-current={active === item.href ? 'true' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span className="mobile-drawer-indicator" aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <div className="mobile-drawer-actions">
                  <a
                    className="mobile-drawer-doc"
                    href={DOC_LINKS.build}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <span>Build documentation</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a
                    className="cta-pill mobile-drawer-cta"
                    href={DOC_LINKS.repository}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                  >
                    <GitHubMark size={14} />
                    <span>View Deryxen on GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>
    </motion.header>
  );
}
