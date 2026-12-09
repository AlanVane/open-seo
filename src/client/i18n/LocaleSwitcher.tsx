import { Seg } from "@/client/components/optic";
import { LOCALES, LOCALE_LABELS } from "@/shared/i18n";
import { useI18n } from "./I18nProvider";

const OPTIONS = LOCALES.map((locale) => ({
  value: locale,
  label: LOCALE_LABELS[locale],
}));

/** The settings row's segmented language pick. */
export function LocaleSeg() {
  const { locale, setLocale, t } = useI18n();
  return (
    <Seg
      label={t("settings.language")}
      value={locale}
      onChange={setLocale}
      options={OPTIONS}
    />
  );
}

/** A small English / 中文 toggle for pages outside the app shell. */
export function LocaleToggle() {
  const { locale, setLocale } = useI18n();
  return (
    <button
      type="button"
      className="o-auth-link"
      lang={locale === "en" ? "zh-CN" : "en"}
      onClick={() => setLocale(locale === "en" ? "zh-CN" : "en")}
    >
      {locale === "en" ? "简体中文" : "English"}
    </button>
  );
}
