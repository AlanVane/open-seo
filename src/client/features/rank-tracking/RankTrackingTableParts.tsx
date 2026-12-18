import { SparkleIcon } from "@phosphor-icons/react";
import { Badge } from "@/client/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/client/components/ui/tooltip";
import { exportRows } from "@/client/lib/exportRows";
import { fromUsd, type Money } from "@/client/lib/money";
import { captureClientEvent } from "@/client/lib/posthog";
import { isGoogleRedirect } from "@/shared/google-serp-url";
import { formatLocationLabel } from "@/shared/keyword-locations";
import type {
  RankTrackingDeviceResult,
  RankTrackingRow,
} from "@/types/schemas/rank-tracking";
import { formatExportTimestamp } from "@/client/lib/db-timestamp";
import { getClientT } from "@/client/i18n/getClientT";
import { useT } from "@/client/i18n/I18nProvider";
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

export function SerpFeatureTags({ features }: { features: string[] }) {
  const t = useT();
  const notable = features.filter((f) => f in FEATURE_LABELS);
  if (notable.length === 0) return null;
  return (
    <div className="flex gap-1 flex-wrap">
      {notable.map((f) => (
        <Badge
          key={f}
          variant="secondary"
          size="sm"
          className="cursor-help"
          title={t(FEATURE_LABELS[f].title)}
        >
          {f === "ai_overview" && <SparkleIcon />}
          {t(FEATURE_LABELS[f].short)}
        </Badge>
      ))}
    </div>
  );
}

export function DeviceRankCell({
  result,
}: {
  result: RankTrackingDeviceResult;
}) {
  const t = useT();
  const { position, previousPosition } = result;

  // Nothing at all
  if (position === null && previousPosition === null) {
    return <span className="text-muted-foreground">-</span>;
  }

  // Was ranking, now lost
  if (position === null && previousPosition !== null) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <span className="w-6 text-right font-mono text-xs text-muted-foreground">
          {previousPosition}
        </span>
        <span className="text-muted-foreground/60">→</span>
        <span className="font-mono rounded px-1.5 py-0.5 text-xs font-semibold bg-destructive/15 text-destructive">
          {t("rank.column.lost")}
        </span>
      </span>
    );
  }

  // First check — no previous data
  if (previousPosition === null) {
    return <span className="font-mono">{position}</span>;
  }

  // Both exist — show old → new with colored badge
  const change = previousPosition - position!;
  let badgeClass = "bg-muted text-foreground";
  if (change > 0) badgeClass = "bg-success/20 text-success";
  if (change < 0) badgeClass = "bg-warning/20 text-warning";

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="w-6 text-right font-mono text-xs text-muted-foreground">
        {previousPosition}
      </span>
      <span className="text-muted-foreground/60">→</span>
      <span
        className={`font-mono rounded px-1.5 py-0.5 text-xs font-semibold ${badgeClass}`}
      >
        {position}
      </span>
    </span>
  );
}

export function DeviceUrlCell({
  result,
  domain,
}: {
  result: RankTrackingDeviceResult;
  domain: string;
}) {
  const t = useT();
  if (!result.rankingUrl) {
    return <span className="text-xs text-muted-foreground">-</span>;
  }
  const href = toFullUrl(result.rankingUrl, domain);
  // Until a run resolves them, Google's goto links have no useful path to show.
  if (isGoogleRedirect(result.rankingUrl)) {
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-fit text-xs underline"
            />
          }
        >
          {t("rank.feature.viewPage")}
        </TooltipTrigger>
        <TooltipContent>{t("rank.feature.hiddenTitle")}</TooltipContent>
      </Tooltip>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block truncate text-xs hover:underline"
      title={result.rankingUrl}
    >
      {toPath(result.rankingUrl)}
    </a>
  );
}

const compactFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function VolumeCell({ value }: { value: number | null }) {
  if (value == null) return <span className="text-muted-foreground">-</span>;
  return (
    <span className="font-mono text-sm">{compactFormatter.format(value)}</span>
  );
}

export function CpcCell({ value }: { value: number | null }) {
  if (value == null) return <span className="text-muted-foreground">-</span>;
  return <span className="font-mono text-sm">${value.toFixed(2)}</span>;
}

/** Numeric change for CSV export — numbers bypass the CSV formula-injection sanitizer */
export function csvChange(
  current: number | null,
  previous: number | null,
): number | string {
  if (previous === null) return current !== null ? "new" : "";
  if (current === null) return "lost";
  return previous - current;
}

function buildRankTrackingExport(
  sorted: RankTrackingRow[],
  money: Money,
  showDesktop: boolean,
  showMobile: boolean,
  locationName?: string | null,
): { headers: string[]; rows: (string | number)[][] } {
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
          csvChange(row.desktop.position, row.desktop.previousPosition),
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
          csvChange(row.mobile.position, row.mobile.previousPosition),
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

export function exportRankTracking(args: {
  format: "csv" | "sheets";
  rows: RankTrackingRow[];
  money: Money;
  showDesktop: boolean;
  showMobile: boolean;
  domain: string;
  locationName?: string | null;
  scope?: "selection";
}) {
  const { format, scope } = args;
  const { headers, rows } = buildRankTrackingExport(
    args.rows,
    args.money,
    args.showDesktop,
    args.showMobile,
    args.locationName,
  );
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
