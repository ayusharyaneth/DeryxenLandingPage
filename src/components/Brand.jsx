export default function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Deryxen — back to top">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 20 20" focusable="false">
          <rect x="1.5" y="1.5" width="17" height="17" rx="5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.2" />
          <path
            d="M6.5 6h3.2a4 4 0 0 1 0 8H6.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14.2" cy="14.2" r="1.4" fill="var(--accent)" />
        </svg>
      </span>
      <span className="brand-name">Deryxen</span>
    </a>
  );
}
