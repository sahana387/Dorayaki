import './BrandMark.css';

/**
 * Original DORAYAKI wordmark & capsule-bell sharing emblem.
 * Inspired by Japanese stationery geometry and retro-futuristic gadget dials.
 */
export default function BrandMark({ size = 'md', showTagline = false }) {
  return (
    <span className={`brand-mark brand-mark--${size}`}>
      <svg
        className="brand-mark__emblem"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer capsule ring */}
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="#69B9E8"
          stroke="#263B50"
          strokeWidth="2"
        />
        {/* Inner cream dial */}
        <circle
          cx="18"
          cy="18"
          r="10"
          fill="#F8F5ED"
          stroke="#263B50"
          strokeWidth="1.75"
        />
        {/* Horizontal pocket/sharing slit */}
        <path
          d="M9.5 18H26.5"
          stroke="#263B50"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Bell-inspired red focal node */}
        <circle
          cx="18"
          cy="18"
          r="2.75"
          fill="#D94B4B"
          stroke="#263B50"
          strokeWidth="1.5"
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
