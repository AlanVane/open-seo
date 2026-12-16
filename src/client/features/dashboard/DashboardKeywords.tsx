import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CaretRightIcon } from "@phosphor-icons/react";
import { fmtCompact, fmtInt, Seg } from "@/client/components/optic";
import { GoogleConnectionCard } from "@/client/features/integrations/GoogleConnectionCard";
import { getSearchPerformanceOpportunities } from "@/serverFunctions/searchPerformance";
import {
  getDashboardEmergingQueries,
  getDashboardKeywords,
} from "@/serverFunctions/dashboard";
import { ExternalPage, Freshness, PanelError, pathOf } from "./parts";
import { SiteTable, type TableColumn, type TableFilter } from "./SiteTable";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

type Source = "new" | "top" | "striking";

const SOURCES: { value: Source; labelKey: MessageKey }[] = [
  { value: "new", labelKey: "dashboard.keywords.source.new" },
  { value: "top", labelKey: "dashboard.keywords.source.top" },
  { value: "striking", labelKey: "dashboard.keywords.source.striking" },
];

const DESCRIPTIONS: Record<Source, MessageKey> = {
  new: "dashboard.keywords.description.new",
  top: "dashboard.keywords.description.top",
  striking: "dashboard.keywords.description.striking",
};

type Keyword = {
  query: string;
  page?: string;
  clicks: number;
  impressions: number;
  position: number;
};

const COUNT_STOPS = [0, 10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000];
const CLICK_STOPS = [0, 1, 5, 10, 50, 100, 500, 1000, 5000];
const POSITION_STOPS = [1, 3, 5, 10, 20, 30, 50, 100];

/** Search Console keywords: new this week, the top earners, and the near misses. */
export function DashboardKeywords({
  projectId,
  connected,
  siteUrl,
}: {
  projectId: string;
  connected: boolean;
  siteUrl: string | null;
}) {
  const t = useT();
  const [source, setSource] = useState<Source>("new");
  const emerging = useQuery({
    queryKey: ["dashboardEmergingQueries", projectId, siteUrl],
    queryFn: () => getDashboardEmergingQueries({ data: { projectId } }),
    enabled: connected && source === "new",
    staleTime: 10 * 60_000,
    retry: false,
  });
  const keywords = useQuery({
    queryKey: ["dashboardGscKeywords", projectId, siteUrl],
    queryFn: () => getDashboardKeywords({ data: { projectId } }),
    enabled: connected && source === "top",
    staleTime: 10 * 60_000,
    retry: false,
  });
  const striking = useQuery({
    queryKey: ["dashboardGscOpportunities", projectId, siteUrl, "last_28_days"],
    queryFn: () =>
      getSearchPerformanceOpportunities({
        data: { projectId, dateRange: "last_28_days" },
      }),
    enabled: connected && source === "striking",
    staleTime: 10 * 60_000,
  });
  if (!connected)
    return (
      <div className="o-dash-connect">
        <GoogleConnectionCard provider="gsc" projectId={projectId} prominent />
      </div>
    );

  const query =
    source === "new" ? emerging : source === "top" ? keywords : striking;
  const cached =
    source === "new" ? emerging.data : source === "top" ? keywords.data : null;
  const result =
    source === "striking"
      ? striking.data && {
          connected: striking.data.connected,
          rows: striking.data.connected ? striking.data.rows : [],
        }
      : cached?.value;
  if (result && !result.connected)
    return (
      <div className="o-dash-connect">
        <GoogleConnectionCard provider="gsc" projectId={projectId} prominent />
      </div>
    );

  const rows: Keyword[] = result?.rows ?? [];
  const showPages = source === "striking";
  // On a phone each list keeps the number it is about and drops the others.
  const key =
    source === "new" ? "impressions" : source === "top" ? "clicks" : "position";
  const narrow = (id: string) => (id === key ? undefined : 560);
  const columns: TableColumn<Keyword>[] = [
    {
      id: "query",
      header: t("dashboard.keywords.column.keyword"),
      width: showPages ? "minmax(180px, 1fr)" : "minmax(160px, 1fr)",
      cell: (row) => (
        <span className="o-kw" title={row.query}>
          <span>{row.query}</span>
        </span>
      ),
      sortValue: (row) => row.query.toLowerCase(),
    },
    ...(showPages
      ? [
          {
            id: "page",
            header: t("dashboard.keywords.column.page"),
            width: "minmax(180px, 1fr)",
            hideBelow: 720,
            cell: (row: Keyword) => (
              <ExternalPage url={row.page ?? null} label={pathOf(row.page)} />
            ),
            sortValue: (row: Keyword) => row.page ?? "",
          },
        ]
      : []),
    {
      id: "impressions",
      header: t("dashboard.keywords.column.impressions"),
      width: "120px",
      align: "end",
      hideBelow: narrow("impressions"),
      cell: (row) => fmtInt(row.impressions),
      sortValue: (row) => row.impressions,
    },
    {
      id: "clicks",
      header: t("dashboard.keywords.column.clicks"),
      width: "96px",
      align: "end",
      hideBelow: narrow("clicks"),
      cell: (row) => fmtInt(row.clicks),
      sortValue: (row) => row.clicks,
    },
    {
      id: "position",
      header: t("dashboard.keywords.column.position"),
      width: "120px",
      align: "end",
      hideBelow: narrow("position"),
      cell: (row) => row.position.toFixed(1),
      sortValue: (row) => row.position,
    },
  ];
  const filters: TableFilter<Keyword>[] = [
    {
      id: "query",
      label: t("dashboard.keywords.filter.keyword"),
      kind: "text",
      get: (row) => row.query,
      placeholder: t("dashboard.keywords.filter.keywordPlaceholder"),
    },
    ...(showPages
      ? [
          {
            id: "page",
            label: t("dashboard.keywords.filter.page"),
            kind: "text" as const,
            get: (row: Keyword) => row.page ?? "",
            placeholder: t("dashboard.keywords.filter.pagePlaceholder"),
          },
        ]
      : []),
    {
      id: "impressions",
      label: t("dashboard.keywords.filter.impressions"),
      kind: "range",
      get: (row) => row.impressions,
      stops: COUNT_STOPS,
      openEnded: true,
      format: (n) => fmtCompact(n),
      presets: [
        { label: t("dashboard.keywords.preset.100plus"), min: "100", max: "" },
        { label: t("dashboard.keywords.preset.1kplus"), min: "1000", max: "" },
      ],
    },
    {
      id: "clicks",
      label: t("dashboard.keywords.filter.clicks"),
      kind: "range",
      get: (row) => row.clicks,
      stops: CLICK_STOPS,
      openEnded: true,
      format: (n) => fmtCompact(n),
      presets: [
        { label: t("dashboard.keywords.preset.none"), min: "", max: "0" },
        { label: t("dashboard.keywords.preset.1plus"), min: "1", max: "" },
        { label: t("dashboard.keywords.preset.10plus"), min: "10", max: "" },
      ],
    },
    {
      id: "position",
      label: t("dashboard.keywords.filter.position"),
      kind: "range",
      get: (row) => row.position,
      stops: POSITION_STOPS,
      openEnded: true,
      step: "0.1",
      format: (n) => String(n),
      presets: [
        { label: t("dashboard.keywords.preset.top3"), min: "", max: "3" },
        { label: t("dashboard.keywords.preset.top10"), min: "", max: "10" },
        { label: t("dashboard.keywords.preset.11to20"), min: "11", max: "20" },
      ],
    },
  ];

  return (
    <SiteTable
      label={t("dashboard.keywords.label")}
      noun={{
        one: t("dashboard.table.noun.keyword.one"),
        many: t("dashboard.table.noun.keyword.many"),
      }}
      resetKey={source}
      views={
        <Seg
          size="sm"
          label={t("dashboard.keywords.listLabel")}
          value={source}
          onChange={setSource}
          options={SOURCES.map((item) => ({
            value: item.value,
            label: t(item.labelKey),
          }))}
        />
      }
      description={
        <>
          {t(DESCRIPTIONS[source])}
          {cached ? <Freshness {...cached} /> : null}
        </>
      }
      actions={
        <Link
          to="/p/$projectId/search-performance"
          params={{ projectId }}
          className="o-btn o-btn-quiet o-sm o-dash-link"
        >
          {t("dashboard.search.insights")}
          <CaretRightIcon aria-hidden />
        </Link>
      }
      rows={rows}
      columns={columns}
      getRowId={(row) => `${row.query}\u0000${row.page ?? ""}`}
      filters={filters}
      initialSort={{
        field: source === "top" ? "clicks" : "impressions",
        dir: "desc",
      }}
      isLoading={query.isPending}
      error={
        query.isError ? (
          <PanelError
            title={t("dashboard.keywords.error")}
            error={query.error}
            retrying={query.isFetching}
            onRetry={() => void query.refetch()}
          />
        ) : null
      }
      empty={
        source === "new"
          ? emerging.data?.value.hasSearchData === false
            ? {
                title: t("dashboard.keywords.empty.noData"),
                description: t("dashboard.keywords.empty.noDataBody"),
              }
            : {
                title: t("dashboard.keywords.empty.noNew"),
                description: t("dashboard.keywords.empty.noNewBody"),
              }
          : source === "striking"
            ? { title: t("dashboard.keywords.empty.noStriking") }
            : { title: t("dashboard.keywords.empty.none") }
      }
    />
  );
}
