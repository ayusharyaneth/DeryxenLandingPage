import { useEffect, useRef, useState } from 'react';
import { Check, Copy, WrapText } from 'lucide-react';

function renderHighlightedLine(line, language) {
  if (language === 'json') {
    const tokens = line.split(/("(?:[^"\\]|\\.)*"\s*:?|true|false|null|\b\d+(?:\.\d+)?\b|[{}[\],])/g);
    return tokens.map((tok, i) => {
      if (!tok) return null;
      if (tok.startsWith('"') && tok.endsWith(':')) {
        return <span key={i} className="tok-key">{tok}</span>;
      }
      if (tok.startsWith('"')) {
        return <span key={i} className="tok-str">{tok}</span>;
      }
      if (/^(true|false|null)$/.test(tok)) {
        return <span key={i} className="tok-bool">{tok}</span>;
      }
      if (/^\d+(?:\.\d+)?$/.test(tok)) {
        return <span key={i} className="tok-num">{tok}</span>;
      }
      if (/^[{}[\],]$/.test(tok)) {
        return <span key={i} className="tok-punct">{tok}</span>;
      }
      return tok;
    });
  }

  const hashIdx = line.indexOf('#');
  if (hashIdx !== -1) {
    return (
      <>
        <span>{line.slice(0, hashIdx)}</span>
        <span className="tok-comment">{line.slice(hashIdx)}</span>
      </>
    );
  }
  return line;
}

export default function CodeBlock({ code, language = 'text', label }) {
  const [copied, setCopied] = useState(false);
  const [wrapped, setWrapped] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let ok = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(code);
        ok = true;
      } catch {
        ok = false;
      }
    }
    if (!ok && typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="doc-code-block">
      <div className="doc-code-head">
        <div className="doc-code-meta">
          <span className="doc-code-label">{label || language}</span>
          {label && <span className="doc-code-lang">{language}</span>}
        </div>
        <div className="doc-code-actions">
          <button
            type="button"
            className={`doc-code-copy ${wrapped ? 'is-active' : ''}`}
            onClick={() => setWrapped((w) => !w)}
            aria-pressed={wrapped}
            aria-label={wrapped ? 'Disable line wrapping' : 'Enable line wrapping'}
            title={wrapped ? 'Disable line wrapping' : 'Wrap long lines'}
          >
            <WrapText size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`doc-code-copy ${copied ? 'is-copied' : ''}`}
            onClick={handleCopy}
            aria-label={`Copy ${label || language} snippet`}
            aria-live="polite"
          >
            {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
      <div className="doc-code-sheet">
        <pre className={`doc-code-pre ${wrapped ? 'is-wrapped' : ''}`}>
          <code>
            {lines.map((line, idx) => (
              <span key={idx} className="doc-code-line">
                {renderHighlightedLine(line, language)}
                {idx < lines.length - 1 ? '\n' : ''}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
