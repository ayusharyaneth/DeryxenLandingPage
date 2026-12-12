import { useState } from 'react';
import { Code2, Folder, Globe, Music2 } from 'lucide-react';

const ACCENTS = {
  azure: { dark: '#38bdf8', light: '#0284c7' },
  neutral: { dark: '#e4e4e7', light: '#18181b' },
};

const PREVIEW_ICONS = [Folder, Globe, Code2, Music2];

export default function AppearanceStudy() {
  const [mode, setMode] = useState('dark');
  const [accent, setAccent] = useState('azure');

  const previewStyle = {
    '--demo-bg': mode === 'dark' ? '#09090b' : '#fafafa',
    '--demo-surface': mode === 'dark' ? '#141419' : '#ffffff',
    '--demo-text': mode === 'dark' ? '#f4f4f5' : '#18181b',
    '--demo-muted': mode === 'dark' ? '#a1a1aa' : '#52525b',
    '--demo-border': mode === 'dark' ? 'rgba(255, 255, 255, 0.10)' : 'rgba(0, 0, 0, 0.09)',
    '--demo-accent': ACCENTS[accent][mode],
  };

  return (
    <div className="study-stage">
      <div className="stage-head">
        <span>Appearance</span>
        <span>Study / 03</span>
      </div>

      <div className="stage-body appearance-body">
        <div className="appearance-controls">
          <div className="control-group">
            <span className="control-label" id="appearance-mode-label">Mode</span>
            <div className="segmented" role="group" aria-labelledby="appearance-mode-label">
              <button
                type="button"
                aria-pressed={mode === 'dark'}
                onClick={() => setMode('dark')}
              >
                Dark
              </button>
              <button
                type="button"
                aria-pressed={mode === 'light'}
                onClick={() => setMode('light')}
              >
                Light
              </button>
            </div>
          </div>

          <div className="control-group">
            <span className="control-label" id="appearance-accent-label">Accent</span>
            <div className="swatches" role="group" aria-labelledby="appearance-accent-label">
              <button
                type="button"
                className="swatch swatch-azure"
                aria-label="Azure accent"
                aria-pressed={accent === 'azure'}
                onClick={() => setAccent('azure')}
              />
              <button
                type="button"
                className="swatch swatch-neutral"
                aria-label="Neutral accent"
                aria-pressed={accent === 'neutral'}
                onClick={() => setAccent('neutral')}
              />
            </div>
          </div>
        </div>

        <div className="appearance-preview" style={previewStyle}>
          <div className="preview-head">
            <span className="preview-dot" aria-hidden="true" />
            <span>Workspace preview</span>
          </div>
          <div className="preview-body">
            <div className="preview-card">
              <span className="preview-eyebrow">Focus session</span>
              <strong>Quiet workspace</strong>
              <span className="preview-bar" aria-hidden="true"><i /></span>
            </div>
            <div className="preview-dock" aria-hidden="true">
              {PREVIEW_ICONS.map((Icon, index) => (
                <span className={`preview-app${index === 0 ? ' is-active' : ''}`} key={index}>
                  <Icon size={15} strokeWidth={1.7} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="stage-foot">
        <span>Illustrative preview</span>
        <span>Appearance direction</span>
      </div>
    </div>
  );
}
