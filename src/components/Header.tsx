import { useEffect, useState } from "react";
import { Menu, X, ShoppingBag, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import ButterflyMark from "./ButterflyMark";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#work", key: "nav.work" },
  { href: "#music", key: "nav.music" },
  { href: "#services", key: "nav.services" },
  { href: "#about", key: "nav.about" },
  { href: "#shop", key: "nav.shop" },
  { href: "#contact", key: "nav.contact" },
];

export default function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass-panel border-b border-border/60 shadow-lg shadow-black/20" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <ButterflyMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" />
          <div className="leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              MT3 <span className="text-gradient-cool">Studios</span>
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <a
            href="https://www.etsy.com/shop/MT3Studios"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-6px_rgba(34,211,238,0.8)] transition-all duration-200 hover:shadow-[0_0_32px_-4px_rgba(34,211,238,0.9)] hover:brightness-110"
          >
            <ShoppingBag className="h-4 w-4" />
            {t("nav.shop")}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setOpen(!open)}
            className="rounded-full border border-border bg-secondary/60 p-2.5 text-foreground"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass-panel border-t border-border/60 lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                {t(link.key)}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}