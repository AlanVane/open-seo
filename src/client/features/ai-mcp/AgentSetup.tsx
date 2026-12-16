import { useEffect, useEffectEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRightIcon, CheckIcon } from "@phosphor-icons/react";
import { AgentSetupPanel } from "./AgentSetupPanel";
import { ONE_CLICK_INSTALLS } from "./agentInstalls";
import { getAgentSetupPrompt } from "./agentSetupPrompt";
import { getAgentStarterPrompt } from "./agentStarterPrompt";
import { WizardFooter } from "@/client/features/onboarding/WizardFooter";
import { Btn, btnClass, CopyButton } from "@/client/components/optic";
import { captureClientEvent } from "@/client/lib/posthog";
import { getOnboardingAgent } from "@/serverFunctions/onboarding";
import { useT } from "@/client/i18n/I18nProvider";

export function AgentSetup({
  onConnected,
  onFinish,
  onBack,
}: {
  onConnected: () => void;
  onFinish: () => void;
  onBack: () => void;
}) {
  const t = useT();
  const { data: connection } = useQuery({
    queryKey: ["onboardingAgent"],
    queryFn: () => getOnboardingAgent(),
    refetchInterval: (query) => (query.state.data ? false : 3_000),
  });

  // Manual connections don't complete onboarding through the OAuth callback.
  // Save once on confirmation, without navigating away from the first task.
  const connected = Boolean(connection);
  const saveCompletion = useEffectEvent(onConnected);
  useEffect(() => {
    if (connected) saveCompletion();
  }, [connected]);

  return (
    <div>
      {connection ? (
        <FirstTask {...connection} />
      ) : (
        <>
          <h1 className="o-ob-title">{t("onboarding.agent.connectTitle")}</h1>
          <p className="o-ob-lede">
            {t("onboarding.agent.connectDescription")}
          </p>
          <AgentSetupPanel
            prompt={getAgentSetupPrompt(window.location.origin)}
          />
        </>
      )}
      <div className="o-ob-agent-foot">
        <WizardFooter
          onBack={connection ? undefined : onBack}
          continueAction={
            <Btn variant="quiet" onClick={onFinish}>
              {t("onboarding.agent.goDashboard")} <ArrowRightIcon aria-hidden />
            </Btn>
          }
        />
      </div>
    </div>
  );
}

function FirstTask({
  webChat,
  domain,
}: NonNullable<Awaited<ReturnType<typeof getOnboardingAgent>>>) {
  const t = useT();
  const chat = ONE_CLICK_INSTALLS.find(({ agent }) => agent === webChat);
  const { prompt } = getAgentStarterPrompt(domain);
  const question = t("onboarding.agent.starterQuestion", {
    site: domain ?? t("onboarding.agent.starterSiteFallback"),
  });

  return (
    <>
      <p className="o-ob-connected" role="status">
        <CheckIcon className="size-5 text-(--o-good)" aria-hidden />
        {chat
          ? t("onboarding.agent.connectedTo", { name: chat.name })
          : t("onboarding.agent.connectedGeneric")}
      </p>
      <h1 className="o-ob-title">{t("onboarding.agent.tryItOut")}</h1>
      <p className="o-ob-question">{question}</p>
      <div className="mt-6 flex flex-col">
        {chat ? (
          <a
            className={btnClass("primary", "lg")}
            href={chat.newChatUrl(prompt)}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              captureClientEvent("onboarding:open_in_agent_click", {
                agent: chat.agent,
              })
            }
          >
            <chat.Icon aria-hidden />
            {t("onboarding.agent.openIn", { name: chat.name })}
          </a>
        ) : (
          <CopyButton
            variant="primary"
            size="lg"
            value={prompt}
            label={t("onboarding.agent.copyPromptShort")}
            successMessage={t("onboarding.agent.promptCopied")}
            onCopy={() => captureClientEvent("onboarding:agent_prompt_copy")}
          />
        )}
      </div>
    </>
  );
}
