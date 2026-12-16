import { PARITY_LEDGER } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

export default function ReleaseCta() {
  return (
    <section id="status" className="ff-framed-band">
      <div className="container">
        <div className="ff-frame-shell ff-status-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad">
            <SectionReveal className="ff-section-intro-center">
              <span className="ff-eyebrow">Development Status & Parity</span>
              <h2 className="ff-section-title">What works today, and what is still ahead</h2>
              <p className="ff-section-lead">
                Deryxen is in early active development. There is no signed public installer yet—only
                honest, buildable source code under MIT.
              </p>
            </SectionReveal>

            <div className="ff-ledger-table" role="region" aria-label="Deryxen development status">
              <div className="ff-ledger-header">
                <span className="ff-ledger-col-dim">Specification</span>
                <span className="ff-ledger-col-main">Deryxen v0.1.0 (Source)</span>
                <span className="ff-ledger-col-scope">Notes & Scope</span>
              </div>

              {PARITY_LEDGER.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.dimension} className="ff-ledger-row">
                    <div className="ff-ledger-dim">
                      <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                      <span>{row.dimension}</span>
                    </div>
                    <div className="ff-ledger-main">{row.now}</div>
                    <div className="ff-ledger-scope">{row.scope}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
