import { Spinner } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

/** "Checking…" while a step loads what it needs. */
export function OnboardingWait() {
  const t = useT();
  return (
    <p className="o-ob-wait">
      <Spinner size="xs" label={t("ui.checking")} />
      <span aria-hidden>{t("ui.checking")}</span>
    </p>
  );
}
