import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY_STEPS } from '../data/deryxen';
import DockStage from './DockStage';
import MobileExperienceView from './MobileExperienceView';
import StudioWorkbench from './StudioWorkbench';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

const MOBILE_EXPERIENCE_QUERY = '(max-width: 767px)';

function useIsMobileExperience() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(MOBILE_EXPERIENCE_QUERY).matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mql = window.matchMedia(MOBILE_EXPERIENCE_QUERY);
    const onChange = (event) => setIsMobile(event.matches);
    setIsMobile(mql.matches);
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, []);

  return isMobile;
}

export default function ExperienceSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileExperience();

  const currentStep = STORY_STEPS[activeStepIdx] || STORY_STEPS[0];

  const handleStepChange = (delta) => {
    setActiveStepIdx((prev) => (prev + delta + STORY_STEPS.length) % STORY_STEPS.length);
  };

  return (
    <section id="experience" className="ff-framed-band" aria-labelledby="experience-heading">
      <div className="container">
        <div className="ff-frame-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          {isMobile ? (
            <MobileExperienceView />
          ) : (
            <div className="ff-section-pad ff-exp-pad">
              <SectionReveal className="ff-split-header">
                <div>
                  <span className="ff-eyebrow">Desktop Experience</span>
                  <h2 id="experience-heading" className="ff-section-title">
                    Designed for Windows workflows—and shaped around your setup
                  </h2>
                </div>
                <p className="ff-section-lead">
                  Explore how Deryxen launches apps, surfaces lazy inline telemetry, and places
                  docks across monitor edges, then customize every visual token interactively.
                </p>
              </SectionReveal>

              {/* Part 01: Core Desktop Workflow Showcase */}
              <div className="ff-exp-part">
                <div className="ff-exp-part-head">
                  <span className="ff-exp-part-num">01</span>
                  <div className="ff-exp-part-copy">
                    <h3 className="ff-exp-part-title">Workflow Walkthrough</h3>
                    <p className="ff-exp-part-sub">
                      Inspect task enumeration, on-demand telemetry polling, and reserved appbar space.
                    </p>
                  </div>
                </div>

                <div
                  className="ff-exp-tabs"
                  role="tablist"
                  aria-label="Deryxen desktop experience workflows"
                >
                  {STORY_STEPS.map((step, index) => {
                    const active = index === activeStepIdx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`ff-exp-tab ${active ? 'is-active' : ''}`}
                        onClick={() => setActiveStepIdx(index)}
                      >
                        <span className="ff-exp-tab-num">{step.num}</span>
                        <span className="ff-exp-tab-label">{step.tabLabel}</span>
                        {active && (
                          <motion.span
                            layoutId={reduceMotion ? undefined : 'ff-exp-tab-bar'}
                            className="ff-exp-tab-indicator"
                            transition={{ duration: 0.26, ease: AUTH_EASE }}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="ff-exp-workbench">
                  <div className="ff-exp-stage-pane">
                    <DockStage
                      edge={currentStep.edge}
                      effect={currentStep.effect}
                      showModules={currentStep.showModules}
                      showSettingsOverlay={currentStep.showSettingsOverlay}
                      activeSettingTab="Appearance"
                      caption={`${currentStep.num} · ${currentStep.meta}`}
                    />
                  </div>

                  <div className="ff-exp-spec-pane">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStep.id}
                        className="ff-exp-spec-body"
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: AUTH_EASE }}
                      >
                        <span className="ff-exp-spec-kicker">
                          {currentStep.num} / 0{STORY_STEPS.length} · {currentStep.meta}
                        </span>
                        <h4 className="ff-exp-spec-title">{currentStep.title}</h4>
                        <p className="ff-exp-spec-copy">{currentStep.summary}</p>

                        <dl className="ff-exp-specs">
                          {currentStep.specs.map(([key, val]) => (
                            <div key={key} className="ff-exp-spec-row">
                              <dt>{key}</dt>
                              <dd>{val}</dd>
                            </div>
                          ))}
                        </dl>
                      </motion.div>
                    </AnimatePresence>

                    <div className="ff-exp-pager">
                      <span className="ff-exp-pager-count">
                        Workflow {currentStep.num} of 0{STORY_STEPS.length}
                      </span>
                      <div className="ff-exp-pager-btns">
                        <button
                          type="button"
                          className="ff-exp-arrow-btn"
                          aria-label="Previous workflow"
                          onClick={() => handleStepChange(-1)}
                        >
                          <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="ff-exp-arrow-btn"
                          aria-label="Next workflow"
                          onClick={() => handleStepChange(1)}
                        >
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Part 02: Interactive Dock & Token Studio */}
              <div className="ff-exp-part ff-exp-part-studio">
                <div className="ff-exp-part-head">
                  <span className="ff-exp-part-num">02</span>
                  <div className="ff-exp-part-copy">
                    <h3 className="ff-exp-part-title">Interactive Customization Studio</h3>
                    <p className="ff-exp-part-sub">
                      Tune dock edges, hover transforms, --accent hex presets, opacity sliders, and
                      inspect the 9-tab Settings shell live.
                    </p>
                  </div>
                </div>

                <StudioWorkbench />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
