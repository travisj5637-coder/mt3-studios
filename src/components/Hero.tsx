import { ArrowRight, Play, Users, Link2, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import heroDuo from "@/assets/hero-duo.png";

const STATS = [
  { value: "20+", key: "hero.stat.projects" },
  { value: "3", key: "hero.stat.languages" },
  { value: "5+", key: "hero.stat.platforms" },
];

/** Builds a smooth path of thin oscillating waveforms, amplitude 0 at both edges. */
function wavePath(W: number, steps: number, mid: number, freq: number, phase: number, amp: number) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 2 - 1; // -1..1
    const env = Math.exp(-x * x * 5); // taper to zero at the edges
    const y = mid + Math.sin((i / steps) * Math.PI * 2 * freq + phase) * env * amp;
    d += `${i === 0 ? "M" : "L"}${((i / steps) * W).toFixed(1)},${y.toFixed(1)} `;
  }
  return d;
}

/** Thin, glowing line-art sound wave backdrop: oscillating waveforms that taper into a sharp flatline on both edges. */
function FlatlineWave() {
  const W = 1200;
  const mid = 90;
  const steps = 240;
  const pathFor = (freq: number, phase: number, amp: number) =>
    wavePath(W, steps, mid, freq, phase, amp);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
      <svg
        viewBox={`0 0 ${W} 180`}
        className="h-40 w-full sm:h-56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="waveCyan" x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#05AD98" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#05AD98" stopOpacity="1" />
            <stop offset="70%" stopColor="#4AE5C0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#4AE5C0" stopOpacity="0.9" />
          </linearGradient>
          <filter id="waveGlow" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* sharp flat glowing centerline on the edges */}
        <line x1="0" y1={mid} x2={W} y2={mid} stroke="url(#waveCyan)" strokeWidth="1.5" opacity="0.5" filter="url(#waveGlow)" />

        {/* layered thin oscillating waveforms, each tapering to the flatline */}
        <path d={pathFor(11, 0, 62)} stroke="url(#waveCyan)" strokeWidth="1.75" fill="none" opacity="0.95" filter="url(#waveGlow)" />
        <path d={pathFor(11, Math.PI / 2, 48)} stroke="#4AE5C0" strokeWidth="1.25" fill="none" opacity="0.55" />
        <path d={pathFor(22, 1.2, 34)} stroke="#245F73" strokeWidth="1" fill="none" opacity="0.8" />
        <path d={pathFor(5.5, 0.6, 70)} stroke="#05AD98" strokeWidth="1" fill="none" opacity="0.3" />
        <path d={pathFor(22, 2.4, 22)} stroke="#4AE5C0" strokeWidth="0.75" fill="none" opacity="0.3" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-24 sm:pt-28">

      <FlatlineWave />

      {/* Studio duo banner — blended into the grey background */}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-border shadow-2xl shadow-black/25">
          <img
            src={heroDuo}
            alt="Milo and Slash Yasumiko — M.T.3 Studios"
            className="h-56 w-full object-cover object-top sm:h-80 lg:h-[26rem]"
          />
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* small turquoise presents line */}
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-sky sm:text-sm">
            {t("hero.presents")}
          </div>

          <h1 className="font-display text-5xl font-extrabold leading-tight tracking-wide text-foreground drop-shadow-[0_0_24px_rgba(5,173,152,0.35)] sm:text-7xl">
            {t("hero.title1")}
          </h1>

          {/* small white tagline */}
          <div className="mt-2 text-sm font-medium tracking-[0.25em] text-foreground/90 sm:text-base">
            {t("hero.tagline")}
          </div>
          <div className="mt-4 flex justify-center">
            <span className="glass-chip inline-flex items-center gap-2 rounded-full border border-white/50 px-4 py-1.5 text-xs font-semibold tracking-wide text-foreground sm:text-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {t("hero.catalyst")}
            </span>
          </div>

          {/* artist names over the wave */}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <a
              href="#artists"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-primary/10 hover:shadow-[0_0_24px_-6px_rgba(5,173,152,0.5)]"
            >
              <Link2 className="h-3.5 w-3.5" />
              {t("hero.wave.milo")}
            </a>
            <span className="hidden text-muted-foreground sm:inline">·</span>
            <a
              href="#artists"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:bg-primary/10 hover:shadow-[0_0_24px_-6px_rgba(5,173,152,0.5)]"
            >
              <Link2 className="h-3.5 w-3.5" />
              {t("hero.wave.slash")}
            </a>
          </div>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://linktr.ee/MT3Studios"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_32px_-6px_rgba(5,173,152,0.7)] sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {t("hero.cta.stream")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#artists"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-8 py-3.5 text-base font-semibold text-foreground transition-all duration-200 hover:border-primary/60 hover:bg-primary/10 hover:shadow-[0_0_32px_-6px_rgba(5,173,152,0.5)] sm:w-auto"
            >
              <Users className="h-4 w-4" />
              {t("hero.cta.artists")}
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div
                key={s.key}
                className="glass-panel rounded-3xl border border-border/70 px-3 py-5"
              >
                <div className="font-display text-2xl font-bold text-gradient-cool sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                  {t(s.key)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}