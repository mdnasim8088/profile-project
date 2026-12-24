/**
 * Variation 6 — Meteors / Starfield background.
 * Rendered always but only visible in dark mode (see globals.css:
 * .dark-meteors is display:none unless html[data-theme="dark"]).
 * Pure CSS animation, deterministic positions (no hydration mismatch),
 * pointer-events none, respects prefers-reduced-motion via CSS.
 */

const stars = [
  { left: "4%", top: "12%", size: 2, delay: "0s", dur: "3.2s" },
  { left: "11%", top: "38%", size: 1.5, delay: "0.7s", dur: "2.6s" },
  { left: "17%", top: "8%", size: 2, delay: "1.3s", dur: "3.8s" },
  { left: "23%", top: "55%", size: 1.5, delay: "0.4s", dur: "2.9s" },
  { left: "29%", top: "22%", size: 2.5, delay: "1.8s", dur: "3.4s" },
  { left: "36%", top: "66%", size: 1.5, delay: "0.9s", dur: "2.7s" },
  { left: "42%", top: "14%", size: 2, delay: "2.2s", dur: "3.6s" },
  { left: "48%", top: "44%", size: 1.5, delay: "0.2s", dur: "2.5s" },
  { left: "54%", top: "6%", size: 2, delay: "1.5s", dur: "3.1s" },
  { left: "60%", top: "33%", size: 2.5, delay: "0.6s", dur: "3.9s" },
  { left: "66%", top: "72%", size: 1.5, delay: "2.6s", dur: "2.8s" },
  { left: "71%", top: "18%", size: 2, delay: "1.1s", dur: "3.3s" },
  { left: "77%", top: "49%", size: 1.5, delay: "0.3s", dur: "2.6s" },
  { left: "83%", top: "10%", size: 2.5, delay: "2s", dur: "3.7s" },
  { left: "88%", top: "60%", size: 1.5, delay: "1.6s", dur: "2.9s" },
  { left: "93%", top: "28%", size: 2, delay: "0.8s", dur: "3.5s" },
  { left: "7%", top: "78%", size: 1.5, delay: "2.4s", dur: "3s" },
  { left: "33%", top: "84%", size: 2, delay: "1.9s", dur: "3.2s" },
  { left: "57%", top: "88%", size: 1.5, delay: "0.5s", dur: "2.7s" },
  { left: "80%", top: "82%", size: 2, delay: "2.8s", dur: "3.6s" },
];

const meteors = [
  { left: "72%", top: "-4%", delay: "0s", dur: "5.5s", len: 150 },
  { left: "38%", top: "-6%", delay: "1.8s", dur: "6.5s", len: 120 },
  { left: "90%", top: "6%", delay: "3.4s", dur: "5s", len: 170 },
  { left: "18%", top: "-3%", delay: "4.6s", dur: "7s", len: 110 },
  { left: "56%", top: "-8%", delay: "6.2s", dur: "6s", len: 140 },
  { left: "84%", top: "-2%", delay: "8s", dur: "5.8s", len: 130 },
];

export default function DarkMeteors() {
  return (
    <div className="dark-meteors" aria-hidden="true">
      <div className="dark-meteors-horizon" />
      {stars.map((s, i) => (
        <span
          key={`star-${i}`}
          className="dark-meteors-star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.dur,
          }}
        />
      ))}
      {meteors.map((m, i) => (
        <span
          key={`meteor-${i}`}
          className="dark-meteors-meteor"
          style={{
            left: m.left,
            top: m.top,
            width: m.len,
            animationDelay: m.delay,
            animationDuration: m.dur,
          }}
        />
      ))}
    </div>
  );
}
