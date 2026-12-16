import { ArrowSquareOutIcon } from "@phosphor-icons/react";
import type { GridColumn } from "@/client/components/optic";
import { safeHttpUrl } from "@/shared/safe-url";
import type {
  getSearchPerformanceOpportunities,
  getSearchPerformanceReport,
  getSearchPerformanceTable,
} from "@/serverFunctions/searchPerformance";
import { formatCount, formatCtr, formatPosition } from "./format";
import { ClickChange } from "./metrics";
import { getClientT } from "@/client/i18n/getClientT";

export type Report = Extract<
  Awaited<ReturnType<typeof getSearchPerformanceReport>>,
  { connected: true }
>;
export type SearchPerformanceTableRow = Extract<
  Awaited<ReturnType<typeof getSearchPerformanceTable>>,
  { connected: true }
>["rows"][number];
export type OpportunityRow = Extract<
  Awaited<ReturnType<typeof getSearchPerformanceOpportunities>>,
  { connected: true }
>["rows"][number];

// The dashboard formats its Search Console numbers the same way.
export { formatCount, formatCtr, formatPosition };

/** A page URL without its scheme, which only pushes the path out of view. */
export function displayKey(key: string): string {
  return key.replace(/^https?:\/\//, "");
}

/**
 * A page of this property as its path: every page shares the origin, so the
 * path is the part that tells pages apart. "/" for the home page.
 */
export function pagePath(url: string): string {
  try {
    const { pathname, search } = new URL(url);
    return `${pathname}${search}` || "/";
  } catch {
    return displayKey(url);
  }
}

/** The page as a link out, its path as the text. */
export function PageLink({ url }: { url: string }) {
  const href = safeHttpUrl(url);
  const path = pagePath(url);
  if (!href) return <span title={url}>{path}</span>;
  return (
    <a
      className="sp-page-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      title={url}
      onClick={(event) => event.stopPropagation()}
    >
      <span>{path}</span>
      <ArrowSquareOutIcon aria-hidden />
    </a>
  );
}

/** A page as the row's name, with a way out to the page itself on hover. */
function PageKey({ url }: { url: string }) {
  const t = getClientT();
  const href = safeHttpUrl(url);
  return (
    <span className="sp-key-line">
      <span className="sp-key" title={url}>
        {pagePath(url)}
      </span>
      {href ? (
        <a
          className="sp-out"
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={t("sp.openPage")}
          title={t("sp.openPage")}
          tabIndex={-1}
          onClick={(event) => event.stopPropagation()}
        >
          <ArrowSquareOutIcon aria-hidden />
        </a>
      ) : null}
    </span>
  );
}

/** The Queries or Pages table. Position only exists for web search. */
export function dimensionColumns(
  dimension: "query" | "page",
  showPosition: boolean,
): GridColumn<SearchPerformanceTableRow>[] {
  const t = getClientT();
  return [
    {
      id: "key",
      header: t(dimension === "query" ? "sp.col.query" : "sp.col.page"),
      width: "minmax(140px, 1fr)",
      cell: (row) =>
        dimension === "query" ? (
          <span className="sp-key" title={row.key}>
            {row.key}
          </span>
        ) : (
          <PageKey url={row.key} />
        ),
    },
    {
      id: "clicks",
      header: t("sp.col.clicks"),
      width: "96px",
      align: "end",
      sortable: true,
      cell: (row) => formatCount(row.clicks),
    },
    {
      id: "change",
      header: t("sp.col.change"),
      width: "96px",
      align: "end",
      sortable: true,
      help: t("sp.col.changeHelp"),
      cell: (row) => (
        <ClickChange
          change={row.prevClicks === null ? null : row.clicks - row.prevClicks}
        />
      ),
    },
    {
      id: "impressions",
      header: t("sp.col.impressions"),
      width: "116px",
      align: "end",
      sortable: true,
      hideBelow: 560,
      cell: (row) => formatCount(row.impressions),
    },
    {
      id: "ctr",
      header: t("sp.col.ctr"),
      width: "84px",
      align: "end",
      sortable: true,
      hideBelow: 680,
      help: t("sp.col.ctrHelp"),
      cell: (row) => formatCtr(row.ctr),
    },
    ...(showPosition
      ? [
          {
            id: "position",
            header: t("sp.col.position"),
            width: "96px",
            align: "end" as const,
            sortable: true,
            hideBelow: 460,
            help: t("sp.col.positionHelp"),
            cell: (row: SearchPerformanceTableRow) =>
              formatPosition(row.position),
          },
        ]
      : []),
  ];
}

export function opportunityColumns(): GridColumn<OpportunityRow>[] {
  const t = getClientT();
  return [
    {
      id: "query",
      header: t("sp.col.query"),
      width: "minmax(140px, 1fr)",
      cell: (row) => (
        <span className="sp-key" title={row.query}>
          {row.query}
        </span>
      ),
    },
    {
      id: "page",
      header: t("sp.col.pageToImprove"),
      width: "minmax(160px, 0.9fr)",
      hideBelow: 720,
      help: t("sp.col.pageToImproveHelp"),
      cell: (row) => <PageLink url={row.page} />,
    },
    {
      id: "impressions",
      header: t("sp.col.impressions"),
      width: "104px",
      align: "end",
      sortable: true,
      cell: (row) => formatCount(row.impressions),
    },
    {
      id: "clicks",
      header: t("sp.col.clicks"),
      width: "88px",
      align: "end",
      sortable: true,
      hideBelow: 520,
      cell: (row) => formatCount(row.clicks),
    },
    {
      id: "position",
      header: t("sp.col.position"),
      width: "84px",
      align: "end",
      sortable: true,
      help: t("sp.col.positionHelp"),
      cell: (row) => formatPosition(row.position),
    },
  ];
}
