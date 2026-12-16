import studioLogo from "@/assets/studio-logo.png";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Official studio logo (chrome M.T.3 lettering with blue butterfly).
 * The PNG has a pure-black background which blends into the site's
 * dark canvas via a screen blend mode.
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
  const heights = { sm: "h-9", md: "h-12", lg: "h-20" };

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src={studioLogo}
        alt="M.T.3 Studios"
        className={cn(
          "w-auto rounded-xl mix-blend-screen",
          heights[size],
        )}
      />
      {tagline && (
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {t("logo.tag")}
        </span>
      )}
    </span>
  );
}