import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShoppingBag, Sparkles, FileText } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const ETSY_SHOP = "https://www.etsy.com/shop/MT3StudioMerch";

const LINKS: { href: string; key: string; external?: boolean }[] = [
  { href: "#artists", key: "nav.work" },
  { href: "#music", key: "nav.music" },
  { href: "#beginning", key: "nav.beginning" },
  { href: "#services", key: "nav.services" },
  { href: "#about", key: "nav.about" },
  { href: ETSY_SHOP, key: "nav.shop", external: true },
  { href: "#contact", key: "nav.contact" },
];

const LYRICS_LINK = "/lyrics";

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
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between px-4 py-3 transition-all duration-300 sm:px-6",
          scrolled
            ? "glass-surface mt-3 rounded-full border border-border/40 shadow-lg shadow-black/20"
            : "bg-transparent",
        )}
      >
        <a href="#top" className="group">
          <Logo size="md" className="transition-transform duration-300 group-hover:scale-[1.03]" />
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link
            to={LYRICS_LINK}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:border-primary/50 hover:text-primary"
          >
            <FileText className="h-4 w-4" />
            {t("music.lyrics")}
          </Link>
          <a
            href={ETSY_SHOP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-6px_rgba(5,173,152,0.8)] transition-all duration-200 hover:shadow-[0_0_32px_-4px_rgba(5,173,152,0.9)] hover:brightness-110"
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
        <div className="glass-surface mx-4 mt-2 rounded-[2rem] border border-border/40 lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                {t(link.key)}
              </a>
            ))}
            <Link
              to={LYRICS_LINK}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
            >
              <FileText className="h-4 w-4 text-primary" />
              {t("music.lyrics")}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}