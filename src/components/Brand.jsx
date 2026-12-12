export default function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Deryxen — back to top">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 12 14" focusable="false">
          <path
            d="M1 1h3.9a6 6 0 0 1 0 12H1z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="brand-name">Deryxen</span>
    </a>
  );
}
