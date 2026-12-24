/**
 * Subtle blue caustics (underwater light web), dark mode only.
 * Visible only when html[data-theme="dark"] (see globals.css).
 * Low opacity over the black/deep-lime background, combined with
 * the meteors layer above it. Pure CSS, pointer-events none,
 * respects prefers-reduced-motion via CSS.
 */
export default function DarkCaustics() {
  return (
    <div className="dark-caustics" aria-hidden="true">
      <div className="dark-caustics-layer dark-caustics-a" />
      <div className="dark-caustics-layer dark-caustics-b" />
      <div className="dark-caustics-glow" />
    </div>
  );
}
