import { createFileRoute } from "@tanstack/react-router";
import {
  CommandBlock,
  helpLinkClassName,
  SecretHelpPage,
} from "@/client/features/help/SecretHelpPage";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

const DATAFORSEO_API_ACCESS_URL = "https://app.dataforseo.com/api-access";
const TREG_URL = "https://treg.to";

export const Route = createFileRoute("/_app/help/dataforseo-api-key")({
  head: () => pageHeadKey("pageTitle.dataForSeoApiKey"),
  component: DataforseoApiKeyHelpPage,
});

function DataforseoApiKeyHelpPage() {
  const t = useT();
  const requestStep = (
    <li>
      {t("help.dataforseo.requestBefore")}{" "}
      <a
        className={helpLinkClassName}
        href={DATAFORSEO_API_ACCESS_URL}
        target="_blank"
        rel="noreferrer"
      >
        {t("help.dataforseo.requestLink")}
      </a>{" "}
      {t("help.dataforseo.requestAfter")}
    </li>
  );
  const encodeStep = (
    <li>
      {t("help.dataforseo.encode")}
      <CommandBlock command="printf '%s' 'YOUR_LOGIN:YOUR_PASSWORD' | base64" />
    </li>
  );
  return (
    <SecretHelpPage
      title={t("help.dataforseo.title")}
      intro={
        <>
          {t("help.dataforseo.introBefore")} <code>DATAFORSEO_API_KEY</code>{" "}
          {t("help.dataforseo.introAfter")}
        </>
      }
      everyAppIntro={t("help.dataforseo.everyAppIntro")}
      secretName="DATAFORSEO_API_KEY"
      steps={
        <>
          {requestStep}
          {encodeStep}
          <li>
            {t("help.dataforseo.saveBefore")} <code>DATAFORSEO_API_KEY</code>{" "}
            {t("help.dataforseo.saveAfter")}
          </li>
        </>
      }
      everyAppSteps={
        <>
          {requestStep}
          {encodeStep}
          <li>
            {t("help.dataforseo.ownerRuns")}
            <CommandBlock command="pnpm everyapp secret set DATAFORSEO_API_KEY" />
          </li>
          <li>{t("help.dataforseo.reload")}</li>
          <li>
            {t("help.dataforseo.noAccountBefore")}{" "}
            <a
              className={helpLinkClassName}
              href={TREG_URL}
              target="_blank"
              rel="noreferrer"
            >
              {t("help.dataforseo.noAccountLink")}
            </a>
            {t("help.dataforseo.noAccountAfter")}
            <CommandBlock command="pnpm everyapp secret set TREG_API_TOKEN" />
          </li>
        </>
      }
      dashboardPasteStep={t("help.dataforseo.dashboardPaste")}
      terminalPromptHint={
        <>
          {t("help.dataforseo.terminalBefore")} <code>login:password</code>{" "}
          {t("help.dataforseo.terminalAfter")}
        </>
      }
    />
  );
}
