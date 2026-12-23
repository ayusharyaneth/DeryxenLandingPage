import { Cpu, HardDrive, SlidersHorizontal } from 'lucide-react';
import { SectionReveal } from './MotionPrimitives';

const CORE_CAPABILITIES = [
  {
    index: '01',
    title: 'Memory Optimizer',
    role: 'Memory Maintenance',
    status: 'Available',
    icon: Cpu,
    summary:
      'Gives Windows 11 users a dedicated, clear view to inspect memory usage and run straightforward optimization actions on demand.',
    highlights: [
      'System memory usage monitoring',
      'On-demand memory optimization controls',
      'Clear memory activity overview',
    ],
  },
  {
    index: '02',
    title: 'Drive Cleaner',
    role: 'Storage Maintenance',
    status: 'Available',
    icon: HardDrive,
    summary:
      'Streamlines routine drive maintenance by helping you scan for unnecessary files, review findings, and perform controlled cleanup operations.',
    highlights: [
      'Focused drive scanning workflow',
      'Identification of unnecessary files',
      'Controlled storage cleanup operations',
    ],
  },
];

export default function AboutScopeSection() {
  return (
    <section className="ab-band" aria-labelledby="ab-scope-heading">
      <div className="container">
        <SectionReveal className="ab-section-head">
          <div className="ab-head-left">
            <span className="ab-eyebrow">03 / Current Capabilities</span>
            <h2 id="ab-scope-heading" className="ab-section-title">
              Two core tools. Zero unnecessary extras.
            </h2>
          </div>
          <div className="ab-head-right">
            <p className="ab-section-lead">
              Deryxen’s active product scope centers strictly on Memory Optimizer and Drive Cleaner
              for Windows 11—keeping everyday system maintenance direct and easy to understand.
            </p>
          </div>
        </SectionReveal>

        <div className="ab-scope-ledger">
          {CORE_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <article key={cap.index} className="ab-scope-row">
                <div className="ab-scope-col-id">
                  <span className="ab-scope-num">{cap.index}</span>
                  <span className="ab-scope-icon" aria-hidden="true">
                    <Icon size={15} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="ab-scope-title">{cap.title}</h3>
                    <span className="ab-scope-role">{cap.role}</span>
                  </div>
                </div>

                <div className="ab-scope-col-body">
                  <p className="ab-scope-summary">{cap.summary}</p>
                  <ul className="ab-scope-points">
                    {cap.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="ab-scope-col-status">
                  <span className="ff-status-tag is-ready">{cap.status}</span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ab-scope-footnote">
          <span className="ab-scope-footnote-label">
            <SlidersHorizontal size={13} aria-hidden="true" />
            <span>Deliberate focus</span>
          </span>
          <p>
            Every item listed above reflects Deryxen’s current core scope. Earlier desktop-shell
            concepts that are no longer part of the product have been retired rather than listed as
            active features.
          </p>
        </div>
      </div>
    </section>
  );
}
