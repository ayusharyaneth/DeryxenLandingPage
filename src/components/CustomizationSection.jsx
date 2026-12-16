import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import {
  ACCENT_PRESETS,
  DOCK_EDGES,
  DOCK_EFFECTS,
  SETTINGS_CATEGORIES,
} from '../data/deryxen';
import DockStage from './DockStage';
import MobileCustomizeView from './MobileCustomizeView';
import { AUTH_EASE, SectionReveal } from './MotionPrimitives';

const MOBILE_CUSTOMIZE_QUERY = '(max-width: 767px)';

function useIsMobileCustomize() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(MOBILE_CUSTOMIZE_QUERY).matches
      : false,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mql = window.matchMedia(MOBILE_CUSTOMIZE_QUERY);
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

const DEFAULTS = {
  edge: 'bottom',
  effect: 'magnify',
  accent: ACCENT_PRESETS[0].hex,
  reflection: true,
  showModules: true,
  glassOpacity: 74,
};

function badgeToneClass(badge) {
  if (badge === 'Available') return 'is-ready';
  if (badge === 'In Development' || badge === 'Partial') return 'is-partial';
  return 'is-version-pill';
}

export default function CustomizationSection() {
  const [edge, setEdge] = useState(DEFAULTS.edge);
  const [effect, setEffect] = useState(DEFAULTS.effect);
  const [accent, setAccent] = useState(DEFAULTS.accent);
  const [reflection, setReflection] = useState(DEFAULTS.reflection);
  const [showModules, setShowModules] = useState(DEFAULTS.showModules);
  const [glassOpacity, setGlassOpacity] = useState(DEFAULTS.glassOpacity);
  const [activeTabId, setActiveTabId] = useState('appearance');
  const [query, setQuery] = useState('');
  const reduceMotion = useReducedMotion();
  const isMobile = useIsMobileCustomize();

  const isModified =
    edge !== DEFAULTS.edge ||
    effect !== DEFAULTS.effect ||
    accent !== DEFAULTS.accent ||
    reflection !== DEFAULTS.reflection ||
    showModules !== DEFAULTS.showModules ||
    glassOpacity !== DEFAULTS.glassOpacity;

  const handleReset = () => {
    setEdge(DEFAULTS.edge);
    setEffect(DEFAULTS.effect);
    setAccent(DEFAULTS.accent);
    setReflection(DEFAULTS.reflection);
    setShowModules(DEFAULTS.showModules);
    setGlassOpacity(DEFAULTS.glassOpacity);
  };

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
  const selectedAccentLabel =
    ACCENT_PRESETS.find((item) => item.hex === accent)?.label || accent;

  return (
    <section id="customize" className="ff-framed-band" aria-labelledby="customize-heading">
      <div className="container">
        <div className="ff-frame-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          {isMobile ? (
            <MobileCustomizeView />
          ) : (
            <div className="ff-section-pad ff-studio-pad">
            <SectionReveal className="ff-split-header">
              <div>
                <span className="ff-eyebrow">Interactive Studio</span>
                <h2 id="customize-heading" className="ff-section-title">
                  Tune the dock &amp; live tokens yourself
                </h2>
              </div>
              <p className="ff-section-lead">
                Adjust monitor edge, hover transform, <code>--accent</code> color, glass opacity,
                reflections, and inline modules in real time, then inspect each category of the
                nine-tab settings shell.
              </p>
            </SectionReveal>

            <div className="ff-studio-workbench">
              <div className="ff-studio-main">
                {/* Primary Live Preview Stage */}
                <div className="ff-studio-stage-pane">
                  <DockStage
                    edge={edge}
                    effect={effect}
                    accent={accent}
                    reflection={reflection}
                    glassOpacity={glassOpacity}
                    showModules={showModules}
                    showSettingsOverlay={activeCategory.id === 'appearance'}
                    activeSettingTab={activeCategory.label}
                    caption="Deryxen Dock · Live Preview"
                  />

                  <div className="ff-studio-token-strip" aria-label="Active dock token values">
                    <div className="ff-token-pair">
                      <span>--accent</span>
                      <code>{accent}</code>
                    </div>
                    <div className="ff-token-pair">
                      <span>--dock-bg</span>
                      <code>{(glassOpacity / 100).toFixed(2)}</code>
                    </div>
                    <div className="ff-token-pair">
                      <span>edge</span>
                      <code>{edge}</code>
                    </div>
                    <div className="ff-token-pair">
                      <span>effect</span>
                      <code>{effect}</code>
                    </div>
                  </div>
                </div>

                {/* Hairline-Divided Token & Surface Controls */}
                <aside className="ff-studio-inspector" aria-label="Dock customization controls">
                  <div className="ff-inspector-top">
                    <span className="ff-inspector-kicker">Token Controls</span>
                    {isModified ? (
                      <button
                        type="button"
                        className="ff-inspector-reset"
                        onClick={handleReset}
                      >
                        <RotateCcw size={12} aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    ) : (
                      <span className="ff-inspector-default">Defaults active</span>
                    )}
                  </div>

                  <div className="ff-studio-rows">
                    <div className="ff-studio-row">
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

                    <div className="ff-studio-row">
                      <div className="ff-control-head">
                        <span className="ff-control-label">Hover Transform</span>
                        <code className="ff-control-val">{effect}</code>
                      </div>
                      <div
                        className="ff-effect-grid"
                        role="group"
                        aria-label="Dock transform effect"
                      >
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

                    <div className="ff-studio-row">
                      <div className="ff-control-head">
                        <span className="ff-control-label">Accent Token (--accent)</span>
                        <code className="ff-control-val">{selectedAccentLabel}</code>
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

                    <div className="ff-studio-row">
                      <div className="ff-control-head">
                        <label htmlFor="glass-opacity-slider" className="ff-control-label">
                          Surface Opacity &amp; Modules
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
                </aside>
              </div>

              {/* Integrated 9-Tab Settings Directory */}
              <div className="ff-studio-tabs-band">
                <div className="ff-explorer-head">
                  <div className="ff-explorer-title-wrap">
                    <span className="ff-explorer-eyebrow">9-Tab Settings Shell</span>
                    <span className="ff-explorer-sub">
                      Inspect configuration tabs written to schema-versioned JSON
                    </span>
                  </div>
                  <label className="ff-search-box">
                    <Search size={13} aria-hidden="true" />
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Filter settings (Ctrl+K)..."
                      aria-label="Filter Deryxen settings tabs"
                    />
                  </label>
                </div>

                <div className="ff-tabs-scroller" role="tablist" aria-label="Settings tabs">
                  {filteredCategories.map((cat, idx) => {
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
                        <span className="ff-tab-idx" aria-hidden="true">
                          0{idx + 1}
                        </span>
                        <span>{cat.label}</span>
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
                    <div className="ff-tab-detail-title">
                      <strong>{activeCategory.label}</strong>
                      {activeCategory.id === 'appearance' && (
                        <span className="ff-tab-preview-note">Previewing inside stage</span>
                      )}
                    </div>
                    <span className={`ff-status-tag ${badgeToneClass(activeCategory.badge)}`}>
                      {activeCategory.badge}
                    </span>
                  </div>
                  <p>{activeCategory.note}</p>
                </motion.div>
              </div>
            </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
