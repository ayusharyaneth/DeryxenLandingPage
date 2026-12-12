import { useState } from 'react';
import { DOCK_APPS } from '../content';

export default function DockStudy() {
  const [selected, setSelected] = useState('code');
  const [preview, setPreview] = useState(null);
  const current = DOCK_APPS.find((app) => app.id === (preview ?? selected)) ?? DOCK_APPS[0];

  return (
    <div className="study-stage">
      <div className="stage-head">
        <span>Application dock</span>
        <span>Study / 01</span>
      </div>

      <div className="stage-body dock-stage-body">
        <div className="dock" role="group" aria-label="Application dock study">
          {DOCK_APPS.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className="dock-app"
              aria-label={name}
              aria-pressed={selected === id}
              onClick={() => setSelected(id)}
              onMouseEnter={() => setPreview(id)}
              onMouseLeave={() => setPreview(null)}
              onFocus={() => setPreview(id)}
              onBlur={() => setPreview(null)}
            >
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
            </button>
          ))}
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
        <span>Direction study</span>
        <span>Not a screenshot</span>
      </div>
    </div>
  );
}
