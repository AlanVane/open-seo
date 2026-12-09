import {
  TerminalWindowIcon,
  ClipboardTextIcon,
  FolderPlusIcon,
  GlobeIcon,
  LightbulbIcon,
  SparkleIcon,
  UsersIcon,
} from "@phosphor-icons/react";
import type { DashboardActivation } from "@/server/features/dashboard/services/DashboardService";
import type { DashboardSetupStep } from "@/types/schemas/dashboard";
import type { MessageKey } from "@/shared/i18n/messages";

export const setupSteps: {
  id: DashboardSetupStep;
  labelKey: MessageKey;
  detailKey: MessageKey;
  icon: typeof GlobeIcon;
  skipKey: MessageKey;
}[] = [
  {
    id: "competitor",
    labelKey: "dashboard.step.competitor.label",
    detailKey: "dashboard.step.competitor.detail",
    icon: GlobeIcon,
    skipKey: "dashboard.step.competitor.skip",
  },
  {
    id: "keywords",
    labelKey: "dashboard.step.keywords.label",
    detailKey: "dashboard.step.keywords.detail",
    icon: LightbulbIcon,
    skipKey: "dashboard.step.keywords.skip",
  },
  {
    id: "audit",
    labelKey: "dashboard.step.audit.label",
    detailKey: "dashboard.step.audit.detail",
    icon: ClipboardTextIcon,
    skipKey: "dashboard.step.audit.skip",
  },
  {
    id: "mcp",
    labelKey: "dashboard.step.mcp.label",
    detailKey: "dashboard.step.mcp.detail",
    icon: TerminalWindowIcon,
    skipKey: "dashboard.step.mcp.skip",
  },
  {
    id: "skills",
    labelKey: "dashboard.step.skills.label",
    detailKey: "dashboard.step.skills.detail",
    icon: SparkleIcon,
    skipKey: "dashboard.step.skills.skip",
  },
  {
    id: "team",
    labelKey: "dashboard.step.team.label",
    detailKey: "dashboard.step.team.detail",
    icon: UsersIcon,
    skipKey: "dashboard.step.team.skip",
  },
  {
    id: "project",
    labelKey: "dashboard.step.project.label",
    detailKey: "dashboard.step.project.detail",
    icon: FolderPlusIcon,
    skipKey: "dashboard.step.project.skip",
  },
];

export function isAgentConnected(activation: DashboardActivation) {
  return (
    activation.mcp.authorizedAt !== null ||
    activation.mcp.firstToolCallAt !== null
  );
}

export function getVisibleSteps(
  activation: DashboardActivation,
  includeTeam: boolean,
) {
  return setupSteps.filter((step) => {
    if (step.id === "team") return includeTeam;
    if (step.id === "skills") return isAgentConnected(activation);
    return true;
  });
}

export function getStepStatus(
  activation: DashboardActivation,
  step: DashboardSetupStep,
): "done" | "skipped" | "todo" {
  const completed: Record<DashboardSetupStep, boolean> = {
    competitor: activation.competitorResearchedAt !== null,
    keywords: activation.keywordsResearchedAt !== null,
    audit: activation.hasAudit,
    mcp: isAgentConnected(activation),
    skills: activation.hasSkillReport,
    team: activation.hasTeammate,
    project: activation.hasMultipleProjects,
  };
  if (completed[step]) return "done";
  if (!activation.dismissedSteps.includes(step)) return "todo";
  return completeWhenSkipped.has(step) ? "done" : "skipped";
}

// Skipping these marks them complete, so they never wait in "saved for later".
const completeWhenSkipped = new Set<DashboardSetupStep>([
  "skills",
  "team",
  "project",
]);
