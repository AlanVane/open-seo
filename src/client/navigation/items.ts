import {
  BookmarkSimpleIcon,
  TerminalWindowIcon,
  BrainIcon,
  ChartLineIcon,
  ClipboardTextIcon,
  FileTextIcon,
  GlobeIcon,
  SquaresFourIcon,
  LinkIcon,
  MapPinIcon,
  ChatCenteredIcon,
  MagnifyingGlassIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";
import { linkOptions } from "@tanstack/react-router";
import { GoogleGlyphMuted } from "@/client/features/gsc/GoogleGlyph";
import type { MessageKey } from "@/shared/i18n/messages";

const projectNavItems = [
  {
    to: "/p/$projectId" as const,
    labelKey: "nav.dashboard" satisfies MessageKey,
    icon: SquaresFourIcon,
    // Without exact matching, the index path is a prefix of every project
    // route and the Dashboard item would render active everywhere.
    activeOptions: { exact: true, includeSearch: false },
  },
  {
    to: "/p/$projectId/keywords" as const,
    labelKey: "nav.keywordResearch" satisfies MessageKey,
    icon: MagnifyingGlassIcon,
  },
  {
    to: "/p/$projectId/saved" as const,
    labelKey: "nav.savedKeywords" satisfies MessageKey,
    icon: BookmarkSimpleIcon,
  },
  {
    to: "/p/$projectId/rank-tracking" as const,
    labelKey: "nav.rankTracking" satisfies MessageKey,
    icon: TrendUpIcon,
  },
  {
    to: "/p/$projectId/local-seo" as const,
    labelKey: "nav.localSeo" satisfies MessageKey,
    icon: MapPinIcon,
  },
  {
    to: "/p/$projectId/search-performance" as const,
    labelKey: "nav.gscInsights" satisfies MessageKey,
    icon: GoogleGlyphMuted,
  },
  {
    to: "/p/$projectId/domain" as const,
    labelKey: "nav.domainOverview" satisfies MessageKey,
    icon: GlobeIcon,
  },
  {
    to: "/p/$projectId/backlinks" as const,
    labelKey: "nav.backlinks" satisfies MessageKey,
    icon: LinkIcon,
  },
  {
    to: "/p/$projectId/audit" as const,
    labelKey: "nav.siteAudit" satisfies MessageKey,
    icon: ClipboardTextIcon,
  },
  {
    to: "/p/$projectId/ai-visibility" as const,
    labelKey: "nav.promptTracking" satisfies MessageKey,
    icon: ChartLineIcon,
    activeOptions: { exact: true, includeSearch: false },
  },
  {
    to: "/p/$projectId/ai-visibility/research" as const,
    labelKey: "nav.promptResearch" satisfies MessageKey,
    icon: MagnifyingGlassIcon,
  },
  {
    to: "/p/$projectId/prompt-explorer" as const,
    labelKey: "nav.promptExplorer" satisfies MessageKey,
    icon: ChatCenteredIcon,
  },
  {
    to: "/p/$projectId/reports" as const,
    labelKey: "nav.reports" satisfies MessageKey,
    icon: FileTextIcon,
  },
  {
    to: "/p/$projectId/context" as const,
    labelKey: "nav.context" satisfies MessageKey,
    icon: BrainIcon,
  },
] as const;

// Project-independent. Rendered inside the project "AI Tools" group when a project
// is selected, and on its own (connectNavGroup) when none is.
const aiNavItem = linkOptions({
  to: "/ai" as const,
  labelKey: "nav.agentSetup" satisfies MessageKey,
  icon: TerminalWindowIcon,
});

// Shown only when no project is selected; with a project, Agent setup lives in
// the "AI Tools" group below.
export const connectNavGroup: {
  labelKey: MessageKey;
  items: [typeof aiNavItem];
} = {
  labelKey: "nav.group.aiTools",
  items: [aiNavItem],
};

function getProjectNavItems(projectId: string) {
  return linkOptions(
    projectNavItems.map((item) => ({
      ...item,
      params: { projectId },
      search: {},
    })),
  );
}

// Grouped by scope: "My Site" is the project's own domain (tracked data),
// "Research" is point-at-anything lookup tools.
type ProjectNavItem = ReturnType<typeof getProjectNavItems>[number];

type NavGroup = {
  labelKey: MessageKey;
  items: (ProjectNavItem | typeof aiNavItem)[];
};

export function getProjectNavGroups(projectId: string): NavGroup[] {
  const all = getProjectNavItems(projectId);
  const byPath = (path: (typeof projectNavItems)[number]["to"]) =>
    all.find((i) => i.to === path)!;

  return [
    {
      labelKey: "nav.group.overview" satisfies MessageKey,
      items: [byPath("/p/$projectId")],
    },
    {
      labelKey: "nav.group.research" satisfies MessageKey,
      items: [
        byPath("/p/$projectId/keywords"),
        byPath("/p/$projectId/domain"),
        byPath("/p/$projectId/backlinks"),
      ],
    },
    {
      labelKey: "nav.group.aiVisibility" satisfies MessageKey,
      items: [
        byPath("/p/$projectId/ai-visibility/research"),
        byPath("/p/$projectId/prompt-explorer"),
        byPath("/p/$projectId/ai-visibility"),
      ],
    },
    {
      labelKey: "nav.group.mySite" satisfies MessageKey,
      items: [
        byPath("/p/$projectId/search-performance"),
        byPath("/p/$projectId/rank-tracking"),
        byPath("/p/$projectId/local-seo"),
        byPath("/p/$projectId/saved"),
        byPath("/p/$projectId/audit"),
      ],
    },
    {
      labelKey: "nav.group.aiTools" satisfies MessageKey,
      items: [
        byPath("/p/$projectId/reports"),
        byPath("/p/$projectId/context"),
        aiNavItem,
      ],
    },
  ];
}

export const dataforseoHelpLinkOptions = linkOptions({
  to: "/help/dataforseo-api-key",
});
