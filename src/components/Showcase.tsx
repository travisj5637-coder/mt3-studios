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
  return (
    <iframe
      src="https://www.youtube.com/embed/y1ykkKPd0FE"
      title="Milo Yasumiko — music short"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="mx-auto h-full w-full"
    />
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
                <div className="relative h-80 overflow-hidden border-b border-border/60 transition-transform duration-500 group-hover:scale-[1.02]">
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