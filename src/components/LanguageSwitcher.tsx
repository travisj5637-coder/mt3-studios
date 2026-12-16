import { LANGS } from "@/i18n/translations";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-secondary/60 p-1 backdrop-blur",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide transition-all duration-200",
            lang === l.code
              ? "bg-primary text-primary-foreground shadow-[0_0_16px_-4px_rgba(34,211,238,0.7)]"
              : "text-muted-foreground hover:text-foreground",
          )}
          aria-pressed={lang === l.code}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}