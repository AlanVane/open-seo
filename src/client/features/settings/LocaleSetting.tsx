import { useI18n } from "@/client/i18n/I18nProvider";
import { LocaleSeg } from "@/client/i18n/LocaleSwitcher";
import { Row } from "./optic/layout";

export function LocaleSetting() {
  const { t } = useI18n();
  return (
    <Row
      label={t("settings.language")}
      description={t("settings.languageDescription")}
    >
      <LocaleSeg />
    </Row>
  );
}
