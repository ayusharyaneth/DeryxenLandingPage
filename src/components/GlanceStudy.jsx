import { useState } from 'react';
import { Activity } from 'lucide-react';

export default function GlanceStudy() {
  const [quiet, setQuiet] = useState(true);
  const [brightness, setBrightness] = useState(70);

  return (
    <div className="study-stage">
      <div className="stage-head">
        <span>Desktop surfaces</span>
        <span>Study / 02</span>
      </div>

      <div className="stage-body glance-body">
        <div className="insight-panel">
          <div className="panel-head">
            <Activity size={12} strokeWidth={1.8} aria-hidden="true" />
            <span>System insights</span>
          </div>

          <ul className="meters" aria-label="Illustrative system activity">
            <li>
              <span>Processor</span>
              <span className="meter" aria-hidden="true"><i style={{ width: '58%' }} /></span>
            </li>
            <li>
              <span>Memory</span>
              <span className="meter" aria-hidden="true"><i style={{ width: '42%' }} /></span>
            </li>
            <li>
              <span>Storage</span>
              <span className="meter" aria-hidden="true"><i style={{ width: '71%' }} /></span>
            </li>
          </ul>

          <p className="panel-note">Illustrative values</p>
        </div>

        <div className="widget-stack">
          <div className="widget">
            <div className="widget-row">
              <span>Do not disturb</span>
              <button
                type="button"
                className="switch"
                role="switch"
                aria-checked={quiet}
                aria-label="Do not disturb preview"
                onClick={() => setQuiet((value) => !value)}
              >
                <span className="switch-thumb" />
              </button>
            </div>
            <span className="widget-note">{quiet ? 'On · quiet workspace' : 'Off · notifications allowed'}</span>
          </div>

          <div className="widget">
            <div className="widget-row">
              <span>Display brightness</span>
              <span className="widget-value">{brightness}%</span>
            </div>
            <input
              className="range"
              type="range"
              min="20"
              max="100"
              step="5"
              value={brightness}
              aria-label="Display brightness preview"
              onChange={(event) => setBrightness(Number(event.target.value))}
            />
          </div>
        </div>
      </div>

      <div className="stage-foot">
        <span>Illustrative values</span>
        <span>Not live system data</span>
      </div>
    </div>
  );
}
