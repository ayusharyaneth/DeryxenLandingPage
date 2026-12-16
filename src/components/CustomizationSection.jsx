import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  ACCENT_PRESETS,
  DOCK_EDGES,
  DOCK_EFFECTS,
  SETTINGS_CATEGORIES,
} from '../data/deryxen';
import DockStage from './DockStage';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

export default function CustomizationSection() {
  const [edge, setEdge] = useState('bottom');
  const [effect, setEffect] = useState('magnify');
  const [accent, setAccent] = useState(ACCENT_PRESETS[0].hex);
  const [reflection, setReflection] = useState(true);
  const [showModules, setShowModules] = useState(true);
  const [glassOpacity, setGlassOpacity] = useState(74);
  const [activeTabId, setActiveTabId] = useState('appearance');
  const [query, setQuery] = useState('');
  const reduceMotion = useReducedMotion();

  const filteredCategories = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return SETTINGS_CATEGORIES;
    return SETTINGS_CATEGORIES.filter(
      (cat) =>
        cat.label.toLowerCase().includes(clean) ||
        cat.note.toLowerCase().includes(clean),
    );
  }, [query]);

  const activeCategory =
    filteredCategories.find((item) => item.id === activeTabId) ||
    filteredCategories[0] ||
    SETTINGS_CATEGORIES[0];

  const selectedEffectDetail =
    DOCK_EFFECTS.find((item) => item.id === effect)?.detail || '';

  return (
    <section id="customize" className="ff-framed-band">
      <div className="container">
        <div className="ff-frame-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad">
            <SectionReveal className="ff-split-header">
              <div>
                <span className="ff-eyebrow">Interactive Studio</span>
                <h2 className="ff-section-title">Tune the dock & live tokens yourself</h2>
              </div>
              <p className="ff-section-lead">
                Deryxen writes edges, hover transforms, --accent tokens, glass opacity, and inline
                modules cleanly into schema-versioned JSON—no manual config hunting required.
              </p>
            </SectionReveal>

            <div className="ff-studio-layout">
              {/* Left: Interactive Control Surface */}
              <div className="ff-studio-controls">
                <div className="ff-control-block">
                  <div className="ff-control-head">
                    <span className="ff-control-label">Monitor Edge</span>
                    <code className="ff-control-val">{edge}</code>
                  </div>
                  <div className="ff-segmented-row" role="group" aria-label="Monitor edge">
                    {DOCK_EDGES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`ff-seg-btn ${edge === item.id ? 'is-active' : ''}`}
                        aria-pressed={edge === item.id}
                        onClick={() => setEdge(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ff-control-block">
                  <div className="ff-control-head">
                    <span className="ff-control-label">Hover Transform Effect</span>
                    <code className="ff-control-val">{effect}</code>
                  </div>
                  <div className="ff-effect-grid" role="group" aria-label="Dock transform effect">
                    {DOCK_EFFECTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`ff-effect-btn ${effect === item.id ? 'is-active' : ''}`}
                        aria-pressed={effect === item.id}
                        onClick={() => setEffect(item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <p className="ff-control-hint">{selectedEffectDetail}</p>
                </div>

                <div className="ff-control-block">
                  <div className="ff-control-head">
                    <span className="ff-control-label">Accent Token (--accent)</span>
                    <code className="ff-control-val">{accent}</code>
                  </div>
                  <div className="ff-accent-row" role="group" aria-label="Accent color preset">
                    {ACCENT_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`ff-swatch-btn ${accent === preset.hex ? 'is-active' : ''}`}
                        aria-label={preset.label}
                        aria-pressed={accent === preset.hex}
                        onClick={() => setAccent(preset.hex)}
                      >
                        <span
                          className="ff-swatch-dot"
                          style={{ background: preset.hex }}
                          aria-hidden="true"
                        />
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ff-control-block">
                  <div className="ff-control-head">
                    <label htmlFor="glass-opacity-slider" className="ff-control-label">
                      Dock Surface Opacity
                    </label>
                    <code className="ff-control-val">{glassOpacity}%</code>
                  </div>
                  <input
                    id="glass-opacity-slider"
                    type="range"
                    min={45}
                    max={92}
                    step={1}
                    value={glassOpacity}
                    onChange={(e) => setGlassOpacity(Number(e.target.value))}
                    className="ff-range-input"
                  />
                  <div className="ff-toggle-pair">
                    <button
                      type="button"
                      className={`ff-check-pill ${reflection ? 'is-on' : ''}`}
                      aria-pressed={reflection}
                      onClick={() => setReflection((prev) => !prev)}
                    >
                      <Sparkles size={13} aria-hidden="true" />
                      <span>Reflections: {reflection ? 'On' : 'Off'}</span>
                    </button>
                    <button
                      type="button"
                      className={`ff-check-pill ${showModules ? 'is-on' : ''}`}
                      aria-pressed={showModules}
                      onClick={() => setShowModules((prev) => !prev)}
                    >
                      <SlidersHorizontal size={13} aria-hidden="true" />
                      <span>Inline Modules: {showModules ? 'On' : 'Off'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Live Responsive Stage + 9-Tab Settings Explorer */}
              <div className="ff-studio-preview-col">
                <DockStage
                  edge={edge}
                  effect={effect}
                  accent={accent}
                  reflection={reflection}
                  glassOpacity={glassOpacity}
                  showModules={showModules}
                  showSettingsOverlay={activeCategory.id === 'appearance'}
                  activeSettingTab={activeCategory.label}
                  caption={`Live Tokens · --accent ${accent} · ${edge}`}
                />

                <div className="ff-settings-explorer">
                  <div className="ff-explorer-head">
                    <div className="ff-explorer-title-wrap">
                      <span className="ff-explorer-eyebrow">9-Tab Settings Shell</span>
                      <span className="ff-explorer-sub">Filter & inspect configuration tabs</span>
                    </div>
                    <label className="ff-search-box">
                      <Search size={13} aria-hidden="true" />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search settings (Ctrl+K)..."
                        aria-label="Filter Deryxen settings tabs"
                      />
                    </label>
                  </div>

                  <div className="ff-tabs-scroller" role="tablist" aria-label="Settings tabs">
                    {filteredCategories.map((cat) => {
                      const isActive = cat.id === activeCategory.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`ff-tab-pill ${isActive ? 'is-active' : ''}`}
                          onClick={() => setActiveTabId(cat.id)}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                    {filteredCategories.length === 0 && (
                      <span className="ff-no-results">No matching tab for “{query}”.</span>
                    )}
                  </div>

                  <motion.div
                    key={activeCategory.id}
                    className="ff-tab-detail"
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: AUTH_EASE }}
                  >
                    <div className="ff-tab-detail-head">
                      <strong>{activeCategory.label}</strong>
                      <span
                        className={`ff-status-tag ${
                          activeCategory.badge === 'Partial' ? 'is-partial' : 'is-ready'
                        }`}
                      >
                        {activeCategory.badge}
                      </span>
                    </div>
                    <p>{activeCategory.note}</p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
