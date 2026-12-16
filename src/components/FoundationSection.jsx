import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { BUILD_COMMANDS, DOC_LINKS, STACK_LAYERS } from '../data/deryxen';
import { SectionReveal } from './MotionPrimitives';

export default function FoundationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const snippet = BUILD_COMMANDS.join('\n');
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="foundation" className="ff-framed-band">
      <div className="container">
        <div className="ff-frame-shell">
          <span className="ff-corner-tick is-tl" aria-hidden="true" />
          <span className="ff-corner-tick is-tr" aria-hidden="true" />

          <div className="ff-section-pad">
            <SectionReveal className="ff-split-header">
              <div>
                <span className="ff-eyebrow">Technical Foundation</span>
                <h2 className="ff-section-title">
                  Split cleanly across pure Rust, Win32, and Tauri 2
                </h2>
              </div>
              <p className="ff-section-lead">
                OS-specific Windows API calls stay isolated inside <code>deryxen-platform</code>,
                configuration schemas stay pure in <code>deryxen-core</code>, and the frosted dock
                renders over WebView2.
              </p>
            </SectionReveal>

            <div className="ff-stack-triad">
              {STACK_LAYERS.map((layer, index) => {
                const Icon = layer.icon;
                return (
                  <SectionReveal key={layer.crate} delay={index * 0.06} className="ff-stack-card">
                    <div className="ff-stack-card-top">
                      <span className="ff-stack-num">{layer.layer}</span>
                      <span className="ff-stack-kind">{layer.kind}</span>
                    </div>
                    <div className="ff-stack-name-row">
                      <span className="ff-stack-icon">
                        <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="ff-stack-crate">{layer.crate}</h3>
                    </div>
                    <p className="ff-stack-detail">{layer.detail}</p>
                  </SectionReveal>
                );
              })}
            </div>

            <div className="ff-build-bar">
              <div className="ff-build-meta">
                <span className="ff-eyebrow">Build From Source</span>
                <h3>Try the Cargo + Tauri 2 workspace locally</h3>
                <p>
                  Requires Rust toolchain, pnpm, and Windows WebView2 runtime. Tested on Windows
                  10/11 x64.
                </p>
                <div className="ff-build-links">
                  <a
                    className="inline-link"
                    href={DOC_LINKS.architecture}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>docs/architecture.md</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <a
                    className="inline-link"
                    href={DOC_LINKS.build}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>docs/build.md</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="ff-terminal-card">
                <div className="ff-terminal-head">
                  <span className="ff-terminal-label">Windows PowerShell</span>
                  <button
                    type="button"
                    className="ff-copy-btn"
                    onClick={handleCopy}
                    aria-label="Copy build commands"
                  >
                    {copied ? (
                      <>
                        <Check size={13} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="ff-terminal-code">
                  <code>
                    {BUILD_COMMANDS.map((cmd, idx) => (
                      <span key={cmd} className="ff-cmd-line">
                        <span className="ff-cmd-prompt">$</span> {cmd}
                        {idx < BUILD_COMMANDS.length - 1 ? '\n' : ''}
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
