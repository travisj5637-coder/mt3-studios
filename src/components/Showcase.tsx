import { ArrowUpRight, ImageIcon, Music, Film } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

type CardStyle = "cyan" | "pink" | "mint";

const CARD_CLASSES: Record<
  CardStyle,
  { icon: string; ring: string; glow: string; chip: string }
> = {
  cyan: {
    icon: "text-primary",
    ring: "hover:border-primary/60",
    glow: "hover:shadow-[0_0_48px_-12px_rgba(34,211,238,0.5)]",
    chip: "bg-primary/10 text-primary border-primary/30",
  },
  pink: {
    icon: "text-pinky",
    ring: "hover:border-pinky/60",
    glow: "hover:shadow-[0_0_48px_-12px_rgba(244,114,182,0.5)]",
    chip: "bg-pinky/10 text-pinky border-pinky/30",
  },
  mint: {
    icon: "text-mint",
    ring: "hover:border-mint/60",
    glow: "hover:shadow-[0_0_48px_-12px_rgba(52,211,153,0.5)]",
    chip: "bg-mint/10 text-mint border-mint/30",
  },
};

/* Decorative generative-art visuals, drawn in SVG so they always load */
function ImageryArt() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="imgSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e7490" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#imgSky)" />
      <path d="M0 200 L80 110 L140 170 L220 90 L300 180 L400 120 V260 H0 Z" fill="#1e293b" />
      <path d="M0 230 L110 160 L200 210 L310 150 L400 200 V260 H0 Z" fill="#0f172a" />
      <circle cx="320" cy="60" r="26" fill="#22d3ee" opacity="0.8" />
      <circle cx="320" cy="60" r="40" fill="#22d3ee" opacity="0.15" />
    </svg>
  );
}

function AnimationArt() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="260" fill="#111827" />
      <path d="M40 220 C 120 60, 280 60, 360 200" stroke="#22d3ee" strokeWidth="2.5" fill="none" opacity="0.9" />
      <path d="M60 230 C 140 90, 270 90, 340 210" stroke="#f472b6" strokeWidth="2" fill="none" opacity="0.6" />
      <path d="M20 210 C 110 40, 290 40, 380 190" stroke="#34d399" strokeWidth="1.5" fill="none" opacity="0.5" />
      {/* silhouette figure */}
      <g transform="translate(180 120)">
        <circle cx="20" cy="0" r="14" fill="#e2e8f0" />
        <path d="M20 14 C 8 40, 10 70, 20 96 M20 30 C 34 44, 40 60, 36 80 M20 30 C 6 44, 2 62, 6 78" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
      {/* motion trails */}
      <circle cx="120" cy="96" r="4" fill="#f472b6" opacity="0.8" />
      <circle cx="96" cy="120" r="3" fill="#22d3ee" opacity="0.7" />
      <circle cx="290" cy="90" r="4" fill="#34d399" opacity="0.8" />
    </svg>
  );
}

function MusicArt() {
  const bars = [18, 42, 70, 96, 120, 96, 130, 110, 80, 100, 60, 88, 46, 70, 34];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="260" fill="#0b1220" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={28 + i * 24}
          y={130 - h / 2}
          width="10"
          height={h}
          rx="5"
          fill={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#34d399" : "#f472b6"}
          opacity={0.5 + (h / 130) * 0.5}
        />
      ))}
      <path
        d="M20 130 Q 200 40, 380 130"
        stroke="#e2e8f0"
        strokeWidth="1.5"
        fill="none"
        opacity="0.25"
      />
    </svg>
  );
}

export default function Showcase() {
  const { t } = useLanguage();

  const cards: {
    style: CardStyle;
    icon: React.ReactNode;
    title: string;
    desc: string;
    art: React.ReactNode;
    link: string;
    linkLabel: string;
  }[] = [
    {
      style: "cyan",
      icon: <ImageIcon className="h-5 w-5" />,
      title: t("showcase.imagery.title"),
      desc: t("showcase.imagery.desc"),
      art: <ImageryArt />,
      link: "https://www.pinterest.com/search/pins/?q=mt3%20studios",
      linkLabel: t("showcase.view"),
    },
    {
      style: "pink",
      icon: <Film className="h-5 w-5" />,
      title: t("showcase.animation.title"),
      desc: t("showcase.animation.desc"),
      art: <AnimationArt />,
      link: "https://linktr.ee/MT3Studios",
      linkLabel: t("showcase.view"),
    },
    {
      style: "mint",
      icon: <Music className="h-5 w-5" />,
      title: t("showcase.music.title"),
      desc: t("showcase.music.desc"),
      art: <MusicArt />,
      link: "#music",
      linkLabel: t("showcase.listen"),
    },
  ];

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading heading={t("showcase.heading")} sub={t("showcase.sub")} />

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const c = CARD_CLASSES[card.style];
            return (
              <a
                key={card.title}
                href={card.link}
                target={card.link.startsWith("#") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition-all duration-300",
                  c.ring,
                  c.glow,
                )}
              >
                <div className="h-44 overflow-hidden border-b border-border/60">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    {card.art}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className={cn("rounded-full border p-2", c.chip, "border")}>{card.icon}</span>
                    <h3 className="font-display text-xl font-bold">{card.title}</h3>
                  </div>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
                  <span className={cn("mt-4 inline-flex items-center gap-1 text-sm font-semibold", c.icon)}>
                    {card.linkLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}