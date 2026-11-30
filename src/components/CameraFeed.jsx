/* Placeholder skyline — swap this <svg> for an <img src="..."> when you have the real photo */
export default function CameraFeed() {
  return (
    <svg viewBox="0 0 320 123" preserveAspectRatio="xMidYMid slice" aria-label="EDSA Ortigas Flyover live camera">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9dbe8" />
          <stop offset="1" stopColor="#e9eff3" />
        </linearGradient>
      </defs>
      <rect width="320" height="123" fill="url(#sky)" />
      {[
        [18, 28, 16, 50], [38, 18, 14, 60], [56, 34, 18, 44], [80, 22, 12, 56],
        [96, 40, 20, 38], [190, 30, 16, 48], [210, 14, 14, 64], [230, 36, 20, 42],
        [254, 24, 14, 54], [272, 38, 18, 40], [294, 20, 16, 58],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill="#9fb4c4" opacity=".8" />
      ))}
      <rect y="70" width="320" height="53" fill="#6b727a" />
      <rect y="66" width="320" height="6" fill="#aeb4ba" />
      <path d="M0 123 L110 74 L130 74 L60 123Z" fill="#555c63" />
      <rect x="150" y="96" width="14" height="8" rx="2" fill="#e5e7eb" />
      <rect x="178" y="90" width="22" height="9" rx="2" fill="#f1f5f9" />
      <rect x="216" y="100" width="14" height="8" rx="2" fill="#dc2626" />
      <rect x="248" y="94" width="20" height="9" rx="2" fill="#e5e7eb" />
      <path d="M0 78 H320" stroke="#3a7d44" strokeWidth="3" opacity=".7" />
    </svg>
  );
}
