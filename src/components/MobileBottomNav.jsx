import { Fragment, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  ChevronUp,
  Compass,
  Download,
  History,
  Home,
  Info,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AUTH_EASE } from './MotionPrimitives';
import { highlightMatches, searchDocs } from '../utils/docsSearch';
import { setBodyScrollLock } from '../utils/scrollLock';

const QUICK_SEARCH_SHORTCUTS = [
  { id: 'getting-started', title: 'Getting Started', subtitle: 'Windows 11 requirements & first launch' },
  { id: 'application-dock', title: 'Application Dock', subtitle: 'Pinned launchers, shell folders & AppBar' },
  { id: 'desktop-widgets', title: 'Desktop Widgets', subtitle: 'Lazy Clock modules & planned surfaces' },
  { id: 'system-insights', title: 'System Insights', subtitle: 'CPU, memory & network meters' },
  { id: 'settings-and-preferences', title: 'Settings & Preferences', subtitle: '9-tab live configuration workspace' },
  { id: 'technical-reference', title: 'Technical Reference', subtitle: 'Cargo workspace & Config v2 schema' },
];

const MOBILE_NAV_ITEMS = [
  { id: 'home', href: '/', label: 'Home', icon: Home },
  { id: 'experience', href: '#experience', label: 'Experience', icon: Layers },
  { id: 'capabilities', href: '#capabilities', label: 'Capabilities', icon: Compass },
  { id: 'download', href: '#download', label: 'Download', icon: Download },
  { id: 'about', href: '/about', label: 'About', icon: Info },
  { id: 'docs', href: '/docs', label: 'Docs', icon: BookOpen },
  { id: 'changelog', href: '/changelog', label: 'Changelog', icon: History },
];

const RING_RADIUS = 11;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const PANEL_GAP = 12;
const STAGE_PAD = 18;

const NECK_PHYSICS = {
  openSpeed: 11,
  openDamping: 1,
  closeSpeed: 26,
  detachAt: 0.1,
  attachOmega: 28,
  snapSpeed: 5.6,
  letGoOmega: 16,
  neckPull: 11,
  triggerSag: 5.5,
  recoilOmega: 11,
  recoilDamping: 0.72,
  kick: 1.4,
  itemsAt: 0.68,
  itemsGap: 0.055,
  itemsFade: 0.2,
  listOutDuration: 0.07,
};

const clamp = (val, min = 0, max = 1) => (val < min ? min : val > max ? max : val);
const lerp = (a, b, t) => a + (b - a) * t;

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(edge1 - edge0, 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Advances a damped harmonic oscillator; returns false once settled at target. */
function stepSpring(state, target, { omega, zeta }, dt) {
  const delta = state.x - target;
  if (zeta > 0.9995) {
    const c = state.v + omega * delta;
    const decay = Math.exp(-omega * dt);
    state.x = target + (delta + c * dt) * decay;
    state.v = (state.v - omega * c * dt) * decay;
  } else {
    const omegaD = omega * Math.sqrt(1 - zeta * zeta);
    const coeff = (state.v + zeta * omega * delta) / omegaD;
    const decay = Math.exp(-omega * dt);
    const cos = Math.cos(omegaD * dt);
    const sin = Math.sin(omegaD * dt);
    state.x = target + (delta * cos + coeff * sin) * decay;
    state.v =
      (-zeta * omega * (delta * cos + coeff * sin) +
        (-delta * omegaD * sin + coeff * omegaD * cos)) *
      decay;
  }

  if (Math.abs(state.x - target) < 5e-4 && Math.abs(state.v) < 0.001) {
    state.x = target;
    state.v = 0;
    return false;
  }
  return true;
}

function roundedRectPath(x, y, w, h, r) {
  const cr = Math.min(Math.max(r, 0), w / 2, h / 2);
  const f = (n) => n.toFixed(2);
  return [
    `M ${f(x + cr)} ${f(y)}`,
    `L ${f(x + w - cr)} ${f(y)}`,
    `A ${f(cr)} ${f(cr)} 0 0 1 ${f(x + w)} ${f(y + cr)}`,
    `L ${f(x + w)} ${f(y + h - cr)}`,
    `A ${f(cr)} ${f(cr)} 0 0 1 ${f(x + w - cr)} ${f(y + h)}`,
    `L ${f(x + cr)} ${f(y + h)}`,
    `A ${f(cr)} ${f(cr)} 0 0 1 ${f(x)} ${f(y + h - cr)}`,
    `L ${f(x)} ${f(y + cr)}`,
    `A ${f(cr)} ${f(cr)} 0 0 1 ${f(x + cr)} ${f(y)}`,
    'Z',
  ].join(' ');
}

/** Computes unified SVG silhouette bridging the pill trigger and rising menu panel. */
function buildLiquidNeckGeometry({
  pillWidth,
  pillHeight,
  pillRadius = 16,
  menuWidth,
  menuHeight,
  menuRadius = 18,
  gap = PANEL_GAP,
  pad = STAGE_PAD,
  openX = 0,
  bridgeX = 0,
  recoilX = 0,
}) {
  const f = (n) => n.toFixed(2);
  const openClamped = clamp(openX, -0.02, 1.06);
  const openNorm = clamp(openClamped, 0, 1);
  const bridge = clamp(bridgeX, 0, 1.05);

  const boxWidth = Math.max(pillWidth, menuWidth) + pad * 2;
  const boxHeight = menuHeight + gap + pillHeight + pad * 2;

  const pillRestLeft = pad;
  const pillRestTop = boxHeight - pad - pillHeight;
  const pillCx = pillRestLeft + pillWidth / 2;

  const menuRestLeft = pad;
  const menuRestBottom = pillRestTop - gap;
  const menuRestTop = menuRestBottom - menuHeight;
  const menuRestCx = menuRestLeft + menuWidth / 2;

  const pull = bridge * smoothstep(0, 0.6, openNorm);
  const trigCy =
    pillRestTop + pillHeight / 2 - NECK_PHYSICS.triggerSag * pull + 1.8 * recoilX;
  const trigHalfW = Math.max(pillWidth / 2 - 1.5 * pull + 1.2 * recoilX, 12);
  const trigHalfH = Math.max(pillHeight / 2 + 1.1 * pull - 1 * recoilX, 12);
  const trigR = Math.min(pillRadius, trigHalfW, trigHalfH);

  const tL = pillCx - trigHalfW;
  const tR = pillCx + trigHalfW;
  const tT = trigCy - trigHalfH;
  const tB = trigCy + trigHalfH;

  const kickOffset = -4.5 * recoilX * smoothstep(0, 0.35, openNorm);
  const mBottomRaw =
    lerp(pillRestTop + 6, menuRestBottom + NECK_PHYSICS.neckPull * bridge, smoothstep(0, 0.34, openNorm)) +
    kickOffset;
  const mTopRaw = lerp(pillRestTop + 1, menuRestTop, openClamped) + kickOffset * 0.45;
  const mCx = lerp(pillCx, menuRestCx, smoothstep(0, 0.72, openNorm));
  const mW =
    lerp(Math.min(pillWidth * 0.72, menuWidth), menuWidth, smoothstep(0, 0.85, openNorm)) *
    (1 - 0.014 * recoilX);

  const mHalfW = Math.max(mW / 2, 12);
  const mHalfH = Math.max((mBottomRaw - mTopRaw) / 2, 1);
  const mT = mTopRaw;
  const mB = Math.max(mBottomRaw, mT + 2);
  const mL = mCx - mHalfW;
  const mR = mCx + mHalfW;
  const mRad = Math.min(lerp(menuRadius, menuRadius * 1.45, bridge), mHalfW, mHalfH);

  const vertGap = tT - mB;
  const minHalf = Math.max(4, Math.min(trigHalfW - trigR, mHalfW - mRad, trigHalfW * 0.56));
  const isBridged =
    openNorm > 0.005 && ((vertGap <= 0 && mB >= tT) || (vertGap <= gap + 2 && bridge > 0.14));

  let path = '';
  let joined = false;

  if (!isBridged || openNorm <= 0.005) {
    joined = false;
    path = `${openNorm > 0.01 ? `${roundedRectPath(mL, mT, mR - mL, mB - mT, mRad)} ` : ''}${roundedRectPath(
      tL,
      tT,
      tR - tL,
      tB - tT,
      trigR,
    )}`.trim();
  } else if (vertGap <= 0.25) {
    joined = true;
    const fillet = clamp(Math.min(12, Math.max(2, tT - mT) * 0.45), 3, 12);
    const joinLeftY = Math.min(mB - Math.min(mRad, 6), tT - 1);
    const joinRightY = Math.min(mB - Math.min(mRad, 6), tT - 1);

    const flushLeft = mL <= tL + trigR + 2;
    const flushRight = mR >= tR - trigR - 2;
    const leftX = flushLeft ? tL : clamp(mL - fillet, tL + trigR, pillCx - 4);
    const leftY = flushLeft ? tT + trigR : tT;
    const rightX = flushRight ? tR : clamp(mR + fillet, pillCx + 4, tR - trigR);
    const rightY = flushRight ? tT + trigR : tT;

    const topRightTurn = flushRight
      ? []
      : [
          `L ${f(tR - trigR)} ${f(tT)}`,
          `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tR)} ${f(tT + trigR)}`,
        ];
    const topLeftTurn = flushLeft
      ? []
      : [
          `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tL + trigR)} ${f(tT)}`,
          `L ${f(leftX)} ${f(leftY)}`,
        ];

    path = [
      `M ${f(mL + mRad)} ${f(mT)}`,
      `L ${f(mR - mRad)} ${f(mT)}`,
      `A ${f(mRad)} ${f(mRad)} 0 0 1 ${f(mR)} ${f(mT + mRad)}`,
      `L ${f(mR)} ${f(joinRightY)}`,
      `C ${f(mR)} ${f(lerp(joinRightY, rightY, 0.7))}, ${f(lerp(mR, rightX, 0.55))} ${f(rightY)}, ${f(rightX)} ${f(rightY)}`,
      ...topRightTurn,
      `L ${f(tR)} ${f(tB - trigR)}`,
      `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tR - trigR)} ${f(tB)}`,
      `L ${f(tL + trigR)} ${f(tB)}`,
      `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tL)} ${f(tB - trigR)}`,
      `L ${f(tL)} ${f(tT + trigR)}`,
      ...topLeftTurn,
      `C ${f(lerp(leftX, mL, 0.45))} ${f(leftY)}, ${f(mL)} ${f(lerp(leftY, joinLeftY, 0.3))}, ${f(mL)} ${f(joinLeftY)}`,
      `L ${f(mL)} ${f(mT + mRad)}`,
      `A ${f(mRad)} ${f(mRad)} 0 0 1 ${f(mL + mRad)} ${f(mT)}`,
      'Z',
    ].join(' ');
  } else {
    joined = true;
    const neckCx = lerp(pillCx, mCx, 0.35);
    const stretch = smoothstep(0, gap + 2, vertGap);
    const waistHalf =
      lerp(Math.max(3, pillWidth * 0.045), Math.max(8, minHalf * 0.85), bridge) *
      (1 - 0.32 * stretch);
    const flare = clamp(Math.min(minHalf - waistHalf, 10 + 10 * bridge), 2, 22);
    const midY = (mB + tT) / 2;
    const topLeftFlare = clamp(neckCx - waistHalf - flare, mL + mRad, mCx - 2);
    const topRightFlare = clamp(neckCx + waistHalf + flare, mCx + 2, mR - mRad);
    const botLeftFlare = clamp(neckCx - waistHalf - flare, tL + trigR, pillCx - 2);
    const botRightFlare = clamp(neckCx + waistHalf + flare, pillCx + 2, tR - trigR);
    const neckL = neckCx - waistHalf;
    const neckR = neckCx + waistHalf;

    path = [
      `M ${f(mL + mRad)} ${f(mT)}`,
      `L ${f(mR - mRad)} ${f(mT)}`,
      `A ${f(mRad)} ${f(mRad)} 0 0 1 ${f(mR)} ${f(mT + mRad)}`,
      `L ${f(mR)} ${f(mB - mRad)}`,
      `A ${f(mRad)} ${f(mRad)} 0 0 1 ${f(mR - mRad)} ${f(mB)}`,
      `L ${f(topRightFlare)} ${f(mB)}`,
      `C ${f(lerp(topRightFlare, neckR, 0.55))} ${f(mB)}, ${f(neckR)} ${f(lerp(mB, midY, 0.45))}, ${f(neckR)} ${f(midY)}`,
      `C ${f(neckR)} ${f(lerp(midY, tT, 0.55))}, ${f(lerp(neckR, botRightFlare, 0.45))} ${f(tT)}, ${f(botRightFlare)} ${f(tT)}`,
      `L ${f(tR - trigR)} ${f(tT)}`,
      `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tR)} ${f(tT + trigR)}`,
      `L ${f(tR)} ${f(tB - trigR)}`,
      `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tR - trigR)} ${f(tB)}`,
      `L ${f(tL + trigR)} ${f(tB)}`,
      `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tL)} ${f(tB - trigR)}`,
      `L ${f(tL)} ${f(tT + trigR)}`,
      `A ${f(trigR)} ${f(trigR)} 0 0 1 ${f(tL + trigR)} ${f(tT)}`,
      `L ${f(botLeftFlare)} ${f(tT)}`,
      `C ${f(lerp(botLeftFlare, neckL, 0.55))} ${f(tT)}, ${f(neckL)} ${f(lerp(tT, midY, 0.45))}, ${f(neckL)} ${f(midY)}`,
      `C ${f(neckL)} ${f(lerp(midY, mB, 0.55))}, ${f(lerp(neckL, topLeftFlare, 0.45))} ${f(mB)}, ${f(topLeftFlare)} ${f(mB)}`,
      `L ${f(mL + mRad)} ${f(mB)}`,
      `A ${f(mRad)} ${f(mRad)} 0 0 1 ${f(mL)} ${f(mB - mRad)}`,
      `L ${f(mL)} ${f(mT + mRad)}`,
      `A ${f(mRad)} ${f(mRad)} 0 0 1 ${f(mL + mRad)} ${f(mT)}`,
      'Z',
    ].join(' ');
  }

  return {
    boxWidth,
    boxHeight,
    path,
    joined,
    trigger: {
      left: tL,
      top: tT,
      width: tR - tL,
      height: tB - tT,
      offsetY: trigCy - (pillRestTop + pillHeight / 2),
    },
    menu: {
      left: mL,
      top: mT,
      width: mR - mL,
      height: mB - mT,
      radius: mRad,
      restLeft: menuRestLeft,
      restTop: menuRestTop,
    },
  };
}

function Highlighted({ text, query }) {
  const segments = highlightMatches(text, query);
  return (
    <>
      {segments.map((seg, i) =>
        seg.match ? (
          <mark key={i} className="doc-search-mark">
            {seg.text}
          </mark>
        ) : (
          <Fragment key={i}>{seg.text}</Fragment>
        ),
      )}
    </>
  );
}

export default function MobileBottomNav({
  theme,
  onToggleTheme,
  route,
  onNavigate,
  docsDrawerOpen = false,
  onCloseDocsDrawer,
}) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 899px)').matches
      : false,
  );
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const [activeId, setActiveId] = useState(() => {
    if (route?.view === 'about') return 'about';
    if (route?.view === 'docs') return 'docs';
    return 'home';
  });
  const [isScrolled, setIsScrolled] = useState(false);

  const reduceMotion = useReducedMotion();
  const clipId = `mobile-neck-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const pillRef = useRef(null);
  const triggerRef = useRef(null);
  const searchTriggerRef = useRef(null);
  const searchInputRef = useRef(null);
  const wasSearchOpenRef = useRef(false);
  const panelRef = useRef(null);
  const stageRef = useRef(null);
  const clipPathRef = useRef(null);
  const outlineSvgRef = useRef(null);
  const rimPathRef = useRef(null);
  const focusMenuOnOpenRef = useRef(false);
  const itemRefs = useRef([]);

  const searchResults = useMemo(() => searchDocs(searchQuery, 8), [searchQuery]);

  const physicsRef = useRef({
    open: { x: 0, v: 0 },
    bridge: { x: 0, v: 0 },
    recoil: { x: 0, v: 0 },
    pushed: false,
    snapped: false,
    wasJoined: false,
    reveal: 0,
    out: 0,
    rec: [],
    recT: 0,
    rewind: null,
  });

  const currentView = route?.view || 'home';
  const isDark = theme === 'dark';
  const isDocsView = currentView === 'docs';
  const isOpen = isMobile && open;
  const isDocsSearchOpen = isMobile && isDocsView && searchOpen;
  const showMenuStage = isMobile && (isOpen || (closing && !reduceMotion));

  const closeMenu = useCallback(() => {
    if (!reduceMotion && isOpen) {
      setClosing(true);
    }
    setOpen(false);
  }, [isOpen, reduceMotion]);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  // Match Header.jsx mobile cutoff (< 900px) cleanly
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(max-width: 899px)');
    const sync = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) {
        setClosing(false);
        setOpen(false);
        setSearchOpen(false);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Close overlays cleanly when switching top-level views
  useEffect(() => {
    setClosing(false);
    setOpen(false);
    if (!isDocsView) setSearchOpen(false);
  }, [isDocsView, route?.slug]);

  // Keep mobile Docs search overlay & Docs sidebar drawer mutually exclusive
  useEffect(() => {
    if (docsDrawerOpen) {
      setSearchOpen(false);
      closeMenu();
    }
  }, [docsDrawerOpen, closeMenu]);

  // Lock background scroll, autofocus input, bind Escape & restore focus for mobile Docs search
  useEffect(() => {
    if (isDocsSearchOpen) {
      wasSearchOpenRef.current = true;
      setBodyScrollLock('mobile-docs-search', true);
      const raf = window.requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeSearch();
        }
      };
      window.addEventListener('keydown', onKey);
      return () => {
        window.cancelAnimationFrame(raf);
        setBodyScrollLock('mobile-docs-search', false);
        window.removeEventListener('keydown', onKey);
      };
    }

    setBodyScrollLock('mobile-docs-search', false);
    if (wasSearchOpenRef.current) {
      wasSearchOpenRef.current = false;
      searchTriggerRef.current?.focus({ preventScroll: true });
    }
    return undefined;
  }, [isDocsSearchOpen, closeSearch]);

  // Mobile keyboard shortcuts ('/' or Ctrl+K) open bottom-dock Docs search on /docs
  useEffect(() => {
    if (!isMobile || !isDocsView) return undefined;
    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        closeMenu();
        onCloseDocsDrawer?.();
        setSearchOpen(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        closeMenu();
        onCloseDocsDrawer?.();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [isMobile, isDocsView, closeMenu, onCloseDocsDrawer]);

  useEffect(() => {
    setActiveResultIdx(0);
  }, [searchQuery]);

  // Synchronize active section/route + continuous SVG scroll-progress ring
  useEffect(() => {
    if (!isMobile || typeof window === 'undefined') return undefined;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(
        1,
        (document.documentElement.scrollHeight || 0) - (window.innerHeight || 0),
      );
      const progress = clamp(y / maxScroll, 0, 1);

      if (progressBarRef.current) {
        progressBarRef.current.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE - progress * RING_CIRCUMFERENCE,
        );
      }
      setIsScrolled(y > 80);

      const viewActiveIds = {
        about: 'about',
        docs: 'docs',
        changelog: 'changelog',
      };
      if (viewActiveIds[currentView]) {
        setActiveId(viewActiveIds[currentView]);
        return;
      }
      if (y < 140) {
        setActiveId('home');
        return;
      }

      const anchors = MOBILE_NAV_ITEMS.filter((item) => item.href.startsWith('#'));
      const atBottom =
        (window.innerHeight || 0) + y >= (document.documentElement.scrollHeight || 0) - 24;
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

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [isMobile, currentView]);

  // Outside tap & Escape dismissal + focus restoration
  useEffect(() => {
    if (!isOpen) return undefined;

    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        closeMenu();
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeMenu();
        window.requestAnimationFrame(() => {
          triggerRef.current?.focus({ preventScroll: true });
        });
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeMenu]);

  // Focus active item when opened via keyboard
  useEffect(() => {
    if (!isOpen || !focusMenuOnOpenRef.current || !panelRef.current) return undefined;
    focusMenuOnOpenRef.current = false;
    const id = window.requestAnimationFrame(() => {
      const target =
        panelRef.current?.querySelector('[role="menuitem"][aria-current="page"]') ||
        panelRef.current?.querySelector('[role="menuitem"]');
      target?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(id);
  }, [isOpen, showMenuStage]);

  // Fluid liquid-neck damped-spring rAF loop
  useLayoutEffect(() => {
    if (!isMobile || !showMenuStage) return undefined;

    const pillEl = pillRef.current;
    const panelEl = panelRef.current;
    const stageEl = stageRef.current;
    const clipEl = clipPathRef.current;
    const outlineSvgEl = outlineSvgRef.current;
    const rimEl = rimPathRef.current;
    const triggerEl = triggerRef.current;

    if (!pillEl || !panelEl || !stageEl || !clipEl || !outlineSvgEl || !rimEl) {
      return undefined;
    }

    if (reduceMotion) {
      panelEl.style.setProperty('--glass-items', '99');
      panelEl.style.setProperty('--glass-out', '1');
      panelEl.style.setProperty('--glass-gap', '0');
      panelEl.style.setProperty('--glass-fade', '0.01');
      panelEl.style.clipPath = '';
      panelEl.style.WebkitClipPath = '';
      if (triggerEl) triggerEl.style.transform = '';
      return undefined;
    }

    const totalItemsSweep =
      (MOBILE_NAV_ITEMS.length + 1) * NECK_PHYSICS.itemsGap + NECK_PHYSICS.itemsFade;

    const metrics = {
      pillW: pillEl.offsetWidth || 110,
      pillH: pillEl.offsetHeight || 44,
      menuW: panelEl.offsetWidth || 224,
      menuH: panelEl.offsetHeight || 292,
    };

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            if (!pillRef.current || !panelRef.current) return;
            metrics.pillW = pillRef.current.offsetWidth || metrics.pillW;
            metrics.pillH = pillRef.current.offsetHeight || metrics.pillH;
            metrics.menuW = panelRef.current.offsetWidth || metrics.menuW;
            metrics.menuH = panelRef.current.offsetHeight || metrics.menuH;
          })
        : null;
    ro?.observe(pillEl);
    ro?.observe(panelEl);

    const sim = physicsRef.current;
    const targetOpen = isOpen ? 1 : 0;

    if (targetOpen === 0 && sim.rewind === null && sim.rec.length > 1 && sim.open.x > 0.004) {
      let idx = sim.rec.length - 1;
      const isSettled = (frame) =>
        frame.open >= 0.995 && frame.bridge <= 0.02 && frame.reveal >= totalItemsSweep;
      while (idx > 0 && isSettled(sim.rec[idx])) {
        idx -= 1;
      }
      sim.rewind = sim.rec[Math.min(idx + 1, sim.rec.length - 1)].t;
    } else if (targetOpen === 1 && sim.rewind !== null) {
      const resumeAt = sim.rewind;
      sim.rec = sim.rec.filter((frame) => frame.t <= resumeAt);
      sim.recT = resumeAt;
      sim.rewind = null;
      sim.open.v = 0;
      sim.bridge.v = 0;
      sim.recoil.v = 0;
      sim.pushed = sim.open.x > 0.02;
    }

    const paint = () => {
      const geom = buildLiquidNeckGeometry({
        pillWidth: metrics.pillW,
        pillHeight: metrics.pillH,
        pillRadius: 16,
        menuWidth: metrics.menuW,
        menuHeight: metrics.menuH,
        menuRadius: 18,
        gap: PANEL_GAP,
        pad: STAGE_PAD,
        openX: sim.open.x,
        bridgeX: sim.bridge.x,
        recoilX: sim.recoil.x,
      });

      const wPx = `${geom.boxWidth}px`;
      const hPx = `${geom.boxHeight}px`;
      if (stageEl.style.width !== wPx) stageEl.style.width = wPx;
      if (stageEl.style.height !== hPx) stageEl.style.height = hPx;

      const vb = `0 0 ${geom.boxWidth} ${geom.boxHeight}`;
      if (outlineSvgEl.getAttribute('viewBox') !== vb) {
        outlineSvgEl.setAttribute('viewBox', vb);
      }

      clipEl.setAttribute('d', geom.path);
      rimEl.setAttribute('d', geom.path);

      if (triggerEl) {
        const dy =
          Math.abs(geom.trigger.offsetY) > 0.05
            ? `${geom.trigger.offsetY.toFixed(2)}px`
            : '0px';
        triggerEl.style.transform = dy === '0px' ? '' : `translate3d(0, ${dy}, 0)`;
      }

      const insetTop = Math.max(0, geom.menu.top - geom.menu.restTop);
      const insetRight = Math.max(
        0,
        geom.menu.restLeft + metrics.menuW - (geom.menu.left + geom.menu.width),
      );
      const insetBottom = Math.max(
        0,
        geom.menu.restTop + metrics.menuH - (geom.menu.top + geom.menu.height),
      );
      const insetLeft = Math.max(0, geom.menu.left - geom.menu.restLeft);

      const fullyOpen =
        targetOpen === 1 &&
        sim.open.x >= 0.996 &&
        sim.bridge.x <= 0.01 &&
        Math.abs(sim.recoil.x) <= 0.01;

      const panelClip =
        !fullyOpen && (insetTop > 0.25 || insetRight > 0.25 || insetBottom > 0.25 || insetLeft > 0.25)
          ? `inset(${insetTop.toFixed(1)}px ${insetRight.toFixed(1)}px ${insetBottom.toFixed(1)}px ${insetLeft.toFixed(1)}px round ${geom.menu.radius.toFixed(1)}px)`
          : '';

      panelEl.style.clipPath = panelClip;
      panelEl.style.WebkitClipPath = panelClip;
      panelEl.style.setProperty('--glass-items', Math.min(sim.reveal, totalItemsSweep).toFixed(3));
      panelEl.style.setProperty('--glass-out', clamp(sim.out).toFixed(3));
      panelEl.style.setProperty('--glass-gap', String(NECK_PHYSICS.itemsGap));
      panelEl.style.setProperty('--glass-fade', String(NECK_PHYSICS.itemsFade));

      return geom;
    };

    let rafId = null;
    let lastNow = performance.now();

    const tick = (now) => {
      const dt = clamp((now - lastNow) / 1000, 0.001, 0.05);
      lastNow = now;
      let active = false;

      if (sim.rewind !== null) {
        sim.rewind -= dt * (NECK_PHYSICS.closeSpeed / NECK_PHYSICS.openSpeed);
        sim.out = Math.max(0, sim.out - dt / NECK_PHYSICS.listOutDuration);
        if (sim.rewind <= 0) {
          sim.rewind = null;
          sim.rec = [];
          sim.open = { x: 0, v: 0 };
          sim.bridge = { x: 0, v: 0 };
          sim.recoil = { x: 0, v: 0 };
          sim.pushed = false;
          sim.snapped = false;
          sim.wasJoined = false;
          sim.reveal = 0;
          sim.out = 0;
          paint();
          if (triggerEl) triggerEl.style.transform = '';
          setClosing(false);
          return;
        }

        let i = sim.rec.length - 2;
        while (i > 0 && sim.rec[i].t > sim.rewind) i -= 1;
        const a = sim.rec[i];
        const b = sim.rec[i + 1];
        const alpha = clamp((sim.rewind - a.t) / Math.max(b.t - a.t, 1e-4));
        sim.open.x = lerp(a.open, b.open, alpha);
        sim.bridge.x = lerp(a.bridge, b.bridge, alpha);
        sim.recoil.x = lerp(a.rc, b.rc, alpha);
        sim.reveal = lerp(a.reveal, b.reveal, alpha);
        sim.open.v = 0;
        sim.bridge.v = 0;
        sim.recoil.v = 0;
        sim.snapped = a.snapped;
        active = true;
      } else {
        const openMoving = stepSpring(
          sim.open,
          targetOpen,
          {
            omega: targetOpen ? NECK_PHYSICS.openSpeed : NECK_PHYSICS.closeSpeed,
            zeta: targetOpen ? NECK_PHYSICS.openDamping : 0.72,
          },
          dt,
        );
        const keepAttached = !targetOpen || sim.open.x < NECK_PHYSICS.detachAt;
        const bridgeMoving = stepSpring(
          sim.bridge,
          keepAttached ? 1 : 0,
          {
            omega:
              keepAttached || !targetOpen
                ? NECK_PHYSICS.attachOmega
                : sim.snapped
                  ? NECK_PHYSICS.letGoOmega
                  : NECK_PHYSICS.snapSpeed,
            zeta: 1,
          },
          dt,
        );

        if (targetOpen && !sim.pushed && sim.open.x > 0.02) {
          sim.pushed = true;
          sim.recoil.v += NECK_PHYSICS.kick * 0.45;
        }
        if (!targetOpen) {
          sim.pushed = false;
          sim.snapped = false;
        }

        const recoilMoving = stepSpring(
          sim.recoil,
          0,
          { omega: NECK_PHYSICS.recoilOmega, zeta: NECK_PHYSICS.recoilDamping },
          dt,
        );

        if (targetOpen) {
          sim.out = 1;
          if (sim.open.x >= NECK_PHYSICS.itemsAt) {
            sim.reveal = Math.min(sim.reveal + dt, 99);
          }
        } else {
          sim.out = Math.max(0, sim.out - dt / NECK_PHYSICS.listOutDuration);
          if (sim.out <= 0) sim.reveal = 0;
        }

        const itemsMoving = targetOpen ? sim.reveal < totalItemsSweep : sim.out > 0;
        active = openMoving || bridgeMoving || recoilMoving || itemsMoving;
      }

      const geom = paint();

      if (sim.rewind === null && targetOpen === 1) {
        if (sim.wasJoined && !geom.joined && !sim.snapped) {
          sim.snapped = true;
          sim.recoil.v += NECK_PHYSICS.kick;
        }
        sim.wasJoined = geom.joined;
        if (active && sim.rec.length < 1500) {
          sim.recT += dt;
          sim.rec.push({
            t: sim.recT,
            open: sim.open.x,
            bridge: sim.bridge.x,
            rc: sim.recoil.x,
            reveal: sim.reveal,
            snapped: sim.snapped,
          });
        }
      }

      if (targetOpen === 0 && sim.rewind === null && sim.open.x <= 0.002) {
        sim.open = { x: 0, v: 0 };
        sim.bridge = { x: 0, v: 0 };
        sim.recoil = { x: 0, v: 0 };
        sim.rec = [];
        sim.reveal = 0;
        sim.out = 0;
        if (triggerEl) triggerEl.style.transform = '';
        setClosing(false);
        return;
      }

      if (active) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    paint();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      ro?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isMobile, showMenuStage, isOpen, reduceMotion]);

  if (!isMobile) return null;

  const activeItem =
    MOBILE_NAV_ITEMS.find((item) => item.id === activeId) || MOBILE_NAV_ITEMS[0];

  const handleToggleTrigger = (e) => {
    if (isOpen) {
      closeMenu();
      return;
    }
    closeSearch();
    onCloseDocsDrawer?.();
    if (e?.detail === 0) {
      focusMenuOnOpenRef.current = true;
    }
    setClosing(false);
    setOpen(true);
  };

  const handleToggleSearch = () => {
    if (isDocsSearchOpen) {
      closeSearch();
      return;
    }
    closeMenu();
    onCloseDocsDrawer?.();
    setSearchOpen(true);
  };

  const handleSelectSearchTarget = (articleId, sectionId = null) => {
    closeSearch();
    const to = `/docs/${articleId}${sectionId ? `#${sectionId}` : ''}`;
    onNavigate?.(to, { preserveScrollOnHash: Boolean(sectionId) });
    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 94;
          window.scrollTo({
            top: Math.max(0, y),
            behavior: reduceMotion ? 'auto' : 'smooth',
          });
        }
      }, 45);
    }
  };

  const handleSearchKeyDown = (e) => {
    const trimmed = searchQuery.trim();
    const listLen = trimmed ? searchResults.length : QUICK_SEARCH_SHORTCUTS.length;
    if (e.key === 'ArrowDown' && listLen > 0) {
      e.preventDefault();
      setActiveResultIdx((prev) => (prev + 1) % listLen);
    } else if (e.key === 'ArrowUp' && listLen > 0) {
      e.preventDefault();
      setActiveResultIdx((prev) => (prev - 1 + listLen) % listLen);
    } else if (e.key === 'Enter' && listLen > 0) {
      e.preventDefault();
      if (trimmed && searchResults[activeResultIdx]) {
        const r = searchResults[activeResultIdx];
        handleSelectSearchTarget(r.articleId, r.sectionId);
      } else if (!trimmed && QUICK_SEARCH_SHORTCUTS[activeResultIdx]) {
        handleSelectSearchTarget(QUICK_SEARCH_SHORTCUTS[activeResultIdx].id);
      }
    }
  };

  const handleSelectItem = (e, item) => {
    closeMenu();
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
    } else if (e.key === 'Home') {
      e.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      itemRefs.current[MOBILE_NAV_ITEMS.length - 1]?.focus();
    }
  };

  const handleScrollTop = () => {
    closeMenu();
    closeSearch();
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const trimmedQuery = searchQuery.trim();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-bottom-backdrop"
            className="mobile-bottom-backdrop"
            aria-hidden="true"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenu}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDocsSearchOpen && (
          <>
            <motion.div
              key="mobile-docs-search-backdrop"
              className="mobile-docs-search-backdrop"
              aria-hidden="true"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeSearch}
            />
            <motion.div
              key="mobile-docs-search-dialog"
              id="mobile-docs-search-dialog"
              className="mobile-docs-search-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Search documentation"
              initial={
                reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.975 }
              }
              transition={{ duration: 0.22, ease: AUTH_EASE }}
            >
              <div className="mobile-docs-search-head">
                <Search size={16} strokeWidth={1.9} className="mobile-docs-search-ico" aria-hidden="true" />
                <input
                  ref={searchInputRef}
                  type="search"
                  className="mobile-docs-search-input"
                  value={searchQuery}
                  placeholder="Search documentation…"
                  aria-label="Search documentation"
                  aria-controls="mobile-docs-search-listbox"
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="mobile-docs-search-clear"
                    aria-label="Clear search query"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  className="mobile-docs-search-close"
                  aria-label="Close documentation search"
                  onClick={closeSearch}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>

              <div
                id="mobile-docs-search-listbox"
                className="mobile-docs-search-body"
                role="listbox"
                aria-label="Documentation search results"
              >
                {!trimmedQuery ? (
                  <div className="mobile-docs-search-group">
                    <span className="mobile-docs-search-section-label">Quick Guides</span>
                    {QUICK_SEARCH_SHORTCUTS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={idx === activeResultIdx}
                        className={`mobile-docs-search-item${
                          idx === activeResultIdx ? ' is-selected' : ''
                        }`}
                        onMouseEnter={() => setActiveResultIdx(idx)}
                        onClick={() => handleSelectSearchTarget(item.id)}
                      >
                        <div className="mobile-docs-search-item-copy">
                          <strong>{item.title}</strong>
                          <span>{item.subtitle}</span>
                        </div>
                        <ArrowRight size={14} strokeWidth={1.85} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((res, idx) => (
                    <button
                      key={res.id}
                      type="button"
                      role="option"
                      aria-selected={idx === activeResultIdx}
                      className={`mobile-docs-search-item${
                        idx === activeResultIdx ? ' is-selected' : ''
                      }`}
                      onMouseEnter={() => setActiveResultIdx(idx)}
                      onClick={() => handleSelectSearchTarget(res.articleId, res.sectionId)}
                    >
                      <div className="mobile-docs-search-item-copy">
                        <div className="mobile-docs-search-item-top">
                          <strong>
                            <Highlighted text={res.title} query={searchQuery} />
                          </strong>
                          <span className="mobile-docs-search-item-cat">{res.subtitle}</span>
                        </div>
                        <p>
                          <Highlighted text={res.snippet} query={searchQuery} />
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="mobile-docs-search-empty">
                    <strong>No matching articles for “{searchQuery}”</strong>
                    <p>
                      Try searching for dock, widgets, telemetry, config, shortcuts, or Windows 11.
                    </p>
                  </div>
                )}
              </div>

              <div className="mobile-docs-search-foot">
                <span>
                  {trimmedQuery
                    ? `${searchResults.length} match${searchResults.length === 1 ? '' : 'es'}`
                    : 'Type to search guides, settings, & architecture'}
                </span>
                <span className="mobile-docs-search-hint">Esc to close</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        ref={rootRef}
        className="mobile-bottom-nav-root"
        aria-label="Mobile bottom navigation"
      >
        <div className="mobile-dock-row">
          <div className="mobile-nav-pill-wrap">
            {showMenuStage && !reduceMotion && (
              <div ref={stageRef} className="mobile-neck-stage" aria-hidden="true">
                <svg className="mobile-neck-defs" width="0" height="0">
                  <defs>
                    <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                      <path ref={clipPathRef} />
                    </clipPath>
                  </defs>
                </svg>
                <div
                  className="mobile-neck-glass-fill"
                  style={{
                    clipPath: `url(#${clipId})`,
                    WebkitClipPath: `url(#${clipId})`,
                  }}
                />
                <svg ref={outlineSvgRef} className="mobile-neck-outline">
                  <path ref={rimPathRef} className="mobile-neck-rim" />
                </svg>
              </div>
            )}

            {showMenuStage && (
              <div
                id="mobile-bottom-nav-panel"
                ref={panelRef}
                className={`mobile-nav-menu-panel${reduceMotion ? ' is-reduced-motion' : ''}`}
                role="menu"
                aria-label="Site destinations"
                style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
                onKeyDown={handlePanelKeyDown}
              >
                <div
                  className="mobile-nav-menu-head"
                  style={{ '--glass-i': MOBILE_NAV_ITEMS.length }}
                >
                  <span className="mobile-nav-menu-head-label">Navigation</span>
                  <span className="mobile-nav-menu-head-dot" aria-hidden="true" />
                </div>

                {MOBILE_NAV_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = item.id === activeId;
                  const cascadeIndex = MOBILE_NAV_ITEMS.length - 1 - idx;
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
                      style={{ '--glass-i': cascadeIndex }}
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
              </div>
            )}

            <div
              ref={pillRef}
              className={`mobile-nav-pill${showMenuStage && !reduceMotion ? ' is-neck-active' : ''}`}
            >
              <button
                ref={triggerRef}
                type="button"
                className="mobile-nav-trigger-btn"
                aria-expanded={isOpen}
                aria-controls="mobile-bottom-nav-panel"
                aria-haspopup="menu"
                aria-label={`Current location: ${activeItem.label}. Tap to open navigation menu.`}
                onClick={handleToggleTrigger}
              >
                <span className="mobile-nav-title-slot">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={activeItem.label}
                      className="mobile-nav-section-title"
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 8, filter: 'blur(4px)' }
                      }
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={
                        reduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -8, filter: 'blur(4px)' }
                      }
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 28, mass: 0.8 }
                      }
                    >
                      {activeItem.label}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <ChevronUp
                  size={14}
                  strokeWidth={2}
                  className={`mobile-nav-chevron${isOpen ? ' is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {isDocsView && (
            <button
              ref={searchTriggerRef}
              type="button"
              className={`mobile-dock-btn mobile-dock-search${
                isDocsSearchOpen ? ' is-active' : ''
              }`}
              aria-label="Search documentation"
              title="Search documentation"
              aria-expanded={isDocsSearchOpen}
              aria-controls="mobile-docs-search-dialog"
              onClick={handleToggleSearch}
            >
              <Search size={15} strokeWidth={1.9} aria-hidden="true" />
            </button>
          )}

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
                ref={progressBarRef}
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
                  strokeDashoffset: RING_CIRCUMFERENCE,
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
