import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EXPERIENCE_WORKFLOWS } from '../data/deryxen';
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

  const currentStep = EXPERIENCE_WORKFLOWS[activeStepIdx] || EXPERIENCE_WORKFLOWS[0];
  const ActiveIcon = currentStep.icon;

  const handleStepChange = (delta) => {
    setActiveStepIdx(
      (prev) => (prev + delta + EXPERIENCE_WORKFLOWS.length) % EXPERIENCE_WORKFLOWS.length,
    );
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
                  <span className="ff-eyebrow">System Maintenance Experience</span>
                  <h2 id="experience-heading" className="ff-section-title">
                    Built for clear, direct system upkeep on Windows 11
                  </h2>
                </div>
                <p className="ff-section-lead">
                  Switch between Deryxen&apos;s two core tools to see how Memory Optimizer and Drive
                  Cleaner organize everyday maintenance into focused, predictable steps.
                </p>
              </SectionReveal>

              <div className="ff-exp-part">
                <div
                  className="ff-exp-tabs"
                  role="tablist"
                  aria-label="Deryxen core maintenance tools"
                >
                  {EXPERIENCE_WORKFLOWS.map((step, index) => {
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
                  <div className="ff-exp-flow-pane">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentStep.id}
                        className="ff-exp-flow-card"
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: AUTH_EASE }}
                      >
                        <div className="ff-exp-flow-head">
                          <span className="ff-cap-duo-icon" aria-hidden="true">
                            <ActiveIcon size={17} strokeWidth={1.75} />
                          </span>
                          <div>
                            <span className="ff-exp-flow-kicker">{currentStep.meta}</span>
                            <h3 className="ff-exp-flow-name">{currentStep.tabLabel} Workflow</h3>
                          </div>
                          <span className="ff-status-tag is-ready">Available</span>
                        </div>

                        <ol className="ff-exp-flow-steps">
                          {currentStep.stages.map((stage) => (
                            <li key={stage.step} className="ff-exp-flow-step">
                              <span className="ff-exp-flow-step-num">{stage.step}</span>
                              <div>
                                <strong>{stage.label}</strong>
                                <p>{stage.detail}</p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </motion.div>
                    </AnimatePresence>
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
                          {currentStep.num} / 0{EXPERIENCE_WORKFLOWS.length} · {currentStep.meta}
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
                        Tool {currentStep.num} of 0{EXPERIENCE_WORKFLOWS.length}
                      </span>
                      <div className="ff-exp-pager-btns">
                        <button
                          type="button"
                          className="ff-exp-arrow-btn"
                          aria-label="Previous tool"
                          onClick={() => handleStepChange(-1)}
                        >
                          <ChevronLeft size={16} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="ff-exp-arrow-btn"
                          aria-label="Next tool"
                          onClick={() => handleStepChange(1)}
                        >
                          <ChevronRight size={16} aria-hidden="true" />
                        </button>
                      </div>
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
