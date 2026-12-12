import {
  Activity,
  Code2,
  Folder,
  Globe,
  Keyboard,
  Music2,
  Palette,
  PanelsTopLeft,
  Settings2,
  SquareTerminal,
} from 'lucide-react';

const DOCK_ICONS = [
  { icon: Folder, label: 'Files' },
  { icon: Globe, label: 'Browser' },
  { icon: Code2, label: 'Code' },
  { icon: SquareTerminal, label: 'Terminal' },
  { icon: Music2, label: 'Music' },
  { icon: Settings2, label: 'Settings' },
];

export default function WorkspaceStudy() {
  return (
    <div className="study">
      <div
        className="study-frame"
        role="img"
        aria-label="Illustrative interface study of the planned Deryxen desktop: an application dock, desktop widgets, system insights, shortcuts and appearance options. This is a direction study, not a screenshot of released software."
      >
        <div className="study-head" aria-hidden="true">
          <span className="study-brand">
            <span className="study-mark">D</span> Deryxen
          </span>
          <span className="study-meta">Workspace study <b>01</b></span>
        </div>

        <div className="study-canvas">
          <div className="study-columns" aria-hidden="true">
            <div className="study-col study-col-left">
              <div className="study-card">
                <div className="study-card-head">
                  <Palette size={11} strokeWidth={1.8} />
                  <span>Appearance</span>
                  <i>04</i>
                </div>
                <div className="study-swatches">
                  <i style={{ background: '#38bdf8' }} />
                  <i style={{ background: '#e4e4e7' }} />
                  <i style={{ background: '#71717a' }} />
                </div>
                <p className="study-card-note">Theme and accent options</p>
              </div>

              <div className="study-card">
                <div className="study-card-head">
                  <Keyboard size={11} strokeWidth={1.8} />
                  <span>Shortcuts</span>
                  <i>05</i>
                </div>
                <div className="study-keys">
                  <span>Win</span>
                  <span>Space</span>
                </div>
                <p className="study-card-note">Everyday actions, closer</p>
              </div>
            </div>

            <div className="study-col study-col-right">
              <div className="study-card">
                <div className="study-card-head">
                  <Activity size={11} strokeWidth={1.8} />
                  <span>System insights</span>
                  <i>03</i>
                </div>
                <div className="study-meters">
                  <span className="study-meter"><i style={{ width: '62%' }} /></span>
                  <span className="study-meter"><i style={{ width: '44%' }} /></span>
                  <span className="study-meter"><i style={{ width: '30%' }} /></span>
                </div>
                <p className="study-card-note">Activity at a glance</p>
              </div>

              <div className="study-card">
                <div className="study-card-head">
                  <PanelsTopLeft size={11} strokeWidth={1.8} />
                  <span>Widgets</span>
                  <i>02</i>
                </div>
                <div className="study-widget-row">
                  <span className="study-pill">Focus</span>
                  <span className="study-toggle"><i /></span>
                </div>
                <div className="study-widget-row">
                  <span className="study-pill">Display</span>
                  <span className="study-slider"><i /></span>
                </div>
              </div>
            </div>
          </div>

          <div className="study-dock-wrap" aria-hidden="true">
            <div className="study-dock">
              {DOCK_ICONS.map(({ icon: Icon, label }, index) => (
                <span key={label} className={`study-app${index === 2 ? ' is-active' : ''}`}>
                  <Icon size={15} strokeWidth={1.7} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="study-foot" aria-hidden="true">
          <span>Product direction</span>
          <span>Illustrative · not a screenshot</span>
        </div>
      </div>
    </div>
  );
}
