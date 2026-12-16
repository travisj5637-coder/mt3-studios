import { useState } from "react";
import { ArrowUpRight, ImageIcon, Music, Film } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import imagery1 from "@/assets/imagery-1.png";
import imagery2 from "@/assets/imagery-2.jpg";
import imagery3 from "@/assets/imagery-3.jpg";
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

function ImageryArt() {
  const images = [imagery1, imagery2, imagery3];
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0b1220] p-2">
      {images.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          className="h-full w-auto object-contain"
        />
      ))}
    </div>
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
      art: (
        <iframe
          src="https://assets.pinterest.com/ext/embed.html?id=604537950029600823"
          width="236"
          height="525"
          frameBorder="0"
          scrolling="no"
          title="Animation Pinterest board"
          className="mx-auto h-full w-auto"
        />
      ),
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
                <div className="relative h-52 overflow-hidden border-b border-border/60 transition-transform duration-500 group-hover:scale-[1.02]">
                  <div className="h-full w-full">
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