import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUp,
  BookOpen,
  ChevronUp,
  Compass,
  Download,
  Home,
  Info,
  Layers,
  Moon,
  Sun,
} from 'lucide-react';
import { AUTH_EASE } from './MotionPrimitives';

const MOBILE_NAV_ITEMS = [
  { id: 'home', href: '/', label: 'Home', icon: Home },
  { id: 'experience', href: '#experience', label: 'Experience', icon: Layers },
  { id: 'capabilities', href: '#capabilities', label: 'Capabilities', icon: Compass },
  { id: 'download', href: '#download', label: 'Download', icon: Download },
  { id: 'about', href: '/about', label: 'About', icon: Info },
  { id: 'docs', href: '/docs', label: 'Docs', icon: BookOpen },
];

const RING_RADIUS = 11;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function MobileBottomNav({ theme, onToggleTheme, route, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(() => {
    if (route?.view === 'about') return 'about';
    if (route?.view === 'docs') return 'docs';
    return 'home';
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const reduceMotion = useReducedMotion();
  const triggerRef = useRef(null);
  const wasOpenRef = useRef(false);
  const itemRefs = useRef([]);

  const currentView = route?.view || 'home';
  const isDark = theme === 'dark';

  // Close menu drawer when navigating between views
  useEffect(() => {
    setOpen(false);
  }, [currentView, route?.slug]);

  // Synchronize active page/section + continuous scroll progress
  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setIsScrolled(y > 80);
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      if (currentView === 'about') {
        setActiveId('about');
        return;
      }
      if (currentView === 'docs') {
        setActiveId('docs');
        return;
      }

      if (y < 140) {
        setActiveId('home');
        return;
      }

      const anchors = MOBILE_NAV_ITEMS.filter((item) => item.href.startsWith('#'));
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (atBottom && anchors.length > 0) {
        setActiveId(anchors[anchors.length - 1].id);
        return;
      }

      const threshold = 136;
      let current = 'home';
      for (const item of anchors) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [currentView]);

  // Escape & desktop-resize dismissal + focus return
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setOpen(false);
        }
      };
      const onResize = () => {
        if (window.innerWidth >= 900) {
          setOpen(false);
        }
      };
      window.addEventListener('keydown', onKey);
      window.addEventListener('resize', onResize);
      return () => {
        window.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', onResize);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
    return undefined;
  }, [open]);

  const activeItem =
    MOBILE_NAV_ITEMS.find((item) => item.id === activeId) || MOBILE_NAV_ITEMS[0];

  const handleSelectItem = (e, item) => {
    setOpen(false);
    setActiveId(item.id);

    if (item.href === '/') {
      if (currentView !== 'home' && onNavigate) {
        e.preventDefault();
        onNavigate('/');
        return;
      }
      e.preventDefault();
      if (window.history?.replaceState && window.location.hash) {
        window.history.replaceState(null, '', '/');
      }
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }

    if (item.href.startsWith('/')) {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(item.href);
      }
      return;
    }

    if (currentView !== 'home' && onNavigate) {
      e.preventDefault();
      onNavigate(`/${item.href}`);
      return;
    }

    const target = document.querySelector(item.href);
    if (target) {
      e.preventDefault();
      const targetY = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', item.href);
      }
    }
  };

  const handlePanelKeyDown = (e) => {
    const idx = itemRefs.current.findIndex((el) => el === document.activeElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = idx >= 0 ? (idx + 1) % MOBILE_NAV_ITEMS.length : 0;
      itemRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        idx >= 0
          ? (idx - 1 + MOBILE_NAV_ITEMS.length) % MOBILE_NAV_ITEMS.length
          : MOBILE_NAV_ITEMS.length - 1;
      itemRefs.current[prev]?.focus();
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - scrollProgress);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-bottom-backdrop"
            aria-hidden="true"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <nav className="mobile-bottom-nav-root" aria-label="Mobile bottom navigation">
        <div className="mobile-dock-row">
          <div className="mobile-nav-pill-wrap">
            <AnimatePresence>
              {open && (
                <motion.div
                  id="mobile-bottom-nav-panel"
                  className="mobile-nav-menu-panel"
                  role="menu"
                  aria-label="Site destinations"
                  onKeyDown={handlePanelKeyDown}
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8, scale: 0.97 }
                  }
                  transition={{ duration: 0.22, ease: AUTH_EASE }}
                >
                  <div className="mobile-nav-menu-head">
                    <span className="mobile-nav-menu-head-label">Navigation</span>
                    <span className="mobile-nav-menu-head-dot" aria-hidden="true" />
                  </div>

                  {MOBILE_NAV_ITEMS.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = item.id === activeId;
                    return (
                      <a
                        key={item.id}
                        ref={(el) => {
                          itemRefs.current[idx] = el;
                        }}
                        href={item.href.startsWith('#') ? `/${item.href}` : item.href}
                        className={`mobile-nav-menu-item${isActive ? ' is-active' : ''}`}
                        role="menuitem"
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => handleSelectItem(e, item)}
                      >
                        <span className="mobile-nav-menu-item-left">
                          <span
                            className={
                              isActive
                                ? 'mobile-nav-item-active-dot'
                                : 'mobile-nav-item-idle-dot'
                            }
                            aria-hidden="true"
                          />
                          <Icon size={14} strokeWidth={1.85} aria-hidden="true" />
                          <span>{item.label}</span>
                        </span>
                        {isActive && (
                          <span className="mobile-nav-menu-item-tag">Current</span>
                        )}
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className={`mobile-nav-pill${open ? ' is-open' : ''}`}>
              <button
                ref={triggerRef}
                type="button"
                className="mobile-nav-trigger-btn"
                aria-expanded={open}
                aria-controls="mobile-bottom-nav-panel"
                aria-haspopup="menu"
                aria-label={`Current location: ${activeItem.label}. Tap to open navigation menu.`}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="mobile-nav-pill-dot" aria-hidden="true" />
                <span className="mobile-nav-title-slot">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={activeItem.label}
                      className="mobile-nav-section-title"
                      initial={
                        reduceMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 5, filter: 'blur(2px)' }
                      }
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -5, filter: 'blur(2px)' }
                      }
                      transition={{ duration: 0.16, ease: AUTH_EASE }}
                    >
                      {activeItem.label}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <ChevronUp
                  size={14}
                  strokeWidth={2}
                  className={`mobile-nav-chevron${open ? ' is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <button
            type="button"
            className={`mobile-dock-btn mobile-dock-progress${isScrolled ? ' is-active' : ''}`}
            aria-label="Scroll to top"
            title="Scroll to top"
            onClick={handleScrollTop}
          >
            <svg className="mobile-progress-svg" viewBox="0 0 32 32" aria-hidden="true">
              <circle
                cx="16"
                cy="16"
                r={RING_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="mobile-progress-track"
              />
              <circle
                cx="16"
                cy="16"
                r={RING_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="mobile-progress-bar"
                style={{
                  strokeDasharray: RING_CIRCUMFERENCE,
                  strokeDashoffset,
                }}
              />
            </svg>
            <span className="mobile-progress-icon" aria-hidden="true">
              {isScrolled ? (
                <ArrowUp size={12} strokeWidth={2.2} />
              ) : (
                <span className="mobile-progress-idle" />
              )}
            </span>
          </button>

          <button
            type="button"
            className="mobile-dock-btn mobile-dock-theme"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              onToggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
          >
            {isDark ? (
              <Sun size={15} strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Moon size={15} strokeWidth={1.85} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
