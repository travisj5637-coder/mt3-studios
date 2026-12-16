import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";

const EMBED_SOURCES = [
  "https://assets.pinterest.com/ext/embed.html?id=604537950029604402",
  "https://assets.pinterest.com/ext/embed.html?id=604537950029605739",
  "https://assets.pinterest.com/ext/embed.html?id=604537950029641859",
];

const VIDEO_IDS = ["Qom9FhzXxTQ", "xJJ7aVJbBdM", "UxE9NLIV8xQ", "MK1rehUHyKs", "BLFgrdAIKSs"];

export default function TheBeginning() {
  const { t } = useLanguage();

  return (
    <section id="beginning" className="relative bg-mint/[0.03] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading heading={t("beginning.heading")} accent="mint" />

        <p className="mx-auto mb-12 max-w-xl text-center font-display text-lg italic text-muted-foreground sm:text-xl">
          “{t("beginning.light")}”
        </p>

        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-start">
          {EMBED_SOURCES.map((src) => (
            <div
              key={src}
              className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-sm"
            >
              <iframe
                src={src}
                height={696}
                width={345}
                frameBorder="0"
                scrolling="no"
                title="Pinterest embed"
                className="block"
              />
            </div>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-mint/40" />
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.3em] text-mint">
              {t("beginning.early3d")}
            </h3>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-mint/40" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VIDEO_IDS.map((id) => (
            <div
              key={id}
              className="glow-ring overflow-hidden rounded-[2rem] bg-black shadow-2xl shadow-black/50"
            >
              <div className="relative aspect-video w-full">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${id}`}
                  title={`MT3 Studios video ${id}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-border/60 p-3 text-center">
                <a
                  href={`https://youtu.be/${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-mint"
                >
                  youtu.be/{id}
                </a>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}