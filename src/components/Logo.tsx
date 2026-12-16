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
      <LogoImage size={size} />
      {tagline && (
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {t("logo.tag")}
        </span>
      )}
    </span>
  );
}

/** Chrome logo image with a soft cyan under-glow that deepens on hover. */
export function LogoImage({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const heights = { sm: "h-9", md: "h-12", lg: "h-20" };
  return (
    <span className="group/logo relative inline-block">
      {/* cyan aura behind the chrome lettering */}
      <span
        className={cn(
          "absolute inset-x-6 bottom-0 top-1/3 rounded-full bg-primary/25 blur-2xl transition-opacity duration-500 group-hover/logo:opacity-100",
          "opacity-60",
        )}
        aria-hidden="true"
      />
      <img
        src={studioLogo}
        alt="M.T.3 Studios"
        className={cn(
          "relative w-auto mix-blend-screen transition-[filter] duration-500 [filter:drop-shadow(0_0_14px_rgba(34,211,238,0.28))]",
          heights[size],
        )}
      />
    </span>
  );
}