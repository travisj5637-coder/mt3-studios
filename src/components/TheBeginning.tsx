import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";

const EMBED_SOURCES = [
  "https://assets.pinterest.com/ext/embed.html?id=604537950029604402",
  "https://assets.pinterest.com/ext/embed.html?id=604537950029605739",
  "https://assets.pinterest.com/ext/embed.html?id=604537950029641859",
];

export default function TheBeginning() {
  const { t } = useLanguage();

  return (
    <section id="beginning" className="relative bg-mint/[0.03] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading heading={t("beginning.heading")} accent="mint" />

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
      </div>
    </section>
  );
}