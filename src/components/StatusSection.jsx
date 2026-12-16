import { ArrowUpRight } from 'lucide-react';
import { CRATES, FACTS, LINKS } from '../content';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const CLARITY = [
  {
    label: 'Working (source)',
    text: 'Cargo workspace, frameless Windows dock, running tasks, 9-tab live settings with search, and JSON config persistence.',
  },
  {
    label: 'Partial',
    text: 'Lazy Clock, CPU, RAM, and Net modules, transform icon effects, tray menu, and per-monitor DPI sizing.',
  },
  {
    label: 'Not yet released',
    text: 'Signed Windows installer, theme packs, Recycler/Email/Weather modules, and ARM64 builds.',
  },
];

export default function StatusSection() {
  return (
    <section className="section status" id="architecture" aria-labelledby="architecture-title">
      <div className="container">
        <div className="arch-strip">
          {CRATES.map((crate) => (
            <div className="arch-cell" key={crate.name}>
              <div className="arch-cell-top">
                <span className="arch-layer">{crate.layer}</span>
                <span className="arch-role">{crate.role}</span>
              </div>
              <h3 className="arch-name">{crate.name}</h3>
              <p className="arch-desc">{crate.summary}</p>
            </div>
          ))}
        </div>

        <div className="status-grid">
          <div className="status-copy">
            <SectionHead
              index="04"
              label="Architecture & status"
              id="architecture-title"
              title={<>Built in the open.<br />{' '}Documented honestly.</>}
            />
            <p className="status-lead">
              Deryxen is in active early development (v0.1.0). The Rust core, platform
              integrations, and Tauri 2 interface build from source for Windows 10/11 x64 — while a
              public installer and remaining parity modules are still ahead.
            </p>

            <ul className="status-clarity">
              {CLARITY.map(({ label, text }) => (
                <li key={label}>
                  <span>{label}</span>
                  <p>{text}</p>
                </li>
              ))}
            </ul>

            <div className="status-actions">
              <a
                className="btn btn-primary"
                href={LINKS.repository}
                target="_blank"
                rel="noreferrer"
              >
                Follow development <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={LINKS.architecture}
                target="_blank"
                rel="noreferrer"
              >
                Architecture docs <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href={LINKS.changelog}
                target="_blank"
                rel="noreferrer"
              >
                Changelog <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <Reveal className="record">
            <div className="record-head">
              <span>Project record</span>
              <span className="record-state"><i aria-hidden="true" /> v0.1.0 · Early development</span>
            </div>

            <dl className="record-list">
              {FACTS.map(([label, value]) => (
                <div className="record-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="record-foot">
              <span>Source: ayusharyaneth/Deryxen</span>
              <a
                href={LINKS.repository}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the Deryxen repository"
              >
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
