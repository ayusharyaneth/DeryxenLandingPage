import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, Download, Moon, Sun } from 'lucide-react';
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

export default function Header({
  theme,
  onToggleTheme,
  route,
  onNavigate,
  docsDrawerOpen = false,
  onToggleDocsDrawer,
  docsMenuBtnRef,
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const isDesktop = useDesktopFlag();
  const toggleBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 260, damping: 32, mass: 0.7 });
  const navMaxWidth = useTransform(smoothScroll, [0, 140], [1136, 820]);
  const navPadX = useTransform(smoothScroll, [0, 140], [0, 16]);
  const pillOpacity = useTransform(smoothScroll, [16, 110], [0, 1]);

  const currentView = route?.view || 'home';

  // Deterministic scroll-spy that handles nested sections (#experience/#capabilities)
  // on the home route and highlights About / Docs routes accurately.
  useEffect(() => {
    if (currentView === 'about') {
      setActive('/about');
      setIsScrolled(window.scrollY > 36);
      const onScrollSub = () => setIsScrolled(window.scrollY > 36);
      window.addEventListener('scroll', onScrollSub, { passive: true });
      return () => window.removeEventListener('scroll', onScrollSub);
    }

    if (currentView === 'docs') {
      setActive('/docs');
      setIsScrolled(window.scrollY > 36);
      const onScrollSub = () => setIsScrolled(window.scrollY > 36);
      window.addEventListener('scroll', onScrollSub, { passive: true });
      return () => window.removeEventListener('scroll', onScrollSub);
    }

    let rafId = 0;
    const anchorItems = NAV_ITEMS.filter((i) => !i.href.startsWith('/'));

    const updateFromScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 36);

      if (y < 140) {
        setActive(null);
        return;
      }

      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (atBottom && anchorItems.length > 0) {
        setActive(anchorItems[anchorItems.length - 1].href);
        return;
      }

      const threshold = 136;
      let current = null;
      for (const item of anchorItems) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= threshold) {
          current = item.href;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [currentView]);

  // Lock background scroll while mobile menu is open and restore focus when closed.
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const onKey = (e) => {
        if (e.key === 'Escape') setOpen(false);
      };
      const onResize = () => {
        if (window.innerWidth >= 900) setOpen(false);
      };

      window.addEventListener('keydown', onKey);
      window.addEventListener('resize', onResize);

      return () => {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        window.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', onResize);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
    return undefined;
  }, [open]);

  const handleNavClick = (e, href) => {
    setActive(href);
    setOpen(false);
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';

    if (href.startsWith('/')) {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(href);
      }
      return;
    }

    if (currentView !== 'home' && onNavigate) {
      e.preventDefault();
      onNavigate(`/${href}`);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerOffset = 84;
      const targetY = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', href);
      }
    }
  };

  const isDark = theme === 'dark';
  const showMobileDocsMenu = !isDesktop && currentView === 'docs' && Boolean(onToggleDocsDrawer);

  return (
    <motion.header
      className={`site-header${isScrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}${
        showMobileDocsMenu && docsDrawerOpen ? ' has-docs-drawer' : ''
      }`}
      initial={reduceMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: AUTH_EASE }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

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
          {showMobileDocsMenu && (
            <button
              ref={docsMenuBtnRef}
              type="button"
              className={`mobile-docs-menu-btn${docsDrawerOpen ? ' is-open' : ''}`}
              aria-expanded={docsDrawerOpen}
              aria-controls="doc-mobile-sidebar"
              aria-label={docsDrawerOpen ? 'Close documentation menu' : 'Open documentation menu'}
              onClick={onToggleDocsDrawer}
            >
              <span
                className={`mobile-docs-menu-icon${docsDrawerOpen ? ' is-open' : ''}`}
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </span>
            </button>
          )}
          <Brand onNavigate={onNavigate} />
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
                onClick={(e) => handleNavClick(e, item.href)}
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
            className="theme-btn nav-github-btn"
            href={DOC_LINKS.repository}
            target="_blank"
            rel="noreferrer"
            aria-label="View Deryxen on GitHub"
            title="View Deryxen on GitHub"
          >
            <GitHubMark size={15} />
          </a>

          <a
            className="cta-pill nav-cta"
            href="#download"
            onClick={(e) => handleNavClick(e, '#download')}
          >
            <Download size={13} aria-hidden="true" />
            <span>Download</span>
          </a>

          <button
            ref={toggleBtnRef}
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
            <motion.div
              id="mobile-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-label="Mobile navigation"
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
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    <span>{item.label}</span>
                    <span className="mobile-drawer-indicator" aria-hidden="true" />
                  </a>
                ))}
              </div>
              <div className="mobile-drawer-actions">
                <a
                  className="mobile-drawer-doc"
                  href={DOC_LINKS.repository}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <span>View Deryxen on GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  className="cta-pill mobile-drawer-cta"
                  href="#download"
                  onClick={(e) => handleNavClick(e, '#download')}
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </motion.header>
  );
}
