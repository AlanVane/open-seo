import { useLocation } from "@tanstack/react-router";
import { localeFromPath, type SiteLocale } from "@/lib/site-i18n";

/** Locale of the marketing or docs page currently rendered. */
export function useSiteLocale(): SiteLocale {
  const { pathname } = useLocation();
  return localeFromPath(pathname);
}
