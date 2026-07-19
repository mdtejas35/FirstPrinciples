// "Ascending therefore" mark: three dots climbing the diagonal — small ideas
// building into the conclusion — colored through the brand gradient
// (violet → sky → emerald), with a faint trail connecting the reasoning.
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center bg-fg"
      style={{ width: size, height: size, borderRadius: size * 0.28 }}
    >
      <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
        <path
          d="M6.5 17 Q10 16 12 12.5 T17.5 7"
          stroke="url(#fpm-trail)"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.35"
        />
        <defs>
          <linearGradient id="fpm-trail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="50%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <circle cx="6.5" cy="17" r="1.8" fill="#8b5cf6" />
        <circle cx="12" cy="12.5" r="2.2" fill="#0ea5e9" />
        <circle cx="17.5" cy="7" r="2.8" fill="#10b981" />
      </svg>
    </span>
  );
}
