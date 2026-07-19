// Orbit mark: a core belief (the dot) held in orbit by evidence (the ring) —
// echoed later by the portfolio-allocation orbit graphic, so the brand and
// the "proof" section rhyme visually.
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-xl text-white"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #10b981, #0ea5e9)",
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="1.6"
          transform="rotate(-28 12 12)"
          opacity="0.9"
        />
        <circle cx="20.1" cy="8.4" r="1.5" fill="currentColor" />
      </svg>
    </span>
  );
}
