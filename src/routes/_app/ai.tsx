import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { everyAppAccountQueryOptions } from "@/client/features/every-app/everyAppAccountQueries";
import { z } from "zod";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { getClientAuthMode } from "@/lib/auth-mode";
import { captureClientEvent } from "@/client/lib/posthog";
import {
  agentUpdatePrompt,
  getAgentSetupPrompt,
} from "@/client/features/ai-mcp/agentSetupPrompt";
import { AgentList } from "@/client/features/ai-mcp/AgentList";
import { CopyButton } from "@/client/components/optic";
import {
  NavSeg,
  navLinkActive,
  Note,
  Row,
  Section,
  WorkspacePage,
} from "@/client/features/settings/optic/layout";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const DOCS_URL = "https://seodeck.dev/docs/agent-setup";

const COACH_DOCS_URL = "https://seodeck.dev/docs/skills/seo-coach";
const SKILLS: [string, MessageKey][] = [
  ["seo-coach", "agentSetup.skill.seoCoach"],
  ["seo-project-setup", "agentSetup.skill.seoProjectSetup"],
  ["seo-audit", "agentSetup.skill.seoAudit"],
  ["ai-visibility-audit", "agentSetup.skill.aiVisibilityAudit"],
  ["ai-prompt-research", "agentSetup.skill.aiPromptResearch"],
  ["keyword-research", "agentSetup.skill.keywordResearch"],
  ["keyword-clustering", "agentSetup.skill.keywordClustering"],
  ["competitive-landscape", "agentSetup.skill.competitiveLandscape"],
  ["competitor-analysis", "agentSetup.skill.competitorAnalysis"],
  ["link-prospecting", "agentSetup.skill.linkProspecting"],
  ["local-seo", "agentSetup.skill.localSeo"],
  ["seo-report", "agentSetup.skill.seoReport"],
];

const aiSearchSchema = z.object({
  // Active tab. Omitted for the default "setup" tab.
  tab: z.enum(["skills"]).optional().catch(undefined),
});

export const Route = createFileRoute("/_app/ai")({
  head: () => pageHeadKey("pageTitle.agentSetup"),
  validateSearch: aiSearchSchema,
  component: AiPage,
});

const everyApp = getClientAuthMode() === "everyapp";

function AiPage() {
  const t = useT();
  const { tab = "setup" } = Route.useSearch();

  return (
    <WorkspacePage
      title={t("nav.agentSetup")}
      parent={
        <Link className="o-crumb-link" to="/settings">
          {t("settings.title")}
        </Link>
      }
      description={t("agentSetup.description")}
      nav={
        <NavSeg label={t("agentSetup.sectionsAria")}>
          <Link
            to="/ai"
            search={{}}
            replace
            activeOptions={{ exact: true, includeSearch: true }}
            activeProps={navLinkActive}
          >
            {t("agentSetup.tabSetup")}
          </Link>
          <Link
            to="/ai"
            search={{ tab: "skills" }}
            replace
            activeOptions={{ exact: true, includeSearch: true }}
            activeProps={navLinkActive}
          >
            {t("agentSetup.tabSkills")}
          </Link>
        </NavSeg>
      }
    >
      {tab === "skills" ? (
        <SkillsList />
      ) : everyApp ? (
        <EveryAppAgentSetup />
      ) : (
        <AgentSetup />
      )}
    </WorkspacePage>
  );
}

function CoachTip() {
  const t = useT();
  return (
    <p className="o-ws-foot-note">
      {t("agentSetup.coachBefore")}{" "}
      <a
        href={COACH_DOCS_URL}
        target="_blank"
        rel="noreferrer"
        className="o-ws-link"
      >
        {t("agentSetup.coachLink")}
      </a>{" "}
      {t("agentSetup.coachAfter")}
    </p>
  );
}

function AgentSetup() {
  const t = useT();
  const origin = window.location.origin;
  const mcpUrl = `${origin}/mcp`;
  const prompt = getAgentSetupPrompt(origin);
  return (
    <>
      <Section
        title={t("agentSetup.connectTitle")}
        description={t("agentSetup.connectDescription")}
        footer={<CoachTip />}
      >
        <div className="o-ws-agent-setup">
          <AgentList />
          <div className="o-ws-agent-actions">
            <CopyButton
              variant="primary"
              size="lg"
              value={prompt}
              label={t("onboarding.agent.copyPrompt")}
              successMessage={t("onboarding.agent.copied")}
              onCopy={() => captureClientEvent("mcp:setup_prompt_copy")}
            />
            <a
              href={`${DOCS_URL}#set-up-your-agent`}
              target="_blank"
              rel="noreferrer"
              className="o-btn o-btn-quiet"
            >
              {t("agentSetup.setupInstructions")}
              <ArrowUpRightIcon aria-hidden />
            </a>
          </div>
        </div>
      </Section>

      <Section
        title={t("agentSetup.updateTitle")}
        description={t("agentSetup.updateDescription")}
      >
        <div className="o-ws-agent-actions o-ws-agent-update">
          <CopyButton
            size="md"
            value={agentUpdatePrompt}
            label={t("agentSetup.copyUpdatePrompt")}
            successMessage={t("agentSetup.updatePromptCopied")}
            onCopy={() => captureClientEvent("mcp:update_prompt_copy")}
          />
          <a
            href={`${DOCS_URL}#update-your-skills`}
            target="_blank"
            rel="noreferrer"
            className="o-btn o-btn-quiet"
          >
            {t("agentSetup.updateInstructions")}
            <ArrowUpRightIcon aria-hidden />
          </a>
        </div>
      </Section>

      <Section title={t("agentSetup.connectionTitle")}>
        <Row label={t("agentSetup.mcpServerUrl")}>
          <div className="o-ws-url">
            <code>{mcpUrl}</code>
            <CopyButton
              value={mcpUrl}
              successMessage={t("agentSetup.mcpUrlCopied")}
              label={t("agentSetup.copyMcpUrl")}
              variant="quiet"
              iconOnly
              onCopy={() => captureClientEvent("mcp:setup_url_copy")}
            />
          </div>
        </Row>
        {getClientAuthMode() === "cloudflare_access" ? (
          <div className="o-ws-row-note">
            <Note>
              {t("agentSetup.cloudflareAccessBody")}{" "}
              <a
                href="https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE_OPERATIONS.md#through-cloudflare-access"
                target="_blank"
                rel="noreferrer"
              >
                {t("agentSetup.cloudflareAccessGuide")}
              </a>
            </Note>
          </div>
        ) : null}
      </Section>
    </>
  );
}

function SkillsList() {
  const t = useT();
  return (
    <Section
      title={t("agentSetup.skillsTitle")}
      count={SKILLS.length}
      description={
        <>
          {everyApp ? (
            <>
              {t("agentSetup.installWith")}{" "}
              <code>npx skills add every-app/open-seo</code>.
            </>
          ) : (
            t("agentSetup.setupPromptInstalls")
          )}{" "}
          {t("agentSetup.runOneByName")}
        </>
      }
      flush
    >
      <ul className="o-ws-skills">
        {SKILLS.map(([name, blurb]) => (
          <li key={name}>
            <a
              href={`https://seodeck.dev/docs/skills/${name}`}
              target="_blank"
              rel="noreferrer"
            >
              <code>/{name}</code>
              <span>{t(blurb)}</span>
              <ArrowUpRightIcon aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const EVERY_APP_SKILLS_COMMAND = "npx skills add every-app/open-seo";

/**
 * Behind Every App the agent connects to the gateway's MCP address, which
 * covers every app on it; OpenSEO serves no MCP of its own here. The skills
 * install on their own.
 */
function EveryAppAgentSetup() {
  const t = useT();
  const gatewayUrl = useQuery(everyAppAccountQueryOptions()).data?.gatewayUrl;
  return (
    <>
      <Section
        title={t("agentSetup.everyAppConnectTitle")}
        description={t("agentSetup.everyAppConnectDescription")}
      >
        {gatewayUrl ? (
          <Row label={t("agentSetup.mcpServerUrl")}>
            <div className="o-ws-url">
              <code>{gatewayUrl}/mcp</code>
              <CopyButton
                value={`${gatewayUrl}/mcp`}
                successMessage={t("agentSetup.mcpUrlCopied")}
                label={t("agentSetup.copyMcpUrl")}
                variant="quiet"
                iconOnly
              />
            </div>
          </Row>
        ) : null}
      </Section>

      <Section
        title={t("agentSetup.everyAppInstallTitle")}
        description={t("agentSetup.everyAppInstallDescription")}
        footer={<CoachTip />}
      >
        <Row label={t("agentSetup.commandLabel")}>
          <div className="o-ws-url">
            <code>{EVERY_APP_SKILLS_COMMAND}</code>
            <CopyButton
              value={EVERY_APP_SKILLS_COMMAND}
              successMessage={t("agentSetup.commandCopied")}
              label={t("agentSetup.copyCommand")}
              variant="quiet"
              iconOnly
            />
          </div>
        </Row>
      </Section>
    </>
  );
}
