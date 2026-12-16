import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Search } from 'lucide-react';
import {
  ACCENT_PRESETS,
  DOCK_EFFECTS,
  DOCK_LAUNCHERS,
  SETTINGS_CATEGORIES,
} from '../data/deryxen';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

export default function CustomizationSection() {
  const [selectedTab, setSelectedTab] = useState('effects');
  const [query, setQuery] = useState('');
  const [effect, setEffect] = useState('magnify');
  const [accent, setAccent] = useState(ACCENT_PRESETS[0]);
  const [blurEnabled, setBlurEnabled] = useState(true);
  const reduceMotion = useReducedMotion();

  const matchingTabs = query.trim()
    ? SETTINGS_CATEGORIES.filter(
        (tab) =>
          tab.label.toLowerCase().includes(query.trim().toLowerCase()) ||
          tab.note.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : SETTINGS_CATEGORIES;

  const activeCategory =
    SETTINGS_CATEGORIES.find((t) => t.id === selectedTab) ?? SETTINGS_CATEGORIES[0];
  const activeEffect = DOCK_EFFECTS.find((e) => e.id === effect) ?? DOCK_EFFECTS[0];

  return (
    <section className="section customize-section" id="customize" aria-labelledby="customize-title">
      <div className="container">
        <SectionReveal className="customize-header">
          <div>
            <p className="eyebrow-tag">03 · Customization Experience</p>
            <h2 className="section-heading" id="customize-title">
              Nine live-apply settings tabs. Zero modal dialogs.
            </h2>
          </div>
          <p className="section-copy">
            Modeled directly on Deryxen’s TypeScript settings workspace: search across categories,
            pick transform icon effects, and tune accent or surface blur with immediate JSON
            persistence.
          </p>
        </SectionReveal>

        <SectionReveal className="studio-frame" delay={0.06}>
          <div className="studio-settings">
            <div className="studio-nav">
              <div className="studio-search">
                <Search size={13} aria-hidden="true" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuery(val);
                    const found = SETTINGS_CATEGORIES.find((t) =>
                      t.label.toLowerCase().includes(val.trim().toLowerCase()),
                    );
                    if (found) setSelectedTab(found.id);
                  }}
                  placeholder="Search settings…"
                  aria-label="Search Deryxen settings tabs"
                />
                <kbd>Ctrl K</kbd>
              </div>

              <div className="studio-tabs" role="tablist" aria-label="Settings categories">
                {matchingTabs.map((tab) => {
                  const isActive = selectedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`studio-tab${isActive ? ' is-active' : ''}`}
                      onClick={() => setSelectedTab(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
                {matchingTabs.length === 0 && (
                  <span className="studio-empty">No matching category</span>
                )}
              </div>
            </div>

            <div className="studio-pane">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCategory.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: AUTH_EASE }}
                >
                  <div className="studio-pane-head">
                    <span className="studio-pane-kicker">Settings / {activeCategory.label}</span>
                    <span className="studio-pane-pill">Persists to config.json</span>
                  </div>
                  <h3 className="studio-pane-title">{activeCategory.label}</h3>
                  <p className="studio-pane-note">{activeCategory.note}</p>
                </motion.div>
              </AnimatePresence>

              <div className="studio-controls-grid">
                <div className="control-card">
                  <span className="control-title">Transform icon effect</span>
                  <div className="effect-pills" role="group" aria-label="Icon effect preset">
                    {DOCK_EFFECTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={effect === item.id ? 'is-active' : ''}
                        aria-pressed={effect === item.id}
                        onClick={() => setEffect(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="control-card">
                  <span className="control-title">Accent &amp; surface</span>
                  <div className="accent-row">
                    <div className="accent-swatches" role="group" aria-label="Accent color">
                      {ACCENT_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          className={`accent-swatch${accent.id === preset.id ? ' is-active' : ''}`}
                          style={{ backgroundColor: preset.hex }}
                          aria-label={preset.label}
                          aria-pressed={accent.id === preset.id}
                          onClick={() => setAccent(preset)}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      className={`blur-chip${blurEnabled ? ' is-on' : ''}`}
                      aria-pressed={blurEnabled}
                      onClick={() => setBlurEnabled((v) => !v)}
                    >
                      Blur {blurEnabled ? 'On' : 'Off'}
                    </button>
                  </div>
                </div>
              </div>

              <div
                className={`studio-live-dock${blurEnabled ? ' has-blur' : ''}`}
                style={{ '--preview-accent': accent.hex }}
              >
                <div className={`studio-dock-bar effect-${effect}`}>
                  {DOCK_LAUNCHERS.slice(0, 5).map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      className="studio-dock-tile"
                      aria-label={`Test ${activeEffect.label} on ${label}`}
                    >
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <p className="studio-live-caption">
                  Hover or focus a tile · <strong>{activeEffect.label}</strong> ({activeEffect.detail}) · {accent.label}
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
