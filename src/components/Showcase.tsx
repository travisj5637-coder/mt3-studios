import { useState } from "react";
import { ArrowUpRight, ImageIcon, Music, Film } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import imagery1 from "@/assets/imagery-1.png";
import imagery2 from "@/assets/imagery-2.jpg";
import imagery3 from "@/assets/imagery-3.jpg";
import { cn } from "@/lib/utils";

const IMAGERY_ARTS = [imagery1, imagery2, imagery3];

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
          <stop offset="0%" stopColor="#164e63" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#701a3d" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="imgAurora" cx="70%" cy="20%" r="60%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="url(#imgSky)" />
      <rect width="400" height="260" fill="url(#imgAurora)" />
      {/* stars */}
      <circle cx="60" cy="40" r="1.5" fill="#e2e8f0" opacity="0.8" />
      <circle cx="150" cy="26" r="1" fill="#e2e8f0" opacity="0.6" />
      <circle cx="250" cy="52" r="1.5" fill="#e2e8f0" opacity="0.7" />
      <circle cx="356" cy="34" r="1" fill="#e2e8f0" opacity="0.6" />
      {/* aurora ribbons */}
      <path d="M0 70 C 100 40, 200 90, 400 50" stroke="#22d3ee" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M0 90 C 120 60, 240 110, 400 74" stroke="#34d399" strokeWidth="1.5" fill="none" opacity="0.4" />
      {/* layered mountains */}
      <path d="M0 200 L80 110 L140 170 L220 90 L300 180 L400 120 V260 H0 Z" fill="#1e293b" />
      <path d="M0 230 L110 160 L200 210 L310 150 L400 200 V260 H0 Z" fill="#0f172a" />
      <circle cx="320" cy="60" r="24" fill="#22d3ee" opacity="0.85" />
      <circle cx="320" cy="60" r="42" fill="#22d3ee" opacity="0.12" />
    </svg>
  );
}

function AnimationArt() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="animGlow" cx="50%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#155e75" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0b1220" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="url(#animGlow)" />
      {/* speed ribbons */}
      <path d="M-20 200 C 100 60, 300 60, 420 180" stroke="#22d3ee" strokeWidth="2.5" fill="none" opacity="0.9" />
      <path d="M-20 220 C 110 100, 290 100, 420 200" stroke="#f472b6" strokeWidth="2" fill="none" opacity="0.55" />
      <path d="M-20 180 C 120 30, 280 30, 420 160" stroke="#34d399" strokeWidth="1.5" fill="none" opacity="0.45" />
      {/* running silhouette */}
      <g transform="translate(178 108)">
        <circle cx="22" cy="0" r="13" fill="#e2e8f0" />
        <path
          d="M22 13 C 12 34, 12 58, 20 82 M22 28 C 34 38, 40 52, 38 68 M22 28 C 10 40, 4 54, 8 70"
          stroke="#e2e8f0"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      {/* motion particles trailing behind */}
      <circle cx="130" cy="92" r="4" fill="#f472b6" opacity="0.85" />
      <circle cx="104" cy="112" r="3" fill="#22d3ee" opacity="0.7" />
      <circle cx="82" cy="128" r="2" fill="#34d399" opacity="0.6" />
      <circle cx="290" cy="88" r="4" fill="#34d399" opacity="0.85" />
      <circle cx="316" cy="102" r="2.5" fill="#22d3ee" opacity="0.6" />
    </svg>
  );
}

function MusicArt() {
  const bars = [14, 34, 58, 84, 110, 128, 96, 132, 104, 72, 92, 52, 74, 38, 20];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="musicGlow" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#0e7490" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0b1220" />
        </radialGradient>
      </defs>
      <rect width="400" height="260" fill="url(#musicGlow)" />
      {/* equalizer bars with rounded caps, cycling cool tones */}
      {bars.map((h, i) => (
        <rect
          key={i}
          x={24 + i * 24}
          y={130 - h / 2}
          width="9"
          height={h}
          rx="4.5"
          fill={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#34d399" : "#f472b6"}
          opacity={0.45 + (h / 132) * 0.55}
        />
      ))}
      {/* flowing melody line through the bars */}
      <path
        d="M16 130 C 90 70, 160 180, 240 110 S 360 90, 388 124"
        stroke="#e2e8f0"
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
      />
      {/* butterfly dissolving into particles on the right */}
      <circle cx="356" cy="60" r="3" fill="#22d3ee" opacity="0.8" />
      <circle cx="370" cy="72" r="2" fill="#f472b6" opacity="0.6" />
      <circle cx="344" cy="80" r="1.5" fill="#34d399" opacity="0.6" />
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
                <div className="relative h-44 overflow-hidden border-b border-border/60">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    {card.art}
                  </div>
                  {/* subtle cool-tone veil that lifts on hover */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-30" />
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