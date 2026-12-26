import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Laptop, Mail, Monitor, Share2 } from 'lucide-react';
import { SITE_URL } from '../data/deryxen';

const SHARE_TITLE = 'Deryxen — Crafted for Seamless Efficiency.';
const SHARE_TEXT =
  'Explore Deryxen — a Windows 11 system optimization and maintenance application featuring Memory Optimizer and Drive Cleaner.';

const FALLBACK_SHARE_TARGETS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SITE_URL}`)}`,
  },
  {
    id: 'x',
    label: 'X / Twitter',
    href: `https://x.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(SITE_URL)}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(SITE_URL)}`,
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:?subject=${encodeURIComponent(SHARE_TITLE)}&body=${encodeURIComponent(`${SHARE_TEXT}\n\n${SITE_URL}`)}`,
  },
];

function copyWithExecCommand(value) {
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, value.length);

  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export default function MobileExperienceView() {
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'manual'
  const [showShareFallback, setShowShareFallback] = useState(false);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const scheduleCopyReset = () => {
    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle');
      resetTimerRef.current = null;
    }, 2200);
  };

  const handleCopyLink = async () => {
    let copied = false;

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(SITE_URL);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document !== 'undefined') {
      copied = copyWithExecCommand(SITE_URL);
    }

    if (copied) {
      setCopyStatus('copied');
      scheduleCopyReset();
    } else {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      setCopyStatus('manual');
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: SHARE_TITLE,
          text: SHARE_TEXT,
          url: SITE_URL,
        });
        setShowShareFallback(false);
        return;
      } catch (err) {
        // User dismissed the native share sheet; do not show an error or fallback.
        if (err?.name === 'AbortError') {
          return;
        }
      }
    }

    setShowShareFallback((prev) => !prev);
  };

  const isCopied = copyStatus === 'copied';

  return (
    <div className="ff-section-pad ff-exp-mob-pad">
      <div className="ff-exp-mob-top">
        <span className="ff-exp-mob-badge" aria-hidden="true">
          <Monitor size={18} strokeWidth={1.8} />
        </span>
        <span className="ff-eyebrow">System Maintenance Experience</span>
        <h2 id="experience-heading" className="ff-exp-mob-title">
          The full experience is better on desktop.
        </h2>
        <p className="ff-exp-mob-lead">
          Deryxen&apos;s Memory Optimizer and Drive Cleaner workflow overview is designed for
          larger screens. Switch your mobile browser to Desktop Site mode or open this page on your
          laptop or PC to explore it as intended.
        </p>
      </div>

      <ol className="ff-exp-mob-options" aria-label="How to view the full desktop experience">
        <li className="ff-exp-mob-option">
          <span className="ff-exp-mob-step" aria-hidden="true">
            01
          </span>
          <div className="ff-exp-mob-option-body">
            <strong>Use Desktop Site</strong>
            <span>
              Enable <b>Desktop Site</b> or <b>Request Desktop Website</b> in your mobile browser
              settings.
            </span>
          </div>
        </li>

        <li className="ff-exp-mob-option">
          <span className="ff-exp-mob-step" aria-hidden="true">
            02
          </span>
          <div className="ff-exp-mob-option-body">
            <strong>Open on a computer</strong>
            <span>
              Visit <code>deryxen.ayusharyan.in</code> on your laptop or desktop PC for the
              complete experience.
            </span>
          </div>
        </li>
      </ol>

      <div className="ff-exp-mob-share">
        <div className="ff-exp-mob-share-head">
          <Laptop size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>Want to share the experience?</span>
        </div>

        <div className="ff-exp-mob-actions">
          <button
            type="button"
            className="cta-pill ff-exp-mob-share-btn"
            onClick={handleShare}
            aria-expanded={showShareFallback}
          >
            <Share2 size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>Share Experience</span>
          </button>

          <button
            type="button"
            className={`ff-exp-mob-copy-btn ${isCopied ? 'is-copied' : ''}`}
            onClick={handleCopyLink}
          >
            {isCopied ? (
              <Check size={15} strokeWidth={2.1} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={1.8} aria-hidden="true" />
            )}
            <span>{isCopied ? 'Link Copied' : 'Copy Link'}</span>
          </button>
        </div>

        <span className="sr-only" aria-live="polite">
          {isCopied ? 'Link Copied to clipboard.' : ''}
        </span>

        {showShareFallback && (
          <div
            className="ff-exp-mob-fallback"
            role="region"
            aria-label="Share options"
          >
            <span className="ff-exp-mob-fallback-label">Share via app or copy URL</span>
            <div className="ff-exp-mob-fallback-links">
              {FALLBACK_SHARE_TARGETS.map((target) => (
                <a
                  key={target.id}
                  href={target.href}
                  target={target.id === 'email' ? undefined : '_blank'}
                  rel={target.id === 'email' ? undefined : 'noreferrer'}
                  className="ff-exp-mob-fallback-link"
                >
                  {target.id === 'email' ? (
                    <Mail size={13} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  <span>{target.label}</span>
                </a>
              ))}
            </div>
          </div>
        )}

        {copyStatus === 'manual' && (
          <div className="ff-exp-mob-manual" role="status">
            <label htmlFor="exp-share-url-input" className="ff-exp-mob-fallback-label">
              Automatic clipboard unavailable — copy this URL:
            </label>
            <input
              id="exp-share-url-input"
              type="text"
              readOnly
              value={SITE_URL}
              className="ff-exp-mob-url-input"
              onFocus={(e) => e.currentTarget.select()}
              onClick={(e) => e.currentTarget.select()}
            />
          </div>
        )}
      </div>
    </div>
  );
}
