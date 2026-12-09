import { DEFAULT_LOCALE, readLocaleCookie } from "@/shared/i18n";
import { translate, type MessageKey } from "@/shared/i18n/messages";

/** The locale the provider last wrote, for plain helpers outside React. */
export function getClientLocale() {
  return typeof document === "undefined"
    ? DEFAULT_LOCALE
    : (readLocaleCookie(document.cookie) ?? DEFAULT_LOCALE);
}

/**
 * Translation outside React: plain helpers and module-level sorters that run
 * in the browser. Reads the same cookie the provider writes.
 */
export function getClientT() {
  const locale = getClientLocale();
  return (key: MessageKey, params?: Record<string, string | number>) =>
    translate(locale, key, params);
}
