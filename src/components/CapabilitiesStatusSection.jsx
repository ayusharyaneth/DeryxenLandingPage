import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { PRODUCT_AREAS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

const CARD_META = {
  dock: { layer: 'deryxen-platform · Win32', tag: '44px tiles · 4 edges' },
  personalization: { layer: 'Config v2 · 9 Tabs', tag: 'Live CSS tokens' },
  widgets: { layer: 'ModulesConfig · Lazy', tag: 'Zero idle polling' },
  insights: { layer: 'stats.rs · Telemetry', tag: 'CPU · RAM · Net' },
  shortcuts: { layer: 'Global Hotkey & Tray', tag: 'Ctrl+Space · Ctrl+F11' },
  platform: { layer: 'Cargo v0.1.0 · MIT', tag: 'Win 11 x86-64 / ARM64' },
};

function statusBadgeClass(state) {
  if (state === 'Available') return 'is-ready';
  if (state === 'In Development' || state === 'Early Dev') return 'is-partial';
  return 'is-planned-pill';
}

export default function CapabilitiesStatusSection() {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const animRafRef = useRef(0);
  const lockSyncRef = useRef(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const reduceMotion = useReducedMotion();

  const totalCards = PRODUCT_AREAS.length;

  const cancelScrollAnim = useCallback(() => {
    if (animRafRef.current) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = 0;
    }
    lockSyncRef.current = false;
    if (trackRef.current) {
      trackRef.current.style.scrollSnapType = '';
    }
  }, []);

  const updateScrollBounds = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = track.scrollLeft;
    setCanPrev(left > 6);
    setCanNext(left < maxScroll - 6);
  }, []);

  const syncFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    updateScrollBounds();
    if (lockSyncRef.current) return;

    const cards = cardRefs.current.filter(Boolean);
    if (cards.length === 0) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const left = track.scrollLeft;

    if (maxScroll > 4 && left >= maxScroll - 4) {
      setActiveIndex((prev) => (prev >= cards.length - 2 ? prev : cards.length - 1));
      return;
    }

    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < cards.length; i++) {
      const diff = Math.abs(cards[i].offsetLeft - left);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }
    setActiveIndex(closest);
  }, [updateScrollBounds]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    updateScrollBounds();
    let scrollRaf = 0;
    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = 0;
          syncFromScroll();
        });
      }
    };

    const onResize = () => updateScrollBounds();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(track);
    }

    return () => {
      cancelScrollAnim();
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, [cancelScrollAnim, syncFromScroll, updateScrollBounds]);

  const scrollToIndex = useCallback(
    (nextIndex) => {
      const track = trackRef.current;
      const cards = cardRefs.current;
      if (!track || !cards[nextIndex]) return;

      const clamped = Math.max(0, Math.min(totalCards - 1, nextIndex));
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(cards[clamped].offsetLeft, maxScroll);

      cancelScrollAnim();
      setActiveIndex(clamped);

      if (reduceMotion) {
        track.scrollLeft = targetLeft;
        updateScrollBounds();
        return;
      }

      const startLeft = track.scrollLeft;
      const delta = targetLeft - startLeft;
      if (Math.abs(delta) < 1) {
        updateScrollBounds();
        return;
      }

      lockSyncRef.current = true;
      track.style.scrollSnapType = 'none';
      const duration = 380;
      const startTime = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Smooth cubic-out curve matching AUTH_EASE feel
        const eased = 1 - Math.pow(1 - t, 3);
        track.scrollLeft = startLeft + delta * eased;
        updateScrollBounds();

        if (t < 1) {
          animRafRef.current = window.requestAnimationFrame(step);
        } else {
          animRafRef.current = 0;
          track.scrollLeft = targetLeft;
          track.style.scrollSnapType = '';
          lockSyncRef.current = false;
          updateScrollBounds();
        }
      };

      animRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelScrollAnim, reduceMotion, totalCards, updateScrollBounds],
  );

  const handleStep = (dir) => {
    scrollToIndex(activeIndex + dir);
  };

  // Mouse drag-to-slide for desktop pointers (touches rely on native swipe)
  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target.closest('button, a')) return;
    const track = trackRef.current;
    if (!track) return;

    cancelScrollAnim();
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active || !track) return;

    const dx = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(dx) > 5) {
      drag.moved = true;
      setIsDragging(true);
      track.style.scrollSnapType = 'none';
      track.setPointerCapture?.(e.pointerId);
    }

    if (drag.moved) {
      track.scrollLeft = drag.startScrollLeft - dx;
      updateScrollBounds();
    }
  };

  const endPointerDrag = (e) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag.active) return;

    const wasMoved = drag.moved;
    drag.active = false;
    drag.moved = false;
    setIsDragging(false);

    if (track) {
      track.style.scrollSnapType = '';
      if (wasMoved && track.hasPointerCapture?.(e.pointerId)) {
        track.releasePointerCapture(e.pointerId);
      }
      syncFromScroll();
    }
  };

  const handleTrackKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (canNext) handleStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (canPrev) handleStep(-1);
    }
  };

  return (
    <section id="capabilities" className="ff-framed-band" aria-labelledby="cap-status-heading">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad ff-cap-pad">
            <SectionReveal className="ff-cap-head-band">
              <div>
                <span className="ff-eyebrow">Capabilities &amp; Release Status</span>
                <h2 id="cap-status-heading" className="ff-section-title">
                  What Deryxen brings to Windows 11
                </h2>
              </div>

              <div className="ff-cap-head-right">
                <p className="ff-section-lead">
                  Core launching and token personalization are active in the v0.1.0 workspace,
                  while modular desktop widgets, telemetry popouts, and automation remain underway.
                </p>
                <div className="ff-cap-legend" aria-label="Capability status legend">
                  <span className="ff-status-tag is-ready">Available</span>
                  <span className="ff-status-tag is-partial">In Development</span>
                  <span className="ff-status-tag is-planned-pill">Planned</span>
                </div>
              </div>
            </SectionReveal>

            <div
              className="ff-cap-carousel"
              role="region"
              aria-roledescription="carousel"
              aria-label="Deryxen capabilities and implementation status"
            >
              <div
                ref={trackRef}
                className={`ff-cap-track ${isDragging ? 'is-dragging' : ''}`}
                tabIndex={0}
                onKeyDown={handleTrackKeyDown}
                onTouchStart={cancelScrollAnim}
                onWheel={cancelScrollAnim}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={endPointerDrag}
                onPointerCancel={endPointerDrag}
              >
                {PRODUCT_AREAS.map((area, idx) => {
                  const Icon = area.icon;
                  const meta = CARD_META[area.id];
                  const isActive = idx === activeIndex;

                  return (
                    <article
                      key={area.id}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={`ff-cap-card ${isActive ? 'is-active' : ''}`}
                      onClick={() => {
                        if (!dragRef.current.moved) scrollToIndex(idx);
                      }}
                    >
                      <div className="ff-cap-card-top">
                        <span className="ff-cap-card-index">{area.index}</span>
                        <span className={`ff-status-tag ${statusBadgeClass(area.status)}`}>
                          {area.status}
                        </span>
                      </div>

                      <div className="ff-cap-card-title-row">
                        <span className="ff-cap-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <h3 className="ff-cap-card-title">{area.title}</h3>
                      </div>

                      {meta && (
                        <div className="ff-cap-card-meta">
                          <code>{meta.layer}</code>
                          <span>{meta.tag}</span>
                        </div>
                      )}

                      <p className="ff-cap-card-summary">{area.summary}</p>

                      <ul className="ff-cap-spec-list">
                        {area.items.map((item) => (
                          <li key={item.label} className="ff-cap-spec-row">
                            <span className="ff-cap-spec-name">{item.label}</span>
                            <span className={`ff-status-tag ${statusBadgeClass(item.state)}`}>
                              {item.state}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              <div className="ff-cap-controls">
                <div className="ff-cap-dots" role="tablist" aria-label="Capability card pagination">
                  {PRODUCT_AREAS.map((area, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={area.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Slide ${idx + 1} of ${totalCards}: ${area.title}`}
                        className={`ff-cap-dot-btn ${isCurrent ? 'is-active' : ''}`}
                        onClick={() => scrollToIndex(idx)}
                      >
                        <span className="ff-cap-dot-pill" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <div className="ff-cap-nav-right">
                  <span className="ff-cap-counter" aria-live="polite">
                    0{activeIndex + 1} / 0{totalCards}
                  </span>
                  <div className="ff-cap-arrows">
                    <button
                      type="button"
                      className="ff-cap-arrow-btn"
                      aria-label="Previous capability card"
                      disabled={!canPrev}
                      onClick={() => handleStep(-1)}
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="ff-cap-arrow-btn"
                      aria-label="Next capability card"
                      disabled={!canNext}
                      onClick={() => handleStep(1)}
                    >
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
