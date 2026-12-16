import { useState } from "react";
import { Link } from "react-router-dom";
import { Music2, ExternalLink, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { LYRICS } from "@/data/lyrics";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import ButterflyMark from "./ButterflyMark";
import coverTuDulceVaivenReimagined from "@/assets/cover-tu-dulce-vaiven-reimagined.jpg";
import coverTuDulceVaiven from "@/assets/cover-tu-dulce-vaiven.jpg";
import coverSweetSway from "@/assets/cover-sweet-sway.jpg";
import coverYouMakeMeVulnerable from "@/assets/cover-you-make-me-vulnerable.png";
import coverAmaiYuragi from "@/assets/cover-amai-yuragi.jpg";
import coverMyLittleStreusel from "@/assets/cover-my-little-streusel.jpg";

const TRACKS: { title: string; accent: string; note: string; cover?: string }[] = [
  {
    title: "Tu Dulce Vaivén",
    accent: "text-primary",
    note: "Spanish · English",
    cover: coverTuDulceVaiven,
  },
  {
    title: "Sweet Sway",
    accent: "text-pinky",
    note: "English",
    cover: coverSweetSway,
  },
  {
    title: "You Make Me Vulnerable",
    accent: "text-mint",
    note: "English",
    cover: coverYouMakeMeVulnerable,
  },
  {
    title: "Tu Dulce Vaivén (Reimagined)",
    accent: "text-sky",
    note: "Spanish · English",
    cover: coverTuDulceVaivenReimagined,
  },
  {
    title: "Amai Yuragi",
    accent: "text-pinky",
    note: "Japanese",
    cover: coverAmaiYuragi,
  },
  {
    title: "My Little Streusel",
    accent: "text-mint",
    note: "Slash Yasumiko",
    cover: coverMyLittleStreusel,
  },
];

const SPOTIFY_ARTIST_EMBED =
  "https://open.spotify.com/embed/artist/7JnzoaRCRWtVOp59Kca4iT?utm_source=generator&theme=0";
const SPOTIFY_SLASH_TRACK_EMBED =
  "https://open.spotify.com/embed/track/268rkVzp5YuJQTjyFsee3O?utm_source=generator&theme=0";

const PLATFORMS: { name: string; href: string }[] = [
  { name: "Spotify", href: "https://open.spotify.com/artist/7JnzoaRCRWtVOp59Kca4iT" },
  { name: "Apple Music", href: "https://music.apple.com/us/artist/milo-yasumiko/6840286541" },
  { name: "Amazon Music", href: "https://www.amazon.com/music/player/artists/B0HT6FMFJ9/milo-yasumiko" },
  { name: "iHeartRadio", href: "https://www.iheart.com/artist/milo-yasumiko-53391151/" },
  { name: "Qobuz", href: "https://www.qobuz.com/us-en/interpreter/milo-yasumiko/37106414" },
];


export default function MusicSection() {
  const { t } = useLanguage();
  const [openLyrics, setOpenLyrics] = useState<string | null>(null);

  return (
    <section id="music" className="relative overflow-hidden bg-pinky/[0.03] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-pinky/10 blur-[110px]" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading heading={t("music.heading")} sub={t("music.sub")} accent="pink" />

        {/* Spotify players — streamable, no downloads */}
        <div className="mx-auto mb-8 grid max-w-5xl gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-primary">
              Milo Yasumiko
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-2xl shadow-black/40">
              <iframe
                title="Milo Yasumiko on Spotify"
                src={SPOTIFY_ARTIST_EMBED}
                width="100%"
                height="352"
                style={{ border: 0 }}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              />
            </div>
          </div>
          <div>
            <div className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-pinky">
              {t("music.slash.label")}
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-2xl shadow-black/40">
              <iframe
                title="Slash Yasumiko on Spotify"
                src={SPOTIFY_SLASH_TRACK_EMBED}
                width="100%"
                height="352"
                style={{ border: 0 }}
                loading="lazy"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Track list */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border/60 px-6 py-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {t("music.track")}
                </span>
                <Link
                  to="/lyrics"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:brightness-125"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t("music.lyrics")} →
                </Link>
              </div>
              <ul>
                {TRACKS.map((track, i) => (
                  <li
                    key={track.title}
                    className="group flex items-center gap-4 border-b border-border/40 px-6 py-4 transition-colors last:border-b-0 hover:bg-secondary/40"
                  >
                    <span className="font-display w-6 text-sm font-bold text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {track.cover ? (
                      <img
                        src={track.cover}
                        alt={`${track.title} cover`}
                        className="h-12 w-12 rounded-xl border border-border/60 object-cover shadow-lg transition-transform duration-300 group-hover:scale-110"
                      />
                    ) : (
                      <span className="rounded-full bg-secondary/70 p-2 text-muted-foreground transition-colors group-hover:text-primary">
                        <Music2 className="h-4 w-4" />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className={`font-semibold ${track.accent}`}>{track.title}</div>
                      <div className="text-xs text-muted-foreground">{track.note}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenLyrics(track.title)}
                      aria-label={`${t("music.lyrics")}: ${track.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {t("music.lyrics")}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Platforms + Milo identity */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-[2rem] border border-border bg-card p-6">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t("music.where")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {PLATFORMS.map((p) => (
                  <a
                    key={p.name}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:text-primary"
                  >
                    {p.name}
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-pinky/10 p-6">
              <ButterflyMark className="absolute -right-6 -top-6 h-32 w-32 opacity-10" />
              <div className="font-display text-2xl font-bold">
                Milo <span className="text-gradient-cool">Yasumiko</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {t("about.kanji")} — {t("about.meaning")}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t("about.p1")}</p>
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={openLyrics !== null}
        onOpenChange={(open) => !open && setOpenLyrics(null)}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">
              {openLyrics} — {t("music.lyrics")}
            </DialogTitle>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto whitespace-pre-line rounded-2xl bg-secondary/40 p-5 text-sm leading-relaxed">
            {openLyrics ? LYRICS[openLyrics] ?? "—" : ""}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}