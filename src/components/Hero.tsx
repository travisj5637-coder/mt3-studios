import { ArrowRight, Play, Users, Link2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import Logo from "./Logo";

const STATS = [
  { value: "20+", key: "hero.stat.projects" },
  { value: "3", key: "hero.stat.languages" },
  { value: "5+", key: "hero.stat.platforms" },
];

/** Sound wave that surges in the center and flatlines on both sides */
function FlatlineWave() {
  const bars: number[] = [];
  for (let i = 0; i < 72; i++) {
    const x = (i - 36) / 36; // -1..1
    const surge = Math.exp(-x * x * 8); // gaussian bump around center
    bars.push(4 + surge * 88);
  }
  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-2 sm:px-8">
      <svg viewBox="0 0 720 120" className="h-32 w-full sm:h-44" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="720" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="30%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#34d399" />
            <stop offset="70%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 10 + 2}
            y={60 - h / 2}
            width="6"
            height={h}
            rx="3"
            fill="url(#waveGrad)"
            opacity="0.85"
          />
        ))}
        {/* flatline baseline */}
        <line x1="0" y1="60" x2="720" y2="60" stroke="url(#waveGrad)" strokeWidth="1" opacity="0.35" />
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