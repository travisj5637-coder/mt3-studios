import { ArrowLeft, ExternalLink, Image as ImageIcon, Music2 } from "lucide-react";
import { Link, useParams, Navigate } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import ButterflyMark from "@/components/ButterflyMark";
import miloPhoto from "@/assets/milo.png";
import slashPhoto from "@/assets/slash.png";

interface ArtistData {
  name: string;
  accent: string;
  ring: string;
  photo: string;
  role: string;
  story: string[];
  quote: string;
  chips: { label: string; icon: "heart" | "shield" | "waves" | "headphones" | "anchor" | "eye" }[];
  streams: { name: string; href: string }[];
  gallery: string[];
}

export default function Artist() {
  const { slug } = useParams();
  const { t } = useLanguage();

  const artists: Record<string, ArtistData> = {
    milo: {
      name: "Milo Yasumiko",
      accent: "text-primary",
      ring: "border-primary/40",
      photo: miloPhoto,
      role: t("artists.milo.role"),
      story: [t("about.p1"), t("about.p2")],
      quote: t("about.quote"),
      chips: [
        { label: t("about.chip.love"), icon: "heart" },
        { label: t("about.chip.guard"), icon: "shield" },
        { label: t("about.chip.harbor"), icon: "waves" },
      ],
      streams: [
        { name: "Spotify", href: "https://open.spotify.com/artist/7JnzoaRCRWtVOp59Kca4iT" },
        { name: "Apple Music", href: "https://music.apple.com/us/artist/milo-yasumiko/6840286541" },
        { name: "Amazon Music", href: "https://www.amazon.com/music/player/artists/B0HT6FMFJ9/milo-yasumiko" },
        { name: "iHeartRadio", href: "https://www.iheart.com/artist/milo-yasumiko-53391151/" },
      ],
      gallery: [],
    },
    slash: {
      name: "Slash Yasumiko",
      accent: "text-sky",
      ring: "border-sky/40",
      photo: slashPhoto,
      role: t("artists.slash.role"),
      story: [t("about.slash.p1"), t("about.slash.p2")],
      quote: t("about.slash.quote"),
      chips: [
        { label: t("about.slash.chip.voice"), icon: "headphones" },
        { label: t("about.slash.chip.calm"), icon: "anchor" },
        { label: t("about.slash.chip.watch"), icon: "eye" },
      ],
      streams: [
        { name: "Spotify", href: "https://open.spotify.com/artist/2Q6uFRQrypn6ugih6jHkki" },
        { name: "Apple Music", href: "https://music.apple.com/us/artist/slash-yasumiko/6840294247" },
        { name: "Amazon Music", href: "https://music.amazon.it/artists/B0HT6SDNSQ/slash-yasumiko" },
        { name: "iHeartRadio", href: "https://www.iheart.com/artist/slash-yasumiko-53391328/songs/my-little-streusel-451262712/" },
      ],
      gallery: [],
    },
  };

  const artist = slug ? artists[slug] : undefined;
  if (!artist) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Slim header */}
      <header className="sticky top-0 z-50 glass-surface">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            MT3 Studios
          </Link>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {artist.name}
          </span>
        </div>
      </header>

      <main className="relative mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <ButterflyMark className="pointer-events-none absolute -right-8 top-24 h-48 w-48 opacity-[0.06]" />

        {/* Identity hero */}
        <div className="relative mx-auto max-w-2xl text-center">
          <div
            className={`mx-auto h-44 w-44 overflow-hidden rounded-full border-2 ${artist.ring} bg-background/60 shadow-[0_0_48px_-10px_rgba(5,173,152,0.5)]`}
          >
            <img
              src={artist.photo}
              alt={artist.name}
              className="h-full w-full object-cover object-[center_18%]"
            />
          </div>
          <h1 className={`font-display mt-6 text-4xl font-bold tracking-tight sm:text-5xl`}>
            <span className={artist.accent}>{artist.name.split(" ")[0]}</span>{" "}
            {artist.name.split(" ").slice(1).join(" ")}
          </h1>
          <div className="mt-2 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            {artist.role}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {artist.chips.map((chip) => (
              <span
                key={chip.label}
                className="glass-chip inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-foreground"
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="glass-surface mx-auto mt-12 max-w-2xl rounded-[2.5rem] p-8 sm:p-10">
          {artist.story.map((p, i) => (
            <p key={i} className={i === 0 ? "text-base leading-relaxed text-muted-foreground" : "mt-4 text-base leading-relaxed text-muted-foreground"}>
              {p}
            </p>
          ))}
          <blockquote className="mt-7 flex gap-3 rounded-3xl border border-border/70 bg-secondary/30 p-5">
            <span className={`font-display shrink-0 text-2xl leading-none ${artist.accent}`}>“</span>
            <p className="font-display text-base font-medium italic leading-relaxed text-foreground">
              {artist.quote}
            </p>
          </blockquote>
        </div>

        {/* Gallery */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="mb-6 flex items-center justify-center gap-3">
            <ImageIcon className={`h-5 w-5 ${artist.accent}`} />
            <h2 className="font-display text-xl font-bold uppercase tracking-[0.2em]">
              Gallery
            </h2>
          </div>
          {artist.gallery.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {artist.gallery.map((src, i) => (
                <div key={i} className="overflow-hidden rounded-[2rem] border border-border shadow-lg">
                  <img src={src} alt={`${artist.name} gallery ${i + 1}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-surface rounded-[2rem] p-10 text-center">
              <p className="text-sm text-muted-foreground">
                Gallery coming soon — new pieces will appear here.
              </p>
            </div>
          )}
        </div>

        {/* Streams */}
        <div className="mx-auto mt-12 max-w-2xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            <Music2 className="h-4 w-4" />
            {t("music.where")}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {artist.streams.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-chip inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/60 hover:shadow-[0_0_24px_-6px_rgba(5,173,152,0.5)]"
              >
                {s.name}
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}