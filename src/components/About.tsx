import { Quote, Heart, Shield, Waves, Music2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import ButterflyMark from "./ButterflyMark";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-96 w-[600px] -translate-x-1/2 rounded-full bg-mint/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card p-8 sm:p-12">
          <ButterflyMark className="absolute -right-10 -top-10 h-56 w-56 opacity-[0.07]" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-pinky/10 blur-[90px]" />

          <div className="relative grid gap-10 lg:grid-cols-5">
            {/* Identity card */}
            <div className="lg:col-span-2">
              <div className="relative rounded-[2rem] border border-primary/25 bg-gradient-to-b from-primary/10 to-transparent p-8 text-center">
                {/* frame corner brackets, matching the studio logo format */}
                <span className="pointer-events-none absolute left-4 top-4 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-primary/60" />
                <span className="pointer-events-none absolute right-4 top-4 h-4 w-4 rounded-tr-lg border-r-2 border-t-2 border-mint/60" />
                <span className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 rounded-bl-lg border-b-2 border-l-2 border-pinky/60" />
                <span className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-sky/60" />
                <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-primary/30 bg-background/60 shadow-[0_0_40px_-8px_rgba(52,211,153,0.5)]">
                  <ButterflyMark className="h-14 w-14" />
                </div>
                <h3 className="font-display text-2xl font-bold">Milo Yasumiko</h3>
                <div className="mt-1 font-display text-xl text-gradient-cool">安港子</div>
                <p className="mt-2 text-sm italic text-muted-foreground">{t("about.meaning")}</p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-pinky/25 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <Heart className="h-3.5 w-3.5 text-pinky" /> {t("about.chip.love")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/25 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <Shield className="h-3.5 w-3.5 text-mint" /> {t("about.chip.guard")}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                    <Waves className="h-3.5 w-3.5 text-primary" /> {t("about.chip.harbor")}
                  </span>
                </div>
              </div>
            </div>

            {/* Story */}
            <div className="flex flex-col justify-center lg:col-span-3">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-pinky/30 bg-pinky/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-pinky">
                {t("nav.about")}
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {t("about.heading")}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{t("about.p1")}</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t("about.p2")}</p>

              <blockquote className="mt-7 flex gap-3 rounded-3xl border border-border/70 bg-secondary/30 p-5">
                <Quote className="h-5 w-5 shrink-0 text-primary" />
                <p className="font-display text-base font-medium italic leading-relaxed text-foreground">
                  {t("about.quote")}
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}