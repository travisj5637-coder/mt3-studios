import { ExternalLink, Music2, Guitar } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import ButterflyMark from "./ButterflyMark";
import { cn } from "@/lib/utils";

/* Stylized SVG portraits — placeholders until real photos are provided */
function MiloPortrait() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="miloBg" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#0e7490" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0b1220" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#miloBg)" />
      <circle cx="100" cy="78" r="34" fill="#e2e8f0" opacity="0.9" />
      <path
        d="M100 112 C 70 130, 62 165, 62 200 L 138 200 C 138 165, 130 130, 100 112 Z"
        fill="#22d3ee"
        opacity="0.85"
      />
      <path d="M100 112 C 88 128, 86 150, 88 200 M100 112 C 112 128, 114 150, 112 200" stroke="#0b1220" strokeWidth="3" fill="none" opacity="0.4" />
      {/* butterfly accent */}
      <path d="M150 50 c 8-10 20-14 22-8 c 2 7-8 16-22 18 M150 50 c -8-10-20-14-22-8 c -2 7 8 16 22 18" stroke="#f472b6" strokeWidth="2.5" fill="none" opacity="0.9" />
      {/* calm waves */}
      <path d="M20 170 q 15-8 30 0 t 30 0 t 30 0 t 30 0" stroke="#34d399" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M20 182 q 15-8 30 0 t 30 0 t 30 0 t 30 0" stroke="#22d3ee" strokeWidth="2" fill="none" opacity="0.35" />
    </svg>
  );
}

function SlashPortrait() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="slashBg" cx="50%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#9d174d" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#0b1220" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill="url(#slashBg)" />
      <circle cx="100" cy="78" r="34" fill="#e2e8f0" opacity="0.9" />
      {/* top hat silhouette */}
      <rect x="76" y="18" width="48" height="30" rx="4" fill="#0f172a" />
      <rect x="66" y="44" width="68" height="6" rx="3" fill="#0f172a" />
      <path
        d="M100 112 C 70 130, 62 165, 62 200 L 138 200 C 138 165, 130 130, 100 112 Z"
        fill="#f472b6"
        opacity="0.85"
      />
      <path d="M100 112 C 88 128, 86 150, 88 200 M100 112 C 112 128, 114 150, 112 200" stroke="#0b1220" strokeWidth="3" fill="none" opacity="0.4" />
      {/* guitar accent */}
      <circle cx="152" cy="52" r="12" fill="none" stroke="#f472b6" strokeWidth="2.5" opacity="0.9" />
      <line x1="160" y1="44" x2="184" y2="20" stroke="#f472b6" strokeWidth="2.5" opacity="0.9" />
      {/* sound waves */}
      <path d="M24 60 a 10 10 0 0 1 0 20 M16 52 a 18 18 0 0 1 0 36" stroke="#22d3ee" strokeWidth="2" fill="none" opacity="0.5" />
    </svg>
  );
}

export default function Artists() {
  const { t } = useLanguage();

  const artists = [
    {
      name: "Milo Yasumiko",
      role: t("artists.milo.role"),
      desc: t("artists.milo.desc"),
      href: "#music",
      cta: t("artists.milo.visit"),
      icon: Music2,
      accent: "text-primary",
      border: "hover:border-primary/60",
      glow: "hover:shadow-[0_0_48px_-12px_rgba(34,211,238,0.55)]",
      ring: "border-primary/30",
      chip: "bg-primary/10 text-primary",
      portrait: <MiloPortrait />,
    },
    {
      name: "Slash",
      role: t("artists.slash.role"),
      desc: t("artists.slash.desc"),
      href: "https://linktr.ee/MT3Studios",
      cta: t("artists.slash.visit"),
      icon: Guitar,
      accent: "text-pinky",
      border: "hover:border-pinky/60",
      glow: "hover:shadow-[0_0_48px_-12px_rgba(244,114,182,0.55)]",
      ring: "border-pinky/30",
      chip: "bg-pinky/10 text-pinky",
      portrait: <SlashPortrait />,
    },
  ];

  return (
    <section id="artists" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading heading={t("artists.heading")} />

        <div className="grid gap-6 sm:grid-cols-2">
          {artists.map((artist) => {
            const Icon = artist.icon;
            return (
              <div
                key={artist.name}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition-all duration-300",
                  artist.border,
                  artist.glow,
                )}
              >
                <div className="relative h-56 overflow-hidden border-b border-border/60">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    {artist.portrait}
                  </div>
                  <span
                    className={cn(
                      "absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur",
                      artist.ring,
                      artist.chip,
                      "bg-background/60",
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {artist.role}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 text-center">
                  <h3 className="font-display text-2xl font-bold">
                    <span className={artist.accent}>{artist.name}</span>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {artist.desc}
                  </p>
                  <a
                    href={artist.href}
                    target={artist.href.startsWith("#") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={cn(
                      "mx-auto mt-5 inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-6 py-2.5 text-sm font-semibold transition-all hover:brightness-125",
                      artist.accent,
                    )}
                  >
                    {artist.cta}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <ButterflyMark className="h-10 w-10 opacity-40" />
        </div>
      </div>
    </section>
  );
}