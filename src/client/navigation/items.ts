import {
  ChartLineIcon,
  ChatCenteredIcon,
  ChatsCircleIcon,
  MapPinIcon,
  ClipboardTextIcon,
  FileTextIcon,
  GlobeIcon,
  SquaresFourIcon,
  LinkIcon,
  MagnifyingGlassIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";
import { linkOptions } from "@tanstack/react-router";
import { GoogleGlyphMuted } from "@/client/features/gsc/GoogleGlyph";
import type { MessageKey } from "@/shared/i18n/messages";
import { SparkScanIcon } from "./SparkScanIcon";

export enum Tool {
  Keywords = "Keywords",
  RankTracking = "Rank Tracking",
  AiVisibility = "AI Visibility",
}

export const toolTabs = {
  [Tool.Keywords]: [
    { label: "Research", to: "/p/$projectId/keywords", icon: null },
    { label: "Saved Keywords", to: "/p/$projectId/saved", icon: null },
  ],
  [Tool.RankTracking]: [
    {
      label: "Google Search",
      to: "/p/$projectId/rank-tracking",
      icon: MagnifyingGlassIcon,
    },
    { label: "Google Maps", to: "/p/$projectId/local-seo", icon: MapPinIcon },
  ],
  [Tool.AiVisibility]: [
    {
      label: "Research",
      to: "/p/$projectId/ai-visibility/research",
      icon: MagnifyingGlassIcon,
    },
    {
      label: "Explorer",
      to: "/p/$projectId/prompt-explorer",
      icon: ChatCenteredIcon,
    },
    {
      label: "Tracking",
      to: "/p/$projectId/ai-visibility",
      icon: ChartLineIcon,
    },
  ],
} as const;

type TabRoute = (typeof toolTabs)[Tool][number]["to"];

function tabKey(projectId: string, tool: Tool) {
  return `openseo:tab:${projectId}:${tool}`;
}

// Only an explicit tab choice changes the sidebar destination. Following a
// deep link, including a link to another project's report, never changes it.
export function rememberTab(projectId: string, tool: Tool, to: TabRoute) {
  try {
    localStorage.setItem(tabKey(projectId, tool), to);
  } catch {
    // Navigation still works when browser storage is unavailable.
  }
}

function sidebarDestination(projectId: string, tool: Tool) {
  const tabs = toolTabs[tool];
  const initial =
    tool === Tool.AiVisibility ? "/p/$projectId/ai-visibility" : tabs[0].to;
  try {
    const saved = localStorage.getItem(tabKey(projectId, tool));
    return tabs.find((tab) => tab.to === saved)?.to ?? initial;
  } catch {
    return initial;
  }
}

export function getProjectNavGroups(
  projectId: string,
  hasAgentAccess: boolean,
  readOnly = false,
) {
  const params = { projectId };
  return [
    {
      labelKey: null,
      items: linkOptions([
        {
          labelKey: "nav.dashboard" satisfies MessageKey,
          to: "/p/$projectId",
          params,
          icon: SquaresFourIcon,
          activeOptions: { exact: true },
        },
        {
          labelKey: "nav.agent" satisfies MessageKey,
          to: "/agent",
          search: { project: projectId },
          icon: ChatsCircleIcon,
        },
        {
          labelKey: "nav.reports" satisfies MessageKey,
          to: "/p/$projectId/reports",
          params,
          icon: FileTextIcon,
        },
      ]).filter(
        (item) => item.to !== "/agent" || (!readOnly && hasAgentAccess),
      ),
    },
    {
      labelKey: "nav.group.mySite" as const satisfies MessageKey,
      items: linkOptions([
        {
          labelKey: "nav.searchConsole" satisfies MessageKey,
          to: "/p/$projectId/search-performance",
          params,
          icon: GoogleGlyphMuted,
        },
        {
          labelKey: "nav.rankTracking" satisfies MessageKey,
          to: sidebarDestination(projectId, Tool.RankTracking),
          params,
          icon: TrendUpIcon,
        },
        {
          labelKey: "nav.siteAudit" satisfies MessageKey,
          to: "/p/$projectId/audit",
          params,
          icon: ClipboardTextIcon,
        },
      ]),
    },
    {
      labelKey: "nav.group.research" as const satisfies MessageKey,
      items: linkOptions([
        {
          labelKey: "nav.keywords" satisfies MessageKey,
          to: readOnly
            ? "/p/$projectId/saved"
            : sidebarDestination(projectId, Tool.Keywords),
          params,
          icon: MagnifyingGlassIcon,
        },
        {
          labelKey: "nav.aiVisibility" satisfies MessageKey,
          to: readOnly
            ? "/p/$projectId/ai-visibility"
            : sidebarDestination(projectId, Tool.AiVisibility),
          params,
          icon: SparkScanIcon,
        },
        {
          labelKey: "nav.domainOverview" satisfies MessageKey,
          to: "/p/$projectId/domain",
          params,
          icon: GlobeIcon,
        },
        {
          labelKey: "nav.backlinks" satisfies MessageKey,
          to: "/p/$projectId/backlinks",
          params,
          icon: LinkIcon,
        },
      ]).filter(
        (item) =>
          !readOnly ||
          item.labelKey === "nav.keywords" ||
          item.labelKey === "nav.aiVisibility",
      ),
    },
  ];
}

export const dataforseoHelpLinkOptions = linkOptions({
  to: "/help/dataforseo-api-key",
});
