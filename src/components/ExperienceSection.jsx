import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS, PRODUCT_AREAS, STORY_STEPS } from '../data/deryxen';
import DockStage from './DockStage';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

export default function ExperienceSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedAreaId, setSelectedAreaId] = useState(PRODUCT_AREAS[0].id);
  const stepRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)');
    if (!media.matches) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) {
              setActiveStepIdx(idx);
            }
          }
        });
      },
      { rootMargin: '-34% 0px -46% 0px', threshold: 0.1 },
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentStep = STORY_STEPS[activeStepIdx] || STORY_STEPS[0];
  const selectedArea =
    PRODUCT_AREAS.find((item) => item.id === selectedAreaId) || PRODUCT_AREAS[0];
  const SelectedIcon = selectedArea.icon;

  return (
    <section id="experience" className="ff-framed-band">
      <div className="container">
        <div className="ff-frame-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          {/* Sticky Narrative Walkthrough (freefall.run .how-inspired) */}
          <div className="ff-section-pad">
            <SectionReveal className="ff-section-intro-center">
              <span className="ff-eyebrow">How Deryxen Works</span>
              <h2 className="ff-section-title">
                A native Windows surface built to stay out of your way
              </h2>
              <p className="ff-section-lead">
                From application launching and live window tracking to lazy system widgets and
                token-based settings—each piece stays quiet until you ask for it.
              </p>
            </SectionReveal>

            <div className="ff-story-grid">
              <div className="ff-story-steps">
                {STORY_STEPS.map((step, index) => {
                  const isActive = index === activeStepIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      ref={(el) => {
                        stepRefs.current[index] = el;
                      }}
                      data-step-index={index}
                      className={`ff-story-step ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => setActiveStepIdx(index)}
                    >
                      <span className="ff-step-bar" aria-hidden="true">
                        {isActive && (
                          <motion.span
                            layoutId={reduceMotion ? undefined : 'ff-story-indicator'}
                            className="ff-step-bar-fill"
                            transition={{ duration: 0.3, ease: AUTH_EASE }}
                          />
                        )}
                      </span>
                      <div className="ff-step-body">
                        <div className="ff-step-meta-row">
                          <span className="ff-step-num">{step.num}</span>
                          <span className="ff-step-kicker">{step.meta}</span>
                        </div>
                        <h3 className="ff-step-title">{step.title}</h3>
                        <p className="ff-step-copy">{step.summary}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="ff-story-sticky">
                <div className="ff-story-canvas-frame">
                  <div className="ff-story-ambient" aria-hidden="true" />
                  <DockStage
                    edge={currentStep.edge}
                    effect={currentStep.effect}
                    showModules={currentStep.showModules}
                    showSettingsOverlay={currentStep.showSettingsOverlay}
                    activeSettingTab="Appearance"
                    caption={`${currentStep.num} · ${currentStep.meta}`}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="ff-hairline-divider" aria-hidden="true" />

          {/* Five Product Areas Workbench (#capabilities) */}
          <div id="capabilities" className="ff-section-pad">
            <SectionReveal className="ff-split-header">
              <div>
                <span className="ff-eyebrow">Product Scope</span>
                <h2 className="ff-section-title">Five capability pillars, tracked honestly</h2>
              </div>
              <p className="ff-section-lead">
                Every capability below maps directly to Deryxen’s repository documentation—separating
                working implementation from partial widgets and planned modules.
              </p>
            </SectionReveal>

            <div className="ff-capabilities-bench">
              <div className="ff-capability-list" role="tablist" aria-label="Deryxen product areas">
                {PRODUCT_AREAS.map((area) => {
                  const Icon = area.icon;
                  const active = area.id === selectedArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`ff-capability-row ${active ? 'is-active' : ''}`}
                      onClick={() => setSelectedAreaId(area.id)}
                    >
                      <span className="ff-cap-index">{area.index}</span>
                      <span className="ff-cap-icon">
                        <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="ff-cap-label">{area.title}</span>
                      <span
                        className={`ff-status-tag ${
                          area.status === 'Implemented' ? 'is-ready' : 'is-partial'
                        }`}
                      >
                        {area.status}
                      </span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.article
                  key={selectedArea.id}
                  className="ff-capability-sheet"
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: AUTH_EASE }}
                >
                  <div className="ff-sheet-ambient" aria-hidden="true" />
                  <div className="ff-sheet-inner">
                    <div className="ff-sheet-top">
                      <div className="ff-sheet-badge-group">
                        <span className="ff-sheet-icon-box">
                          <SelectedIcon size={20} strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <div>
                          <span className="ff-sheet-idx">Capability {selectedArea.index}</span>
                          <h3 className="ff-sheet-title">{selectedArea.title}</h3>
                        </div>
                      </div>
                      <span
                        className={`ff-status-tag ${
                          selectedArea.status === 'Implemented' ? 'is-ready' : 'is-partial'
                        }`}
                      >
                        {selectedArea.status}
                      </span>
                    </div>

                    <p className="ff-sheet-summary">{selectedArea.summary}</p>

                    <div className="ff-sheet-note">
                      <span className="ff-note-label">Repository Parity</span>
                      <p>{selectedArea.repoDetail}</p>
                    </div>

                    <div className="ff-chip-grid">
                      {selectedArea.chips.map((chip) => {
                        const isPlanned = chip.toLowerCase().includes('planned');
                        return (
                          <span
                            key={chip}
                            className={`ff-feature-chip ${isPlanned ? 'is-planned' : ''}`}
                          >
                            {chip}
                          </span>
                        );
                      })}
                    </div>

                    <div className="ff-sheet-foot">
                      <a
                        className="inline-link"
                        href={DOC_LINKS.parity}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Inspect docs/parity-matrix.md</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
