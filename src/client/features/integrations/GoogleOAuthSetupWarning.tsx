import { WarningIcon, InfoIcon } from "@phosphor-icons/react";
import { SafeExternalLink } from "@/client/components/SafeExternalLink";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { useT } from "@/client/i18n/I18nProvider";

const EVERY_APP_GOOGLE_SETUP_URL =
  "https://everyapp.com/docs/providers/google#connect-accounts";

export function GoogleOAuthSetupWarning({
  integrationName,
  docsUrl,
}: {
  integrationName: string;
  docsUrl: string;
}) {
  const t = useT();
  if (isEveryAppClientAuthMode()) {
    // Google connects through the gateway, which holds the Google client;
    // OpenSEO holds none here (server/features/google/googleAccess.ts).
    return (
      <div className="o-ws-note">
        <InfoIcon aria-hidden />
        <div className="o-ws-note-text">
          <p>
            <b>{t("int.everyAppTitle")}</b>{" "}
            {t("int.everyAppBody", {
              redirect:
                "https://<your gateway>/connect/google-workspace/callback",
              command:
                "pnpm everyapp secret set GOOGLE_WORKSPACE_CLIENT_ID GOOGLE_WORKSPACE_CLIENT_SECRET",
              provider: integrationName,
            })}
          </p>
          <p>
            <SafeExternalLink
              url={EVERY_APP_GOOGLE_SETUP_URL}
              label={t("int.addProvider")}
              className="o-ws-ext"
            />
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="o-ws-note o-ws-note-warn">
      <WarningIcon aria-hidden />
      <div className="o-ws-note-text">
        <p>
          <b>{t("int.oauthNotConfiguredTitle")}</b>{" "}
          {t("int.oauthNotConfiguredBody", {
            provider: integrationName,
          })}
        </p>
        <p>
          <SafeExternalLink
            url={docsUrl}
            label={t("int.openSetupGuide")}
            className="o-ws-ext"
          />
        </p>
      </div>
    </div>
  );
}
