import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronUp,
  Dock,
  Download,
  Home,
  Info,
  Layers,
  Moon,
  Sun,
} from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import GitHubMark from './GitHubMark';
import { AUTH_EASE } from './MotionPrimitives';

const PRIMARY_ROUTES = [
  { id: 'home', href: '/', label: 'Home', icon: Home },
  { id: 'about', href: '/about', label: 'About', icon: Info },
  { id: 'docs', href: '/docs', label: 'Docs', icon: BookOpen },
];

const HOME_SECTIONS = [
  { href: '#experience', label: 'Experience', icon: Dock },
  { href: '#capabilities', label: 'Capabilities', icon: Layers },
  { href: '#download', label: 'Download', icon: Download },
];

const PROGRESS_RADIUS = 11;
const PROGRESS_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RADIUS;

function useMobileViewport() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isMobile;
}

export default function MobileBottomNav({ theme, onToggleTheme, route, onNavigate }) {
  const isMobile = useMobileViewport();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeAnchor, setActiveAnchor] = useState(null);
  const menuBtnRef = useRef(null);
  const wasMenuOpenRef = useRef(false);

  const currentView = route?.view || 'home';
  const isDark = theme === 'dark';

  // Close popover on route change or desktop resize
  useEffect(() => {
    setMenuOpen(false);
  }, [route?.path]);

  useEffect(() => {
    if (!isMobile) {
      setMenuOpen(false);
    }
  }, [isMobile]);

  // Track scroll progress & active home section only on mobile viewports
  useEffect(() => {
    if (!isMobile) return undefined;

    let rafId = 0;
    const anchors = HOME_SECTIONS.map((s) => s.href);

    const updateScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const nextProgress = maxScroll > 8 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      setScrollProgress(nextProgress);

      if (currentView !== 'home') {
        setActiveAnchor(null);
        return;
      }

      if (y < 140) {
        setActiveAnchor(null);
        return;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 24) {
        setActiveAnchor(anchors[anchors.length - 1]);
        return;
      }

      const threshold = 136;
      let current = null;
      for (const href of anchors) {
        const el = document.querySelector(href);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = href;
        }
      }
      setActiveAnchor(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isMobile, currentView]);

  // Keyboard Escape dismissal and focus restoration for popover
  useEffect(() => {
    if (menuOpen) {
      wasMenuOpenRef.current = true;
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setMenuOpen(false);
        }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }

    if (wasMenuOpenRef.current) {
      wasMenuOpenRef.current = false;
      menuBtnRef.current?.focus();
    }
    return undefined;
  }, [menuOpen]);

  if (!isMobile) return null;

  const handlePrimaryClick = (e, href) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  const handleSectionClick = (e, href) => {
    setMenuOpen(false);

    if (currentView !== 'home' && onNavigate) {
      e.preventDefault();
      onNavigate(`/${href}`);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const targetY = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
      if (window.history?.replaceState) {
        window.history.replaceState(null, '', href);
      }
    }
  };

  const handleScrollTop = () => {
    setMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const strokeDashoffset = PROGRESS_CIRCUMFERENCE * (1 - scrollProgress);
  const canScrollTop = scrollProgress > 0.03;

  return (
    <>
      <div className="mob-bottom-vignette" aria-hidden="true" />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mob-nav-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.18 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <nav className="mob-bottom-nav-root" aria-label="Mobile bottom navigation">
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mob-bottom-nav-panel"
              className="mob-nav-menu-panel"
              role="dialog"
              aria-label="Sections and repository links"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.22, ease: AUTH_EASE }}
            >
              <div className="mob-nav-menu-head">
                <span className="mob-nav-menu-kicker">Jump to</span>
                <span className="mob-nav-menu-dot" aria-hidden="true" />
              </div>

              <div className="mob-nav-menu-list">
                {HOME_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActiveSection = currentView === 'home' && activeAnchor === sec.href;
                  return (
                    <a
                      key={sec.href}
                      href={sec.href}
                      className={`mob-nav-menu-item ${isActiveSection ? 'is-active' : ''}`}
                      aria-current={isActiveSection ? 'true' : undefined}
                      onClick={(e) => handleSectionClick(e, sec.href)}
                    >
                      <span className="mob-nav-menu-item-left">
                        <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                        <span>{sec.label}</span>
                      </span>
                      <span
                        className={
                          isActiveSection
                            ? 'mob-nav-item-dot is-active'
                            : 'mob-nav-item-dot'
                        }
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              <div className="mob-nav-menu-foot">
                <a
                  href={DOC_LINKS.repository}
                  className="mob-nav-menu-item"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mob-nav-menu-item-left">
                    <GitHubMark size={14} />
                    <span>GitHub Repository</span>
                  </span>
                  <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mob-dock-row">
          <div className="mob-nav-capsule" role="group" aria-label="Primary pages">
            {PRIMARY_ROUTES.map((item) => {
              const Icon = item.icon;
              const isCurrent = currentView === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`mob-nav-tab ${isCurrent ? 'is-current' : ''}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  aria-label={item.label}
                  onClick={(e) => handlePrimaryClick(e, item.href)}
                >
                  {isCurrent && (
                    <motion.span
                      className="mob-nav-active-pill"
                      layoutId={reduceMotion ? undefined : 'mob-nav-active-pill'}
                      transition={
                        reduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }
                      }
                      aria-hidden="true"
                    />
                  )}
                  <span className="mob-nav-tab-inner">
                    <Icon size={14} strokeWidth={1.9} aria-hidden="true" />
                    <span className="mob-nav-tab-label">{item.label}</span>
                  </span>
                </a>
              );
            })}

            <span className="mob-nav-sep" aria-hidden="true" />

            <button
              ref={menuBtnRef}
              type="button"
              className={`mob-nav-more-btn ${menuOpen ? 'is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-controls="mob-bottom-nav-panel"
              aria-haspopup="dialog"
              aria-label={menuOpen ? 'Close sections menu' : 'Open sections and links menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <ChevronUp
                size={15}
                strokeWidth={2}
                className={`mob-nav-chevron ${menuOpen ? 'is-open' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <button
            type="button"
            className={`mob-dock-btn mob-progress-btn ${canScrollTop ? 'is-scrollable' : ''}`}
            aria-label="Scroll to top"
            title="Scroll to top"
            onClick={handleScrollTop}
          >
            <svg className="mob-progress-svg" viewBox="0 0 32 32" aria-hidden="true">
              <circle
                cx="16"
                cy="16"
                r={PROGRESS_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                className="mob-progress-track"
              />
              <circle
                cx="16"
                cy="16"
                r={PROGRESS_RADIUS}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="mob-progress-bar"
                style={{
                  strokeDasharray: PROGRESS_CIRCUMFERENCE,
                  strokeDashoffset,
                }}
              />
            </svg>
            <span className="mob-progress-icon" aria-hidden="true">
              <ChevronUp size={12} strokeWidth={2.5} />
            </span>
          </button>

          <button
            type="button"
            className="mob-dock-btn mob-theme-btn"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            aria-pressed={isDark}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              onToggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
            }}
          >
            {isDark ? (
              <Sun size={15} strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Moon size={15} strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
