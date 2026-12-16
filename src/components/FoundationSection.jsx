import { ArrowUpRight } from 'lucide-react';
import { DOC_LINKS, REPO_STATUS, STACK_LAYERS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

export default function FoundationSection() {
  return (
    <section className="section foundation-section" id="foundation" aria-labelledby="foundation-title">
      <div className="container">
        <SectionReveal className="foundation-head">
          <div>
            <p className="eyebrow-tag">04 · Technical Foundation</p>
            <h2 className="section-heading" id="foundation-title">
              Rust core, isolated Windows APIs, Tauri 2 shell.
            </h2>
          </div>
          <p className="section-copy">
            Core configuration and search logic live in pure Rust so unit tests run on any host,
            while Windows-specific integrations are isolated in a dedicated platform crate.
          </p>
        </SectionReveal>

        <div className="stack-grid">
          {STACK_LAYERS.map((item, idx) => (
            <SectionReveal className="stack-card" key={item.crate} delay={idx * 0.05} y={14}>
              <div className="stack-card-top">
                <span className="stack-layer">Layer {item.layer}</span>
                <span className="stack-kind">{item.kind}</span>
              </div>
              <h3 className="stack-crate">{item.crate}</h3>
              <p className="stack-detail">{item.detail}</p>
            </SectionReveal>
          ))}
        </div>

        <div className="status-split" id="status">
          <SectionReveal className="status-narrative">
            <p className="eyebrow-tag">05 · Development Status</p>
            <h2 className="section-heading">Built in the open, before v1.0.</h2>
            <p className="section-copy">
              Deryxen is in early development. The dock launcher, task tracking, 9-tab settings, and
              initial modules build from source on Windows 10/11 x64 using Cargo and pnpm — while a
              public installer, theme packs, and remaining modules are still ahead.
            </p>
            <div className="status-links">
              <a
                className="cta-pill"
                href={DOC_LINKS.build}
                target="_blank"
                rel="noreferrer"
              >
                <span>Build from source</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                className="inline-link"
                href={DOC_LINKS.architecture}
                target="_blank"
                rel="noreferrer"
              >
                <span>Architecture docs</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                className="inline-link"
                href={DOC_LINKS.changelog}
                target="_blank"
                rel="noreferrer"
              >
                <span>Changelog</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </SectionReveal>

          <SectionReveal className="status-ledger" delay={0.06}>
            <div className="ledger-head">
              <span>Repository record</span>
              <span className="ledger-badge">Early development</span>
            </div>
            <dl className="ledger-rows">
              {REPO_STATUS.map(([label, value]) => (
                <div className="ledger-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
