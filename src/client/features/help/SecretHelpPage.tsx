import type { ReactNode } from "react";
import { CopyButton } from "@/client/components/optic";
import {
  Section,
  WorkspacePage,
} from "@/client/features/settings/optic/layout";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { useT } from "@/client/i18n/I18nProvider";

export const helpLinkClassName = "o-ws-link";

/** A terminal command with a copy button on its centre line. */
export function CommandBlock({ command }: { command: string }) {
  const t = useT();
  return (
    <div className="o-ws-cmd">
      <pre>
        <code>{command}</code>
      </pre>
      <CopyButton
        value={command}
        successMessage={t("help.commandCopied")}
        label={t("help.copyCommand")}
        variant="quiet"
        iconOnly
      />
    </div>
  );
}

/**
 * Instructions for setting one secret: the self-hosting steps, or on Every
 * App the steps for the gateway, which holds the key for every app.
 */
export function SecretHelpPage({
  title,
  intro,
  everyAppIntro,
  secretName,
  steps,
  everyAppSteps,
  dashboardPasteStep,
  terminalPromptHint,
}: {
  title: string;
  intro: ReactNode;
  /** The intro on Every App, where the gateway holds the key. */
  everyAppIntro: ReactNode;
  secretName: string;
  /** The `<li>` items of the "Steps" card. */
  steps: ReactNode;
  /** The `<li>` items of the "Steps" card on Every App. */
  everyAppSteps: ReactNode;
  dashboardPasteStep: ReactNode;
  terminalPromptHint: ReactNode;
}) {
  const t = useT();
  const everyApp = isEveryAppClientAuthMode();
  return (
    <WorkspacePage title={title} description={everyApp ? everyAppIntro : intro}>
      <Section
        title={t("help.getKey")}
        description={everyApp ? t("help.notOwner") : undefined}
      >
        <ol className="o-ws-steps o-ws-help-steps">
          {everyApp ? everyAppSteps : steps}
        </ol>
      </Section>

      {everyApp ? null : (
        <Section title={t("help.addToCloudflare")}>
          <ol className="o-ws-steps o-ws-help-steps">
            <li>
              {t("help.cfGoTo")} <code>{t("help.cfCompute")}</code> →{" "}
              <code>{t("help.cfWorkers")}</code> {t("help.cfOpenWorker")}
            </li>
            <li>
              {t("help.cfOpen")} <code>{t("help.cfSettings")}</code>.
            </li>
            <li>
              {t("help.cfVariablesBefore")} <code>{t("help.cfVariables")}</code>{" "}
              {t("help.cfVariablesAfter")} <code>{secretName}</code>.
            </li>
            <li>{dashboardPasteStep}</li>
          </ol>
          <div className="o-ws-help-alt">
            <p>{t("help.orTerminal")}</p>
            <CommandBlock command={`npx wrangler secret put ${secretName}`} />
            <p className="o-ws-faint">{terminalPromptHint}</p>
          </div>
        </Section>
      )}
    </WorkspacePage>
  );
}
