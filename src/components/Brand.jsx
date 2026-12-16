export default function Brand({ onNavigate }) {
  const handleClick = (e) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <a
      className="brand"
      href="/"
      aria-label="Deryxen — return to home"
      onClick={handleClick}
    >
      <span className="brand-emblem" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            d="M7.5 6.5h4.2a5.5 5.5 0 0 1 0 11H7.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="brand-wordmark">Deryxen</span>
    </a>
  );
}
