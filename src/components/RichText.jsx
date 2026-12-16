import { Fragment } from 'react';

export default function RichText({ text }) {
  if (!text) return null;

  // Tokenize **bold** and `code` spans safely without raw HTML injection.
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {tokens.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={idx} className="doc-inline-code">{part.slice(1, -1)}</code>;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
