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
          title={<>The parts of the dock,<br className="br-wide" />{' '}considered together.</>}
          lead="Each surface is designed to work cleanly on its own and inside one Tauri 2 shell. Try the interactive studies below — reflecting the launcher, lazy modules, and live-apply settings built in the repository."
        />

        <Reveal className="specimen specimen-dock">
          <div className="specimen-copy">
            <p className="specimen-label">
              <span>01</span> Application dock &amp; effects
              <em>Working</em>
            </p>
            <h3>Quick access, with tactile icon feedback.</h3>
            <p>
              Launch pinned programs, switch running tasks, and pair hover or launch actions with
              transform-family icon effects including Magnify, Bounce, Glow, and Spin.
            </p>
            <p className="specimen-hint">
              <MousePointer2 size={13} strokeWidth={1.8} aria-hidden="true" />
              Switch an effect preset and hover the dock
            </p>
          </div>
          <DockStudy />
        </Reveal>

        <div className="specimen-pair">
          <Reveal className="specimen specimen-glance">
            <div className="specimen-copy">
              <p className="specimen-label">
                <span>02</span> Dock modules &amp; insights
                <em>Partial</em>
              </p>
              <h3>Zero-cost until you place them.</h3>
              <p>
                Analog and digital Clock, CPU, RAM, and Net bandwidth meters only spawn polling
                when docked — keeping background usage minimal when hidden.
              </p>
            </div>
            <GlanceStudy />
          </Reveal>

          <Reveal className="specimen specimen-appearance" delay={0.05}>
            <div className="specimen-copy">
              <p className="specimen-label">
                <span>03</span> Live-apply personalization
                <em>Working</em>
              </p>
              <h3>A workspace that updates as you tune it.</h3>
              <p>
                Every change to accent tokens, transparency, and layout applies immediately and
                saves to versioned JSON config — no OK/Cancel dialogs required.
              </p>
            </div>
            <AppearanceStudy />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
