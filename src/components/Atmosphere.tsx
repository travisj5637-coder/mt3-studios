import ButterflyMark from "./ButterflyMark";

/** Small static butterfly cluster, e.g. embedded near a section heading. */
export function ButterflyCluster({
  className = "",
  size = "h-6 w-6",
}: {
  className?: string;
  size?: string;
}) {
  return (
    <div className={`butterfly-cluster ${className}`} aria-hidden="true">
      <ButterflyMark className={`${size} -rotate-12`} />
      <ButterflyMark className={`${size} rotate-6`} />
      <ButterflyMark className={`${size} rotate-12`} />
    </div>
  );
}

const FIELD = [
  { top: "6%", left: "4%", size: "h-6 w-6", rotate: -12 },
  { top: "12%", right: "7%", size: "h-8 w-8", rotate: 10 },
  { top: "24%", left: "10%", size: "h-5 w-5", rotate: 18 },
  { top: "31%", right: "4%", size: "h-6 w-6", rotate: -8 },
  { top: "42%", left: "3%", size: "h-7 w-7", rotate: 6 },
  { top: "48%", right: "10%", size: "h-5 w-5", rotate: -16 },
  { top: "58%", left: "8%", size: "h-6 w-6", rotate: 14 },
  { top: "66%", right: "5%", size: "h-7 w-7", rotate: -6 },
  { top: "76%", left: "5%", size: "h-5 w-5", rotate: 20 },
  { top: "84%", right: "8%", size: "h-6 w-6", rotate: -14 },
  { top: "92%", left: "12%", size: "h-5 w-5", rotate: 8 },
  { top: "95%", right: "3%", size: "h-6 w-6", rotate: -10 },
];

export default function Atmosphere() {
  return (
    <>
      {/* One-time spotlight shimmer intro */}
      <div className="spotlight-sweep" aria-hidden="true" />

      {/* Static butterfly pattern field, fixed behind everything */}
      <div className="butterfly-field" aria-hidden="true">
        {FIELD.map((b, i) => (
          <div
            key={i}
            className="butterfly-pattern"
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              transform: `rotate(${b.rotate}deg)`,
            }}
          >
            <ButterflyMark className={b.size} />
          </div>
        ))}
      </div>
    </>
  );
}