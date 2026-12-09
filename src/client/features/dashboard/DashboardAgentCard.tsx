import type { ComponentType, ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TerminalWindowIcon, XIcon } from "@phosphor-icons/react";
import { ONE_CLICK_INSTALLS } from "@/client/features/ai-mcp/agentInstalls";
import { captureClientEvent } from "@/client/lib/posthog";
import { dismissDashboardAgentCard } from "@/serverFunctions/dashboard";
import { listMcpConnections } from "@/serverFunctions/mcp-connections";
import { CopyButton } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

// For people who haven't connected an agent.
export function DashboardAgentCard({ projectId }: { projectId: string }) {
  const t = useT();
  return (
    <AgentCard
      projectId={projectId}
      icons={ONE_CLICK_INSTALLS.map(({ Icon }) => Icon)}
      title={t("dashboard.agent.useTitle")}
      description={t("dashboard.agent.useDescription")}
    >
      {ONE_CLICK_INSTALLS.map(({ agent, name, href, Icon }) => (
        <a
          key={agent}
          className="o-btn o-btn-secondary o-sm"
          href={href}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            captureClientEvent("onboarding:add_to_agent_click", {
              agent,
              source: "dashboard",
            })
          }
        >
          <Icon aria-hidden />
          {t("onboarding.agent.addTo")} {name}
        </a>
      ))}
    </AgentCard>
  );
}

// For people whose agent is connected but hasn't used OpenSEO yet: opens a new
// chat in the app they connected, with a first prompt filled in.
export function DashboardAgentPromptCard({
  projectId,
  domain,
}: {
  projectId: string;
  domain: string | null;
}) {
  const t = useT();
  const connections = useQuery({
    queryKey: ["mcpConnections"],
    queryFn: () => listMcpConnections(),
  });
  if (!connections.data) return null;

  // An API key or a teammate's agent leaves this person with no connections
  // of their own, so offer both chat apps.
  const grants = connections.data;
  const chats = ONE_CLICK_INSTALLS.filter(
    ({ agent }) =>
      grants.length === 0 || grants.some((grant) => grant.webChat === agent),
  );
  const prompt = t("dashboard.agent.prompt", {
    domain: domain ?? t("dashboard.agent.myWebsite"),
  });

  return (
    <AgentCard
      projectId={projectId}
      icons={
        chats.length > 0 ? chats.map(({ Icon }) => Icon) : [TerminalWindowIcon]
      }
      title={
        chats.length === 1
          ? t("dashboard.agent.askTitle", { name: chats[0].name })
          : t("dashboard.agent.askTitleFallback")
      }
      description={t("dashboard.agent.tryPrompt", { prompt })}
    >
      {chats.map(({ agent, name, newChatUrl, Icon }) => (
        <a
          key={agent}
          className="o-btn o-btn-secondary o-sm"
          href={newChatUrl(prompt)}
          target="_blank"
          rel="noreferrer"
          onClick={() =>
            captureClientEvent("dashboard:open_in_agent_click", { agent })
          }
        >
          <Icon aria-hidden />
          {t("dashboard.agent.openIn", { name })}
        </a>
      ))}
      <CopyButton
        value={prompt}
        successMessage={t("dashboard.agent.promptCopied")}
        label={t("dashboard.agent.copyPrompt")}
        onCopy={() => captureClientEvent("dashboard:agent_prompt_copy")}
      />
    </AgentCard>
  );
}

function AgentCard({
  projectId,
  icons,
  title,
  description,
  children,
}: {
  projectId: string;
  icons: ComponentType<{ className?: string }>[];
  title: string;
  description: string;
  children: ReactNode;
}) {
  const t = useT();
  const queryClient = useQueryClient();
  const dismiss = useMutation({
    mutationFn: () => dismissDashboardAgentCard({ data: { projectId } }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["dashboardActivation", projectId],
      });
      captureClientEvent("dashboard:agent_card_dismiss");
    },
  });

  return (
    <section
      role="region"
      aria-label={title}
      className="o-panel o-thick o-cast o-dash-agent"
    >
      <div className="o-dash-agent-icons" aria-hidden>
        {icons.map((Icon, index) => (
          <span key={index}>
            <Icon className="size-4" />
          </span>
        ))}
      </div>
      <div className="o-dash-agent-text">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="o-dash-action-row">{children}</div>
      <button
        type="button"
        className="o-btn o-btn-quiet o-sm o-icon-btn o-dash-agent-x"
        aria-label={t("dashboard.agent.dismiss")}
        disabled={dismiss.isPending}
        onClick={() => dismiss.mutate()}
      >
        <XIcon aria-hidden />
      </button>
    </section>
  );
}
