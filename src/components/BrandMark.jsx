import './BrandMark.css';

/**
 * Minimalist DORAYAKI wordmark & circular capsule-bell motif.
 */
export default function BrandMark({ size = 'md', showTagline = false }) {
  return (
    <span className={`brand-mark brand-mark--${size}`}>
      <svg
        className="brand-mark__emblem"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="16"
          cy="16"
          r="14"
          fill="#69B9E8"
          stroke="#263B50"
          strokeWidth="1.5"
        />
        <circle
          cx="16"
          cy="16"
          r="8.5"
          fill="#F8F5ED"
          stroke="#263B50"
          strokeWidth="1.3"
        />
        <path
          d="M8.5 16H23.5"
          stroke="#263B50"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle
          cx="16"
          cy="16"
          r="2.4"
          fill="#D94B4B"
          stroke="#263B50"
          strokeWidth="1.2"
        />
      </svg>
      <span className="brand-mark__text-group">
        <span className="brand-mark__word">DORAYAKI</span>
        {showTagline && (
          <span className="brand-mark__tagline">Good food finds a way.</span>
        )}
      </span>
    </span>
  );
}
