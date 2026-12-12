import { MousePointer2 } from 'lucide-react';
import AppearanceStudy from './AppearanceStudy';
import DockStudy from './DockStudy';
import GlanceStudy from './GlanceStudy';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function InterfaceSection() {
  return (
    <section className="section interface" id="interface" aria-labelledby="interface-title">
      <div className="container">
        <SectionHead
          index="02"
          label="Interface studies"
          id="interface-title"
          title={<>The parts of the desktop,<br className="br-wide" />{' '}considered together.</>}
          lead="Each area is designed to work on its own and as part of one workspace. The studies below show the planned direction through interface components — they are not screenshots of released software."
        />

        <Reveal className="specimen specimen-dock">
          <div className="specimen-copy">
            <p className="specimen-label">
              <span>01</span> Application dock
              <em>Planned</em>
            </p>
            <h3>Quick access, without the clutter.</h3>
            <p>
              A configurable place for the applications you reach for most, so your workspace
              starts with what matters instead of a search.
            </p>
            <p className="specimen-hint">
              <MousePointer2 size={13} strokeWidth={1.8} aria-hidden="true" />
              Select an app to preview the dock
            </p>
          </div>
          <DockStudy />
        </Reveal>

        <div className="specimen-pair">
          <Reveal className="specimen specimen-glance">
            <div className="specimen-copy">
              <p className="specimen-label">
                <span>02</span> Widgets &amp; insights
                <em>Planned</em>
              </p>
              <h3>Useful information, within reach.</h3>
              <p>
                Compact widgets for everyday information and controls, alongside a glanceable view
                of system activity and resource usage.
              </p>
            </div>
            <GlanceStudy />
          </Reveal>

          <Reveal className="specimen specimen-appearance" delay={0.05}>
            <div className="specimen-copy">
              <p className="specimen-label">
                <span>03</span> Personalization
                <em>Planned</em>
              </p>
              <h3>A workspace that feels like yours.</h3>
              <p>
                Appearance options are intended to shape the desktop around your preferences. Try
                the preview.
              </p>
            </div>
            <AppearanceStudy />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
