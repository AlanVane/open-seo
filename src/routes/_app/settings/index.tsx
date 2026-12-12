import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { MonitorIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { btnClass, Seg } from "@/client/components/optic";
import { ApiKeySettings } from "@/client/features/settings/ApiKeySettings";
import { CurrencySetting } from "@/client/features/settings/CurrencySetting";
import { DistanceUnitSetting } from "@/client/features/settings/DistanceUnitSetting";
import { everyAppAccountQueryOptions } from "@/client/features/every-app/everyAppAccountQueries";
import { ImportFromSelfHosted } from "@/client/features/every-app/ImportFromSelfHosted";
import { MoveToEveryAppSettings } from "@/client/features/every-app/MoveToEveryAppSettings";
import { DeleteAccountSettings } from "@/client/features/settings/DeleteAccountSettings";
import { McpConnectionsSettings } from "@/client/features/settings/McpConnectionsSettings";
import { PrivacySettings } from "@/client/features/settings/PrivacySettings";
import { Row, Section } from "@/client/features/settings/optic/layout";
import { LocaleSetting } from "@/client/features/settings/LocaleSetting";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import { type ThemePreference, useThemePreference } from "@/client/lib/theme";
import {
  isEveryAppClientAuthMode,
  isHostedClientAuthMode,
  usesBetterAuthClient,
} from "@/lib/auth-mode";
import { version } from "../../../../package.json";

export const Route = createFileRoute("/_app/settings/")({
  component: PersonalSettings,
});

function PersonalSettings() {
  const t = useT();
  const isHosted = isHostedClientAuthMode();
  // API keys need Better Auth accounts (hosted or the standalone Docker
  // edition); the analytics choices only exist on hosted.
  const hasAccounts = usesBetterAuthClient();
  return (
    <>
      <Section title={t("settings.appearance")}>
        <Row label={t("settings.theme")}>
          <ThemeSeg />
        </Row>
        <LocaleSetting />
        <DistanceUnitSetting />
        <CurrencySetting />
      </Section>

      {isEveryAppClientAuthMode() ? <EveryAppSettings /> : null}

      {isHosted ? <McpConnectionsSettings /> : null}

      {hasAccounts ? <ApiKeySettings /> : null}

      {isHosted || isEveryAppClientAuthMode() ? null : (
        <MoveToEveryAppSettings />
      )}

      {isHosted ? (
        <PrivacySettings />
      ) : (
        <Section title={t("settings.about")}>
          <Row label={t("settings.version")}>
            <span className="o-ws-faint o-tnum">v{version}</span>
          </Row>
        </Section>
      )}

      {isHosted ? <DeleteAccountSettings /> : null}
    </>
  );
}

const THEME_OPTIONS: {
  value: ThemePreference;
  labelKey: MessageKey;
  Icon: typeof SunIcon;
}[] = [
  {
    value: "system",
    labelKey: "settings.themeSystem",
    Icon: MonitorIcon,
  },
  { value: "light", labelKey: "settings.themeLight", Icon: SunIcon },
  { value: "dark", labelKey: "settings.themeDark", Icon: MoonIcon },
];

function ThemeSeg() {
  const t = useT();
  const { themePreference, setThemePreference } = useThemePreference();
  return (
    <Seg
      label={t("settings.theme")}
      value={themePreference}
      onChange={setThemePreference}
      options={THEME_OPTIONS.map(({ value, labelKey, Icon }) => ({
        value,
        label: (
          <span className="o-ws-seg-opt">
            <Icon aria-hidden />
            {t(labelKey)}
          </span>
        ),
      }))}
    />
  );
}

// Behind an Every App gateway, which owns the account, the team and the AI
// connections: say so, link back, and take a move from a self-hosted install.
function EveryAppSettings() {
  const t = useT();
  const { data: account } = useQuery(everyAppAccountQueryOptions());
  return (
    <Section title={t("settings.everyApp")}>
      <Row
        label={t("settings.accountAndTeam")}
        description={t("settings.accountAndTeamDescription")}
      >
        {account?.gatewayUrl ? (
          <a className={btnClass("secondary", "sm")} href={account.gatewayUrl}>
            {t("settings.openEveryApp")}
          </a>
        ) : null}
      </Row>
      <ImportFromSelfHosted />
    </Section>
  );
}
