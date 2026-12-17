/**
 * Opens an external URL in a new tab. Some embedded previews block
 * popups, so fall back to navigating the top-level window when that
 * happens instead of letting the click silently do nothing.
 */
export function openExternal(href: string) {
  const win = window.open(href, "_blank", "noopener,noreferrer");
  if (!win) {
    try {
      window.top?.location.assign(href);
    } catch {
      window.location.assign(href);
    }
  }
}