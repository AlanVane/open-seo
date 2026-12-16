import { CaretDownIcon } from "@phosphor-icons/react";
import { ONE_CLICK_INSTALLS } from "./agentInstalls";
import { btnClass, CopyButton } from "@/client/components/optic";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/client/components/ui/collapsible";
import { captureClientEvent } from "@/client/lib/posthog";
import { useT } from "@/client/i18n/I18nProvider";

export const AGENT_SETUP_DOCS_URL = "https://seodeck.dev/docs/agent-setup";

export function AgentSetupPanel({ prompt }: { prompt: string }) {
  const t = useT();
  return (
    <div className="mt-6 flex flex-col gap-3">
      {ONE_CLICK_INSTALLS.map(({ agent, name, href, Icon }) => (
        <a
          key={agent}
          href={href}
          target="_blank"
          rel="noreferrer"
          className={btnClass("primary", "lg")}
          onClick={() =>
            captureClientEvent("onboarding:add_to_agent_click", { agent })
          }
        >
          <Icon aria-hidden />
          {t("onboarding.agent.addTo")} {name}
        </a>
      ))}
      <Collapsible>
        <CollapsibleTrigger className="o-ob-disclosure min-h-6 text-left text-balance pointer-coarse:min-h-11">
          <CaretDownIcon aria-hidden className="shrink-0" />
          {t("onboarding.agent.otherAgents")}
        </CollapsibleTrigger>
        <CollapsibleContent className="pt-3">
          <p className="o-auth-text">
            {t("onboarding.agent.pasteSetupPrompt")}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <CopyButton
              size="md"
              value={prompt}
              label={t("onboarding.agent.copyPrompt")}
              successMessage={t("onboarding.agent.copied")}
              onCopy={() => captureClientEvent("onboarding:setup_prompt_copy")}
            />
            <a
              href={AGENT_SETUP_DOCS_URL}
              target="_blank"
              rel="noreferrer"
              className={btnClass("quiet")}
            >
              {t("onboarding.agent.manual")}
            </a>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
