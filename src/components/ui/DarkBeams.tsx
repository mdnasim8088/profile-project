/**
 * Subtle falling CMYK beams, dark mode only.
 * Beam heads fall from top to bottom leaving a fading trail;
 * trail colours cycle slowly through muted CMYK + lime/blue/purple/orange
 * (CSS hue-rotate, low opacity so it stays subtle over the black
 * deep-lime background). Mixed with the caustics + meteors layers.
 * Pure CSS, deterministic positions (no hydration mismatch),
 * pointer-events none, respects prefers-reduced-motion via CSS.
 */

const beams = [
  { left: "6%", delay: "0s", dur: "7.5s", len: 190, color: "rgba(0,174,239,.55)", tilt: "-7deg" },
  { left: "14%", delay: "2.6s", dur: "9s", len: 150, color: "rgba(236,0,140,.45)", tilt: "-5deg" },
  { left: "23%", delay: "5.1s", dur: "8s", len: 210, color: "rgba(255,242,0,.40)", tilt: "-8deg" },
  { left: "33%", delay: "1.4s", dur: "10s", len: 160, color: "rgba(140,198,63,.50)", tilt: "-6deg" },
  { left: "43%", delay: "6.8s", dur: "7s", len: 180, color: "rgba(0,174,239,.48)", tilt: "-7deg" },
  { left: "53%", delay: "3.9s", dur: "9.5s", len: 145, color: "rgba(147,112,219,.45)", tilt: "-5deg" },
  { left: "62%", delay: "0.8s", dur: "8.5s", len: 200, color: "rgba(236,0,140,.42)", tilt: "-8deg" },
  { left: "71%", delay: "7.6s", dur: "7.2s", len: 155, color: "rgba(255,242,0,.38)", tilt: "-6deg" },
  { left: "80%", delay: "4.7s", dur: "9.2s", len: 185, color: "rgba(95,168,50,.52)", tilt: "-7deg" },
  { left: "88%", delay: "2s", dur: "8.2s", len: 165, color: "rgba(70,140,255,.46)", tilt: "-5deg" },
  { left: "95%", delay: "6s", dur: "10.5s", len: 140, color: "rgba(240,120,60,.40)", tilt: "-8deg" },
];

export default function DarkBeams() {
  return (
    <div className="dark-beams" aria-hidden="true">
      {beams.map((b, i) => (
        <span
          key={`beam-${i}`}
          className="dark-beams-beam"
          style={
            {
              left: b.left,
              height: b.len,
              animationDelay: b.delay,
              animationDuration: b.dur,
              "--beam-color": b.color,
              "--beam-tilt": b.tilt,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
