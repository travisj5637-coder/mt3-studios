import { ExternalLink, Drama } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import ButterflyMark from "./ButterflyMark";
import miloPhoto from "@/assets/milo.png";
import slashPhoto from "@/assets/slash.png";
import { cn } from "@/lib/utils";


export default function Artists() {
  const { t } = useLanguage();

  const artists = [
    {
      name: "Milo Yasumiko",
      role: t("artists.milo.role"),
      desc: t("artists.milo.desc"),
      href: "#music",
      cta: t("artists.milo.visit"),
      streams: [
        { name: "Spotify", href: "https://open.spotify.com/artist/7JnzoaRCRWtVOp59Kca4iT" },
        { name: "Apple Music", href: "https://music.apple.com/us/artist/milo-yasumiko/6840286541" },
        { name: "Amazon Music", href: "https://www.amazon.com/music/player/artists/B0HT6FMFJ9/milo-yasumiko" },
        { name: "iHeartRadio", href: "https://www.iheart.com/artist/milo-yasumiko-53391151/" },
      ],
      accent: "text-primary",
      border: "hover:border-primary/60",
      glow: "hover:shadow-[0_0_48px_-12px_rgba(34,211,238,0.55)]",
      ring: "border-primary/30",
      chip: "bg-primary/10 text-primary",
      portrait: (
        <img
          src={miloPhoto}
          alt="Milo Yasumiko"
          className="h-full w-full object-cover object-[center_20%]"
        />
      ),
    },
    {
      name: "Slash Yasumiko",
      role: t("artists.slash.role"),
      desc: t("artists.slash.desc"),
      href: "https://linktr.ee/MT3Studios",
      cta: t("artists.slash.visit"),
      streams: [
        { name: "Apple Music", href: "https://music.apple.com/us/artist/slash-yasumiko/6840294247" },
        { name: "Amazon Music", href: "https://music.amazon.it/artists/B0HT6SDNSQ/slash-yasumiko" },
        { name: "iHeartRadio", href: "https://www.iheart.com/artist/slash-yasumiko-53391328/songs/my-little-streusel-451262712/" },
      ],
      accent: "text-pinky",
      border: "hover:border-pinky/60",
      glow: "hover:shadow-[0_0_48px_-12px_rgba(244,114,182,0.55)]",
      ring: "border-pinky/30",
      chip: "bg-pinky/10 text-pinky",
      portrait: (
        <img
          src={slashPhoto}
          alt="Slash Yasumiko"
          className="h-full w-full object-cover object-[center_15%]"
        />
      ),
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
                    <Drama className="h-3.5 w-3.5" />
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
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    {artist.streams.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-xs font-medium text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground"
                      >
                        {s.name}
                        <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                      </a>
                    ))}
                  </div>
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