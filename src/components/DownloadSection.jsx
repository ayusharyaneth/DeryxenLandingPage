import { useState } from 'react';
import { ArrowUpRight, BookOpen, Check, Copy, Package } from 'lucide-react';
import { DOC_LINKS } from '../data/deryxen';
import GitHubMark from './GitHubMark';
import { SectionReveal } from './MotionPrimitives';

const SOURCE_RELEASE_CMDS = [
  'git clone https://github.com/ayusharyaneth/Deryxen.git',
  'cd Deryxen',
  'pnpm install',
  'pnpm tauri build',
];

export default function DownloadSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SOURCE_RELEASE_CMDS.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="download" className="ff-download-section" aria-labelledby="download-heading">
      <div className="container">
        <SectionReveal className="ff-download-frame">
          <div className="ff-sky-backdrop is-closing" aria-hidden="true" />
          <div className="ff-sky-grid" aria-hidden="true" />

          <div className="ff-download-inner">
            <div className="ff-download-head">
              <span className="ff-status-pill is-static">
                <span className="ff-status-pulse" aria-hidden="true" />
                <span>Windows 10/11 (x64) · MIT License · Early Development</span>
              </span>

              <h2 id="download-heading" className="ff-download-title">
                Get Deryxen for Windows
              </h2>

              <p className="ff-download-subtitle">
                <strong className="ff-download-tagline">Shape your desktop. Your way.</strong>{' '}
                Packaged Windows installers are not yet published—check release status on GitHub or
                build the Cargo + Tauri 2 workspace directly from source.
              </p>
            </div>

            <div className="ff-dl-grid">
              <article className="ff-dl-card">
                <div className="ff-dl-card-head">
                  <div className="ff-dl-card-title-row">
                    <span className="ff-dl-icon-box" aria-hidden="true">
                      <Package size={16} strokeWidth={1.8} />
                    </span>
                    <h3>Windows Installer</h3>
                  </div>
                  <span className="ff-status-tag is-partial">Not yet published</span>
                </div>

                <p className="ff-dl-card-desc">
                  No prebuilt <code>.exe</code> or <code>.msi</code> release exists today. Watch
                  GitHub Releases for the first packaged x64 build as development progresses.
                </p>

                <div className="ff-dl-card-actions">
                  <a
                    className="cta-pill cta-lg"
                    href={DOC_LINKS.releases}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubMark size={16} />
                    <span>Check Release Status</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>

                  <a
                    className="ff-dl-text-link"
                    href={DOC_LINKS.parity}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span>Feature parity matrix</span>
                  </a>
                </div>

                <p className="ff-dl-card-note">
                  ARM64 Windows is currently not built or tested.
                </p>
              </article>

              <article className="ff-dl-card">
                <div className="ff-dl-card-head">
                  <h3>Build from source</h3>
                  <span className="ff-status-tag is-ready">Available today</span>
                </div>

                <div className="ff-dl-cmd-box">
                  <pre className="ff-dl-cmd-pre">
                    <code>
                      {SOURCE_RELEASE_CMDS.map((line, i) => (
                        <span key={line}>
                          {line}
                          {i < SOURCE_RELEASE_CMDS.length - 1 ? '\n' : ''}
                        </span>
                      ))}
                    </code>
                  </pre>

                  <button
                    type="button"
                    className="ff-dl-copy-btn"
                    onClick={handleCopy}
                    aria-label="Copy source build commands"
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

                <p className="ff-dl-card-note">
                  Requires Rust, <code>pnpm</code>, and Windows WebView2 runtime.{' '}
                  <a
                    className="ff-dl-inline-link"
                    href={DOC_LINKS.build}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read docs/build.md
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </p>
              </article>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
