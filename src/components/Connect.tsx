import { ExternalLink, Pin, ShoppingBag, Link2, Radio } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

const LINK_STYLES = [
  { icon: Link2, hover: "hover:border-primary/60", glow: "hover:shadow-[0_0_40px_-12px_rgba(34,211,238,0.5)]", color: "text-primary" },
  { icon: Pin, hover: "hover:border-pinky/60", glow: "hover:shadow-[0_0_40px_-12px_rgba(244,114,182,0.5)]", color: "text-pinky" },
  { icon: ShoppingBag, hover: "hover:border-mint/60", glow: "hover:shadow-[0_0_40px_-12px_rgba(52,211,153,0.5)]", color: "text-mint" },
  { icon: Radio, hover: "hover:border-sky/60", glow: "hover:shadow-[0_0_40px_-12px_rgba(56,189,248,0.5)]", color: "text-sky" },
];

export default function Connect() {
  const { t } = useLanguage();

  const links = [
    { label: t("connect.linktree"), href: "https://linktr.ee/MT3Studios", desc: "All studio links in one place" },
    { label: t("connect.pinterest"), href: "https://www.pinterest.com/search/pins/?q=mt3%20studios", desc: "Imagery boards & gallery pins" },
    { label: t("connect.etsy"), href: "https://www.etsy.com/shop/MT3StudioMerch", desc: "Shirts · canvas · posters · mugs" },
    { label: t("connect.streaming"), href: "https://linktr.ee/MT3Studios", desc: "Spotify · Apple Music · Amazon Music" },
  ];

  return (
    <section id="connect" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading heading={t("connect.heading")} sub={t("connect.sub")} />

        <div className="grid gap-4 sm:grid-cols-2">
          {links.map((link, i) => {
            const s = LINK_STYLES[i];
            const Icon = s.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex items-center gap-4 rounded-[2rem] border border-border bg-card p-5 transition-all duration-300",
                  s.hover,
                  s.glow,
                )}
              >
                <span className={cn("rounded-2xl bg-secondary/60 p-3 transition-colors", s.color)}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-foreground">{link.label}</div>
                  <div className="truncate text-xs text-muted-foreground">{link.desc}</div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}