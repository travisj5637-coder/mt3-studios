import { ArrowRight, Play, Users, Link2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { LogoImage } from "./Logo";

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
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#22d3ee" stopOpacity="1" />
            <stop offset="70%" stopColor="#f472b6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0.9" />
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
        <path d={pathFor(11, Math.PI / 2, 48)} stroke="#22d3ee" strokeWidth="1.25" fill="none" opacity="0.55" />
        <path d={pathFor(22, 1.2, 34)} stroke="#38bdf8" strokeWidth="1" fill="none" opacity="0.45" />
        <path d={pathFor(5.5, 0.6, 70)} stroke="#f472b6" strokeWidth="1" fill="none" opacity="0.3" />
        <path d={pathFor(22, 2.4, 22)} stroke="#34d399" strokeWidth="0.75" fill="none" opacity="0.3" />
      </svg>
    </div>
  );
}

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="grain relative overflow-hidden pb-20 pt-32 sm:pt-40">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-sky/10 blur-[120px]" />
        <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -right-24 top-1/2 h-72 w-72 rounded-full bg-pinky/10 blur-[100px]" />
      </div>

      <FlatlineWave />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          {/* chrome studio logo lockup with frame corners */}
          <div className="relative mx-auto mb-5 w-fit px-8 py-3">
            <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-primary/60" />
            <span className="pointer-events-none absolute right-0 top-0 h-4 w-4 rounded-tr-lg border-r-2 border-t-2 border-mint/60" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 rounded-bl-lg border-b-2 border-l-2 border-pinky/60" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-sky/60" />
            <LogoImage size="lg" />
          </div>

          {/* small turquoise presents line */}
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-sky sm:text-sm">
            {t("hero.presents")}
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            <span className="text-gradient-cool">{t("hero.title1")}</span>
            <br />
            {t("hero.title2")}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("hero.subtitle")}
          </p>

          {/* artist names over the wave */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
            <a
              href="#artists"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary backdrop-blur transition-all hover:border-primary/70 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.7)]"
            >
              <Link2 className="h-3.5 w-3.5" />
              {t("hero.wave.milo")}
            </a>
            <span className="hidden text-muted-foreground sm:inline">·</span>
            <a
              href="#artists"
              className="group inline-flex items-center gap-2 rounded-full border border-pinky/40 bg-pinky/10 px-5 py-2.5 text-sm font-semibold text-pinky backdrop-blur transition-all hover:border-pinky/70 hover:shadow-[0_0_24px_-6px_rgba(244,114,182,0.7)]"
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
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-[0_0_32px_-6px_rgba(34,211,238,0.8)] transition-all duration-200 hover:shadow-[0_0_44px_-4px_rgba(34,211,238,0.9)] hover:brightness-110 sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {t("hero.cta.stream")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#artists"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-8 py-3.5 text-base font-semibold text-foreground backdrop-blur transition-all duration-200 hover:border-pinky/50 hover:bg-secondary sm:w-auto"
            >
              <Users className="h-4 w-4 text-pinky" />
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