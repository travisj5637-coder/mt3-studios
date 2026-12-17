import { ArrowLeft, FileText, Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import { LYRICS } from "@/data/lyrics";
import coverTuDulceVaiven from "@/assets/cover-tu-dulce-vaiven.jpg";
import coverTuDulceVaivenReimagined from "@/assets/cover-tu-dulce-vaiven-reimagined.jpg";
import coverSweetSway from "@/assets/cover-sweet-sway.jpg";
import coverYouMakeMeVulnerable from "@/assets/cover-you-make-me-vulnerable.png";
import coverAmaiYuragi from "@/assets/cover-amai-yuragi.jpg";
import coverMyLittleStreusel from "@/assets/cover-my-little-streusel.jpg";

const TRACK_META: Record<string, { accent: string; note: string; cover?: string }> = {
  "Tu Dulce Vaivén": { accent: "text-primary", note: "Spanish · English", cover: coverTuDulceVaiven },
  "Sweet Sway": { accent: "text-pinky", note: "English", cover: coverSweetSway },
  "You Make Me Vulnerable": { accent: "text-mint", note: "English", cover: coverYouMakeMeVulnerable },
  "Tu Dulce Vaivén (Reimagined)": { accent: "text-sky", note: "Spanish · English", cover: coverTuDulceVaivenReimagined },
  "Amai Yuragi": { accent: "text-pinky", note: "Japanese", cover: coverAmaiYuragi },
  "My Little Streusel": { accent: "text-mint", note: "Slash Yasumiko", cover: coverMyLittleStreusel },
};

const ORDER = Object.keys(LYRICS);

export default function Lyrics() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 glass-surface">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            MT3 Studios
          </Link>
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Lyrics
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 text-center">
          <span className="mb-4 inline-flex rounded-2xl border border-primary/30 bg-primary/10 p-3 text-primary">
            <FileText className="h-6 w-6" />
          </span>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Song <span className="text-primary">Lyrics</span>
          </h1>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-primary to-sky" />
          <p className="mt-4 text-sm text-muted-foreground">
            Milo Yasumiko 安港子 · MT3 Studios
          </p>
        </div>

        <nav className="glass-surface mb-12 rounded-[2rem] p-5">
          <div className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Jump to a song
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {ORDER.map((title) => {
              const meta = TRACK_META[title] ?? { accent: "text-primary", note: "" };
              return (
                <a
                  key={title}
                  href={`#${title}`}
                  className={`inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm font-medium transition-all hover:border-primary/50 hover:text-foreground ${meta.accent}`}
                >
                  {meta.cover && (
                    <img
                      src={meta.cover}
                      alt=""
                      className="h-5 w-5 rounded-md border border-border/60 object-cover"
                    />
                  )}
                  {title}
                </a>
              );
            })}
          </div>
        </nav>

        <div className="space-y-8">
          {ORDER.map((title) => {
            const meta = TRACK_META[title] ?? { accent: "text-primary", note: "" };
            return (
              <article
                key={title}
                id={title}
                className="glass-surface overflow-hidden rounded-[2rem]"
              >
                <div className="flex items-center gap-3 border-b border-border/60 px-6 py-4">
                  {meta.cover ? (
                    <img
                      src={meta.cover}
                      alt={`${title} album cover`}
                      className="h-10 w-10 rounded-lg border border-border/60 object-cover shadow-lg"
                    />
                  ) : (
                    <span className="rounded-full bg-secondary/70 p-2 text-muted-foreground">
                      <Music2 className="h-4 w-4" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <h2 className={`font-display text-lg font-bold ${meta.accent}`}>{title}</h2>
                    {meta.note && (
                      <div className="text-xs text-muted-foreground">{meta.note}</div>
                    )}
                  </div>
                </div>
                <div className="whitespace-pre-line px-6 py-6 text-sm leading-relaxed text-foreground/90">
                  {LYRICS[title]}
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          ← Back to MT3 Studios
        </Link>
      </footer>
    </div>
  );
}