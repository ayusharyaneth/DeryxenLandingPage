import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { STORY_STEPS } from '../data/deryxen';
import DockStage from './DockStage';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

export default function ExperienceSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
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
        </div>
      </div>
    </section>
  );
}
