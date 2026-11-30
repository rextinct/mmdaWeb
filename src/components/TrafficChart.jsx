export default function TrafficChart() {
  return (
    <svg viewBox="0 0 250 62" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbbf24" stopOpacity=".22" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity=".05" />
        </linearGradient>
      </defs>
      <path
        d="M0 42 C30 40,55 42,80 41 C105 40,115 30,140 29 C165 28,185 24,205 26 C225 28,238 22,250 19 L250 62 L0 62 Z"
        fill="url(#fill)"
      />
      <path
        d="M0 42 C30 40,55 42,80 41 C105 40,115 30,140 29 C165 28,185 24,205 26 C225 28,238 22,250 19"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
