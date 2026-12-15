export default function Logo({ size = 34, withText = true }) {
  return (
    <span className="logo">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <polygon points="24,3 43,14 43,34 24,45 5,34 5,14"
          fill="none" stroke="#05d9e8" strokeWidth="2.5" />
        <polygon points="24,10 37,17.5 37,30.5 24,38 11,30.5 11,17.5"
          fill="rgba(255,42,109,0.14)" stroke="#ff2a6d" strokeWidth="1.5" />
        <path d="M17 24.5l5 5 9-11" fill="none" stroke="#f9f002"
          strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {withText && (
        <span className="logo-text">
          CASE<span>DESK</span>
        </span>
      )}
    </span>
  );
}