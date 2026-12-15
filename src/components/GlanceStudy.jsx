import { useState } from 'react';
import { Activity, Clock } from 'lucide-react';

export default function GlanceStudy() {
  const [lazyModules, setLazyModules] = useState(true);
  const [opacity, setOpacity] = useState(82);

  return (
    <div className="study-stage">
      <div className="stage-head">
        <span>Lazy dock modules</span>
        <span>Study / 02</span>
      </div>

      <div className="stage-body glance-body">
        <div className="insight-panel">
          <div className="panel-head">
            <Activity size={12} strokeWidth={1.8} aria-hidden="true" />
            <span>System meters</span>
          </div>

          <ul className="meters" aria-label="Illustrative dock module activity">
            <li>
              <span>CPU meter</span>
              <span className="meter" aria-hidden="true">
                <i style={{ width: lazyModules ? '46%' : '12%' }} />
              </span>
            </li>
            <li>
              <span>RAM usage</span>
              <span className="meter" aria-hidden="true">
                <i style={{ width: lazyModules ? '61%' : '18%' }} />
              </span>
            </li>
            <li>
              <span>Net I/O</span>
              <span className="meter" aria-hidden="true">
                <i style={{ width: lazyModules ? '34%' : '8%' }} />
              </span>
            </li>
          </ul>

          <p className="panel-note">
            <Clock size={10} aria-hidden="true" style={{ display: 'inline', marginRight: 5 }} />
            Clock · CPU · RAM · Net
          </p>
        </div>

        <div className="widget-stack">
          <div className="widget">
            <div className="widget-row">
              <span>Lazy polling</span>
              <button
                type="button"
                className="switch"
                role="switch"
                aria-checked={lazyModules}
                aria-label="Lazy module polling preview"
                onClick={() => setLazyModules((value) => !value)}
              >
                <span className="switch-thumb" />
              </button>
            </div>
            <span className="widget-note">
              {lazyModules ? 'Active · modules docked' : 'Idle · zero polling cost'}
            </span>
          </div>

          <div className="widget">
            <div className="widget-row">
              <span>Dock surface opacity</span>
              <span className="widget-value">{opacity}%</span>
            </div>
            <input
              className="range"
              type="range"
              min="45"
              max="100"
              step="1"
              value={opacity}
              aria-label="Dock surface opacity preview"
              onChange={(event) => setOpacity(Number(event.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="stage-foot">
        <span>Illustrative values</span>
        <span>Only polls when docked</span>
      </div>
    </div>
  );
}
