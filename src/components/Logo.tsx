// Minimal monogram: "F." — the F of First Principles, the full stop of a
// settled decision. Monochrome tile that inverts with the theme; the accent
// dot is the only color. Deliberately quiet, modern, type-first.
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 select-none place-items-center rounded-[10px] bg-fg"
      style={{ width: size, height: size }}
    >
      <span
        className="font-bold leading-none tracking-tighter text-bg"
        style={{ fontSize: size * 0.56, transform: "translateY(-4%)" }}
      >
        F<span className="text-accent">.</span>
      </span>
    </span>
  );
}
