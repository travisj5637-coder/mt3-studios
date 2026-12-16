import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import ButterflyMark from "./ButterflyMark";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <a href="#top" className="flex items-center gap-2.5">
            <ButterflyMark className="h-8 w-8" />
            <span className="font-display text-lg font-bold">
              MT3 <span className="text-gradient-cool">Studios</span>
            </span>
          </a>
          <p className="text-sm text-muted-foreground">{t("footer.tagline")}</p>
          <LanguageSwitcher />
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://linktr.ee/MT3Studios"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Linktree <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.pinterest.com/search/pins/?q=mt3%20studios"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-pinky"
            >
              Pinterest <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.etsy.com/shop/MT3Studios"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-mint"
            >
              Etsy <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground/70">
            © {year} MT3 Studios. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}