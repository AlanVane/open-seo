export const LOCALES = ["en", "zh-CN"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "openseo_locale";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  "zh-CN": "简体中文",
};

const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (LOCALES as readonly string[]).includes(value)
  );
}

/**
 * Maps a browser or request language to a locale we ship. Chinese variants all
 * use Simplified Chinese for now; Traditional can become its own locale later.
 */
export function normalizeLocale(
  value: string | null | undefined,
): Locale | null {
  if (!value) return null;
  const language = value.trim().toLowerCase().replaceAll("_", "-");
  if (language === "zh" || language.startsWith("zh-")) return "zh-CN";
  if (language === "en" || language.startsWith("en-")) return "en";
  return null;
}

/** The highest-weighted supported language in an Accept-Language header. */
export function localeFromAcceptLanguage(
  header: string | null | undefined,
): Locale | null {
  if (!header) return null;
  let best: { locale: Locale; quality: number } | null = null;
  for (const part of header.split(",")) {
    const [tag, ...params] = part.trim().split(";");
    const qualityParam = params
      .map((param) => param.trim())
      .find((param) => param.startsWith("q="));
    const quality = qualityParam ? Number(qualityParam.slice(2)) : 1;
    if (!tag || !Number.isFinite(quality) || quality <= 0) continue;
    const locale = normalizeLocale(tag);
    if (locale && (!best || quality > best.quality)) {
      best = { locale, quality };
    }
  }
  return best?.locale ?? null;
}

/** Cookie first, then the browser's languages, then English. */
export function resolveRequestLocale(request: Request): Locale {
  return (
    readLocaleCookie(request.headers.get("cookie")) ??
    localeFromAcceptLanguage(request.headers.get("accept-language")) ??
    DEFAULT_LOCALE
  );
}

export function readLocaleCookie(
  cookie: string | null | undefined,
): Locale | null {
  if (!cookie) return null;
  for (const part of cookie.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name !== LOCALE_COOKIE) continue;
    const raw = rest.join("=");
    try {
      const value = decodeURIComponent(raw);
      return isLocale(value) ? value : null;
    } catch {
      return null;
    }
  }
  return null;
}

export function localeCookieString(locale: Locale): string {
  const secure =
    typeof window !== "undefined" && window.location.protocol === "https:"
      ? "; Secure"
      : "";
  return `${LOCALE_COOKIE}=${encodeURIComponent(locale)}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}
