import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DOCK_APPS, DOCK_EFFECTS } from '../content';

export default function DockStudy() {
  const [selected, setSelected] = useState('code');
  const [preview, setPreview] = useState(null);
  const [effect, setEffect] = useState('magnify');
  const reduceMotion = useReducedMotion();
  const activeId = preview ?? selected;
  const current = DOCK_APPS.find((app) => app.id === activeId) ?? DOCK_APPS[0];
  const currentEffect = DOCK_EFFECTS.find((e) => e.id === effect) ?? DOCK_EFFECTS[0];

  return (
    <div className="study-stage">
      <div className="stage-head">
        <span>Application dock</span>
        <div className="stage-effects" role="group" aria-label="Icon hover effect">
          {DOCK_EFFECTS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={`stage-effect-btn${effect === id ? ' is-active' : ''}`}
              aria-pressed={effect === id}
              onClick={() => setEffect(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="stage-body dock-stage-body">
        <div className={`dock dock-effect-${effect}`} role="group" aria-label="Application dock study">
          {DOCK_APPS.map(({ id, name, icon: Icon }) => {
            const isSelected = selected === id;
            return (
              <button
                key={id}
                type="button"
                className="dock-app"
                aria-label={name}
                aria-pressed={isSelected}
                onClick={() => setSelected(id)}
                onMouseEnter={() => setPreview(id)}
                onMouseLeave={() => setPreview(null)}
                onFocus={() => setPreview(id)}
                onBlur={() => setPreview(null)}
              >
                <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                {isSelected && (
                  <motion.span
                    className="dock-app-indicator"
                    layoutId={reduceMotion ? undefined : 'dock-study-indicator'}
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <p className="dock-readout">
          <span className="dock-readout-label">
            {preview && preview !== selected ? 'Hovering' : 'Selected'}
          </span>
          <strong>{current.name}</strong>
          <span className="dock-readout-note">{current.note}</span>
        </p>
      </div>

      <div className="stage-foot">
        <span>Effect: {currentEffect.label} · {currentEffect.note}</span>
        <span>Study / 01</span>
      </div>
    </div>
  );
}
