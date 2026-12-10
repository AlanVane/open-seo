import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "@tanstack/react-router";
import {
  DEFAULT_LOCALE,
  localeCookieString,
  normalizeLocale,
  readLocaleCookie,
  type Locale,
} from "@/shared/i18n";
import { translate, type MessageKey } from "@/shared/i18n/messages";

type I18nValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, params?: Record<string, string | number>) => string;
};

const fallbackT = (key: MessageKey, params?: Record<string, string | number>) =>
  translate(DEFAULT_LOCALE, key, params);

const I18nContext = createContext<I18nValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => undefined,
  t: fallbackT,
});

function initialLocale(): Locale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  const fromCookie = readLocaleCookie(document.cookie);
  if (fromCookie) return fromCookie;
  const languages =
    typeof navigator === "undefined"
      ? []
      : navigator.languages?.length
        ? navigator.languages
        : [navigator.language];
  for (const language of languages) {
    const locale = normalizeLocale(language);
    if (locale) return locale;
  }
  return DEFAULT_LOCALE;
}

/**
 * App-wide UI language. The pick lives in a cookie so it applies before
 * sign-in, survives reloads, and is readable by the server-rendered share
 * pages. A first visit follows the browser language.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.cookie = localeCookieString(locale);
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      document.cookie = localeCookieString(next);
      setLocaleState(next);
      // Route heads read the locale when they are evaluated, so rerun them to
      // update the browser tab title without a navigation.
      void router.invalidate();
    },
    [router],
  );

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale,
      t: (key, params) => translate(locale, key, params),
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}

export function useT() {
  return useContext(I18nContext).t;
}
