import { ArrowRight, Headphones, Play } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import ButterflyMark from "./ButterflyMark";

const STATS = [
  { value: "20+", key: "hero.stat.projects" },
  { value: "3", key: "hero.stat.languages" },
  { value: "5+", key: "hero.stat.platforms" },
];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="grain relative overflow-hidden pb-20 pt-32 sm:pt-40">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-pinky/10 blur-[100px]" />
        <div className="absolute -right-24 top-1/2 h-72 w-72 rounded-full bg-mint/10 blur-[100px]" />
        {/* Flowing ribbons */}
        <svg
          className="absolute inset-x-0 top-24 mx-auto w-full max-w-5xl opacity-40"
          viewBox="0 0 1000 320"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 200 C 180 100, 320 260, 500 160 S 820 60, 1000 140"
            stroke="url(#heroGrad)"
            strokeWidth="2"
          />
          <path
            d="M0 240 C 200 160, 360 300, 540 200 S 840 120, 1000 190"
            stroke="url(#heroGrad2)"
            strokeWidth="1.5"
            opacity="0.7"
          />
          <defs>
            <linearGradient id="heroGrad" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="0.5" stopColor="#22d3ee" />
              <stop offset="1" stopColor="#f472b6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroGrad2" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#34d399" stopOpacity="0" />
              <stop offset="0.5" stopColor="#34d399" />
              <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <ButterflyMark className="h-4 w-4" />
            {t("hero.badge")}
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            {t("hero.title1")}
            <br />
            <span className="text-gradient-cool">{t("hero.title2")}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t("hero.subtitle")}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#work"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-[0_0_32px_-6px_rgba(34,211,238,0.8)] transition-all duration-200 hover:shadow-[0_0_44px_-4px_rgba(34,211,238,0.9)] hover:brightness-110 sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {t("hero.cta.primary")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#music"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-secondary/50 px-8 py-3.5 text-base font-semibold text-foreground backdrop-blur transition-all duration-200 hover:border-primary/50 hover:bg-secondary sm:w-auto"
            >
              <Headphones className="h-4 w-4 text-pinky" />
              {t("hero.cta.secondary")}
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <div
                key={s.key}
                className="rounded-3xl border border-border/70 bg-secondary/30 px-3 py-5 backdrop-blur"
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