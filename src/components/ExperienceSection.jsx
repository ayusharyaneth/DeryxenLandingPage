import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STORY_STEPS } from '../data/deryxen';
import DockStage from './DockStage';
import MobileExperienceView from './MobileExperienceView';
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
                    Designed for Windows workflows that stay unobtrusive
                  </h2>
                </div>
                <p className="ff-section-lead">
                  Inspect how Deryxen launches apps, surfaces lazy inline telemetry, reserves monitor
                  appbar space, and applies tokens live across nine settings tabs.
                </p>
              </SectionReveal>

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
                      <h3 className="ff-exp-spec-title">{currentStep.title}</h3>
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
          )}
        </div>
      </div>
    </section>
  );
}
