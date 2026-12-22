import { exportRows } from "@/client/lib/exportRows";
import { fromUsd, type Money } from "@/client/lib/money";
import { captureClientEvent } from "@/client/lib/posthog";
import { formatLocationLabel } from "@/shared/keyword-locations";
import type {
  RankTrackingDeviceResult,
  RankTrackingRow,
} from "@/types/schemas/rank-tracking";
import { formatExportTimestamp } from "@/client/lib/db-timestamp";
import { getClientT } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";

export const FEATURE_LABELS: Record<
  string,
  { short: MessageKey; title: MessageKey }
> = {
  featured_snippet: {
    short: "rank.feature.featuredSnippet.short",
    title: "rank.feature.featuredSnippet.title",
  },
  people_also_ask: {
    short: "rank.feature.peopleAlsoAsk.short",
    title: "rank.feature.peopleAlsoAsk.title",
  },
  ai_overview: {
    short: "rank.feature.aiOverview.short",
    title: "rank.feature.aiOverview.title",
  },
  local_pack: {
    short: "rank.feature.localPack.short",
    title: "rank.feature.localPack.title",
  },
  knowledge_panel: {
    short: "rank.feature.knowledgePanel.short",
    title: "rank.feature.knowledgePanel.title",
  },
  video: {
    short: "rank.feature.video.short",
    title: "rank.feature.video.title",
  },
  images: {
    short: "rank.feature.images.short",
    title: "rank.feature.images.title",
  },
  shopping: {
    short: "rank.feature.shopping.short",
    title: "rank.feature.shopping.title",
  },
  top_stories: {
    short: "rank.feature.topStories.short",
    title: "rank.feature.topStories.title",
  },
};

export function csvChange({
  position,
  previousPosition,
  checkedAt,
}: Pick<
  RankTrackingDeviceResult,
  "position" | "previousPosition" | "checkedAt"
>): number | string {
  if (!checkedAt) return "";
  if (position === null) return "Not found";
  return previousPosition === null ? "new" : previousPosition - position;
}

function buildRankTrackingExport({
  rows: sorted,
  money,
  showDesktop,
  showMobile,
  locationName,
}: RankExportOptions): { headers: string[]; rows: (string | number)[][] } {
  const t = getClientT();
  const headers = [
    t("rank.column.keyword"),
    // Exports lack the table's tooltip, so name the city inline.
    locationName
      ? t("rank.export.localVolume", {
          location: formatLocationLabel(locationName, 2),
        })
      : t("rank.column.volume"),
    t("rank.column.kd"),
    t("rank.column.cpc"),
    ...(showDesktop
      ? [
          t("rank.export.desktopPosition"),
          t("rank.export.desktopChange"),
          t("rank.export.desktopUrl"),
          t("rank.export.desktopSerp"),
          t("rank.export.desktopCheckedAt"),
        ]
      : []),
    ...(showMobile
      ? [
          t("rank.export.mobilePosition"),
          t("rank.export.mobileChange"),
          t("rank.export.mobileUrl"),
          t("rank.export.mobileSerp"),
          t("rank.export.mobileCheckedAt"),
        ]
      : []),
  ];
  // Emit empty cells (not "Not ranking" strings) so Sheets infers a numeric
  // column type and the user can sort by position.
  const rows = sorted.map((row) => [
    row.keyword,
    row.searchVolume ?? "",
    row.keywordDifficulty ?? "",
    row.cpc == null ? "" : fromUsd(row.cpc, money),
    ...(showDesktop
      ? [
          row.desktop.position ?? "",
          csvChange(row.desktop),
          row.desktop.rankingUrl ?? "",
          row.desktop.serpFeatures.join(", "),
          row.desktop.checkedAt
            ? formatExportTimestamp(row.desktop.checkedAt)
            : "",
        ]
      : []),
    ...(showMobile
      ? [
          row.mobile.position ?? "",
          csvChange(row.mobile),
          row.mobile.rankingUrl ?? "",
          row.mobile.serpFeatures.join(", "),
          row.mobile.checkedAt
            ? formatExportTimestamp(row.mobile.checkedAt)
            : "",
        ]
      : []),
  ]);
  return { headers, rows };
}

type RankExportOptions = {
  format: "csv" | "sheets";
  rows: RankTrackingRow[];
  money: Money;
  showDesktop: boolean;
  showMobile: boolean;
  domain: string;
  locationName?: string | null;
  scope?: "selection";
};

export function exportRankTracking(args: RankExportOptions) {
  const { format, scope } = args;
  const { headers, rows } = buildRankTrackingExport(args);
  // CSV file download keeps cents-formatted CPC for human readability;
  // clipboard/Sheets export uses raw numbers (see buildRankTrackingExport).
  const exportedRows =
    format === "csv"
      ? rows.map((row) =>
          row.map((cell, idx) =>
            idx === 3 && typeof cell === "number" ? cell.toFixed(2) : cell,
          ),
        )
      : rows;
  void exportRows({
    format,
    feature: "rank_tracking",
    headers,
    rows: exportedRows,
    filename: `rank-tracking-${args.domain}${scope ? "-selected" : ""}`,
    scope,
  });
  if (format === "csv" && rows.length > 0) {
    captureClientEvent("rank_tracking:export_csv", scope ? { scope } : {});
  }
}

export function toPath(url: string): string {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

export function toFullUrl(url: string, domain: string): string {
  if (url.startsWith("http")) return url;
  return `https://${domain}${url}`;
}
