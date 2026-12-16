import { ImagePlus, Music, Clapperboard, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

const SERVICE_STYLES = [
  { icon: ImagePlus, chip: "bg-primary/10 text-primary border-primary/30", bar: "from-primary to-sky" },
  { icon: Music, chip: "bg-mint/10 text-mint border-mint/30", bar: "from-mint to-primary" },
  { icon: Clapperboard, chip: "bg-pinky/10 text-pinky border-pinky/30", bar: "from-pinky to-primary" },
  { icon: ShoppingBag, chip: "bg-sky/10 text-sky border-sky/30", bar: "from-sky to-mint" },
];

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { title: t("services.imagery.title"), desc: t("services.imagery.desc") },
    { title: t("services.music.title"), desc: t("services.music.desc") },
    { title: t("services.animation.title"), desc: t("services.animation.desc") },
    { title: t("services.merch.title"), desc: t("services.merch.desc") },
  ];

  return (
    <section id="services" className="relative bg-primary/[0.03] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading heading={t("services.heading")} sub={t("services.sub")} />

        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => {
            const s = SERVICE_STYLES[i];
            const Icon = s.icon;
            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-[2rem] border border-border bg-card p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-[0_0_40px_-16px_rgba(52,211,153,0.4)]"
              >
                <div
                  className={cn(
                    "absolute left-0 top-0 h-full w-1 bg-gradient-to-b opacity-60",
                    s.bar,
                  )}
                />
                <span className={cn("mb-4 inline-flex rounded-2xl border p-3", s.chip)}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}