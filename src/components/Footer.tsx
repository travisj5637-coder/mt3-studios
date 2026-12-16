import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import ButterflyMark from "./ButterflyMark";
import footerDuo from "@/assets/footer-duo.png";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="section-band relative overflow-hidden border-t border-border/60">
      {/* Duo image blended into the footer band */}
      <img
        src={footerDuo}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-full w-full max-w-5xl object-cover opacity-[0.34]"
        style={{
          maskImage: "linear-gradient(to top, black 0%, transparent 95%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 95%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <a href="#top">
            <Logo size="md" />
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
              href="https://www.pinterest.com/MT3_Studios/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-pinky"
            >
              Pinterest <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.etsy.com/shop/MT3StudioMerch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-mint"
            >
              Etsy <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <ButterflyMark className="h-6 w-6 opacity-40" />
          <p className="text-xs text-muted-foreground/70">
            © {year} MT3 Studios. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}