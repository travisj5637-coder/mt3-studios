import ButterflyMark from "./ButterflyMark";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Studio wordmark in a video-frame style container:
 * bracketed frame corners + cool-tone lettering, echoing the "videoframe 7579" format.
 */
export default function Logo({
  size = "md",
  tagline = false,
  className,
}: {
  size?: "sm" | "md" | "lg";
  tagline?: boolean;
  className?: string;
}) {
  const { t } = useLanguage();
  const sizes = {
    sm: { mark: "h-6 w-6", text: "text-base", pad: "px-2.5 py-1" },
    md: { mark: "h-8 w-8", text: "text-lg", pad: "px-3 py-1.5" },
    lg: { mark: "h-12 w-12", text: "text-2xl", pad: "px-4 py-2" },
  }[size];

  return (
    <span className={cn("relative inline-flex items-center gap-2", className)}>
      {/* frame corner brackets */}
      <span className="pointer-events-none absolute -left-1.5 -top-1 h-2.5 w-2.5 rounded-tl-md border-l-2 border-t-2 border-primary/70" />
      <span className="pointer-events-none absolute -right-1.5 -bottom-1 h-2.5 w-2.5 rounded-br-md border-r-2 border-b-2 border-pinky/70" />
      <ButterflyMark className={sizes.mark} />
      <span className="flex flex-col leading-tight">
        <span className={cn("font-display font-bold tracking-tight", sizes.text)}>
          <span className="text-foreground">MT</span>
          <span className="text-gradient-cool">3</span>
          <span className="ml-1.5 font-light text-muted-foreground">Studios</span>
        </span>
        {tagline && (
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {t("logo.tag")}
          </span>
        )}
      </span>
    </span>
  );
}