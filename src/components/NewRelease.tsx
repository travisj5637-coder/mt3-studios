import { Play } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import SocialIcons from "./SocialIcons";

const VIDEO_ID = "S2y7rA1FaXc";

export default function NewRelease() {
  const { t } = useLanguage();

  return (
    <section id="release" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-72 w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pinky/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading heading={t("release.heading")} sub={t("release.sub")} accent="pink" />

        <SocialIcons className="mb-10" />

        <div className="glow-ring overflow-hidden rounded-[2rem] bg-black shadow-2xl shadow-black/50">
          <div className="relative aspect-video w-full">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
              title={t("release.heading")}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-6 text-center">
          <a
            href={`https://youtu.be/${VIDEO_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-6 py-2.5 text-sm font-semibold text-foreground transition-all hover:border-pinky/50 hover:brightness-125"
          >
            <Play className="h-4 w-4 text-pinky" />
            youtu.be/{VIDEO_ID}
          </a>
        </div>
      </div>
    </section>
  );
}