import ButterflyMark from "./ButterflyMark";

const DROPS = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 41) % 100}%`,
  duration: `${1.6 + ((i * 7) % 10) / 6}s`,
  delay: `${((i * 13) % 20) / 10}s`,
  opacity: 0.25 + ((i * 3) % 5) / 8,
}));

export default function Atmosphere() {
  return (
    <>
      {/* Drifting ambient orbs + film grain, fixed behind everything */}
      <div className="orb orb-cyan" />
      <div className="orb orb-pink" />
      <div className="orb orb-mint" />
      <div className="site-grain" />

      {/* Hero rain */}
      <div className="rain" aria-hidden="true">
        {DROPS.map((d, i) => (
          <span
            key={i}
            className="rain-drop"
            style={{
              left: d.left,
              animationDuration: d.duration,
              animationDelay: d.delay,
              opacity: d.opacity,
            }}
          />
        ))}
      </div>

      {/* Floating butterflies scattered down the page */}
      <div
        className="butterfly-float"
        style={{ top: "18%", left: "6%", animationDuration: "9s" }}
        aria-hidden="true"
      >
        <ButterflyMark className="h-9 w-9 opacity-[0.16]" />
      </div>
      <div
        className="butterfly-float"
        style={{ top: "44%", right: "5%", animationDuration: "12s", animationDelay: "1.5s" }}
        aria-hidden="true"
      >
        <ButterflyMark className="h-7 w-7 opacity-[0.13]" />
      </div>
      <div
        className="butterfly-float"
        style={{ top: "72%", left: "9%", animationDuration: "10s", animationDelay: "3s" }}
        aria-hidden="true"
      >
        <ButterflyMark className="h-8 w-8 opacity-[0.12]" />
      </div>
    </>
  );
}