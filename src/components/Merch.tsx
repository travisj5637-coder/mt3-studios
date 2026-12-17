import { Shirt, Frame, StickyNote, Coffee, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import { ButterflyCluster } from "./Atmosphere";
import { openExternal } from "@/utils/openExternal";
import { cn } from "@/lib/utils";

const PRODUCT_STYLES = [
  { icon: Shirt, chip: "bg-primary/10 text-primary border-primary/30" },
  { icon: Frame, chip: "bg-pinky/10 text-pinky border-pinky/30" },
  { icon: StickyNote, chip: "bg-mint/10 text-mint border-mint/30" },
  { icon: Coffee, chip: "bg-sky/10 text-sky border-sky/30" },
];

export default function Merch() {
  const { t } = useLanguage();

  const products = [
    { title: t("shop.shirts.title"), desc: t("shop.shirts.desc") },
    { title: t("shop.canvas.title"), desc: t("shop.canvas.desc") },
    { title: t("shop.posters.title"), desc: t("shop.posters.desc") },
    { title: t("shop.mugs.title"), desc: t("shop.mugs.desc") },
  ];

  return (
    <section id="shop" className="relative overflow-hidden py-20 sm:py-28">
      <ButterflyCluster className="right-8 top-14 hidden sm:flex" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading heading={t("shop.heading")} sub={t("shop.sub")} accent="mint" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => {
            const s = PRODUCT_STYLES[i];
            const Icon = s.icon;
            return (
              <div
                key={product.title}
                className="glass-surface group rounded-[2rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_40px_-16px_rgba(5,173,152,0.4)]"
              >
                <span className={cn("mb-4 inline-flex rounded-2xl border p-3", s.chip)}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-bold">{product.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://www.etsy.com/shop/MT3StudioMerch"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              openExternal("https://www.etsy.com/shop/MT3StudioMerch");
            }}
            className="glass-chip inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-base font-bold text-foreground transition-all duration-200 hover:border-primary/60 hover:shadow-[0_0_32px_-6px_rgba(5,173,152,0.5)]"
          >
            {t("shop.visit")}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}