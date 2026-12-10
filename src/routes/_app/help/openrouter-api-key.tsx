import { createFileRoute } from "@tanstack/react-router";
import {
  CommandBlock,
  helpLinkClassName,
  SecretHelpPage,
} from "@/client/features/help/SecretHelpPage";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

const OPENROUTER_KEYS_URL = "https://openrouter.ai/settings/keys";

export const Route = createFileRoute("/_app/help/openrouter-api-key")({
  head: () => pageHeadKey("pageTitle.openRouterApiKey"),
  component: OpenrouterApiKeyHelpPage,
});

function OpenrouterApiKeyHelpPage() {
  const t = useT();
  const accountStep = (
    <li>
      {t("help.openrouter.accountBefore")}{" "}
      <a
        className={helpLinkClassName}
        href="https://openrouter.ai"
        target="_blank"
        rel="noreferrer"
      >
        openrouter.ai
      </a>{" "}
      {t("help.openrouter.accountAfter")}
    </li>
  );
  const keyStep = (
    <li>
      {t("help.openrouter.keyBefore")}{" "}
      <a
        className={helpLinkClassName}
        href={OPENROUTER_KEYS_URL}
        target="_blank"
        rel="noreferrer"
      >
        {t("help.openrouter.keyLink")}
      </a>{" "}
      {t("help.openrouter.keyAfter")}
    </li>
  );
  return (
    <SecretHelpPage
      title={t("help.openrouter.title")}
      intro={
        <>
          {t("help.openrouter.introBefore")} <code>OPENROUTER_API_KEY</code>{" "}
          {t("help.openrouter.introAfter")}
        </>
      }
      everyAppIntro={t("help.openrouter.everyAppIntro")}
      secretName="OPENROUTER_API_KEY"
      steps={
        <>
          {accountStep}
          {keyStep}
          <li>
            {t("help.openrouter.saveBefore")} <code>OPENROUTER_API_KEY</code>{" "}
            {t("help.openrouter.saveAfter")}
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>
                {t("help.openrouter.docker")} <code>.env</code>
              </li>
              <li>{t("help.openrouter.cloudflare")}</li>
              <li>
                {t("help.openrouter.local")} <code>.env.local</code>
              </li>
            </ul>
          </li>
          <li>{t("help.openrouter.restart")}</li>
        </>
      }
      everyAppSteps={
        <>
          {accountStep}
          {keyStep}
          <li>
            {t("help.openrouter.ownerRuns")}
            <CommandBlock command="pnpm everyapp secret set OPENROUTER_API_KEY" />
          </li>
          <li>{t("help.openrouter.reload")}</li>
        </>
      }
      dashboardPasteStep={t("help.openrouter.dashboardPaste")}
      terminalPromptHint={t("help.openrouter.terminalPrompt")}
    />
  );
}
