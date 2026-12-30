import { useReadOnly } from "@/client/features/team/readOnly";
import { useMemo, type ReactNode } from "react";
import { PlusIcon, MagnifyingGlassMinusIcon } from "@phosphor-icons/react";
import {
  copyLines,
  ExportMenu,
  fmtInt,
  Pager,
  Seg,
  SectionMessage,
  type GridSort,
} from "@/client/components/optic";
import { useMoney } from "@/client/lib/useMoney";
import type { RankPositionMatrixCell } from "@/serverFunctions/rank-tracking";
import type {
  RankTrackingConfig,
  RankTrackingRow,
} from "@/types/schemas/rank-tracking";
import { EMPTY_FILTERS, type Filters } from "../RankTrackingFilters";
import { bestFilterToRemove, clearedGroup, FilterControls } from "./Filters";
import { HistoryMatrix } from "./HistoryMatrix";
import { KeywordTable } from "./KeywordTable";
import type { Device } from "./positions";
import { MoreMenu, TableSkeleton } from "./KeywordsParts";
import { useT } from "@/client/i18n/I18nProvider";

// A tracker holds thousands of keywords, and a browser can't draw them all at
// once. Sorting, filters, selection and exports still cover every row.
const PAGE_SIZES = [50, 100, 250] as const;
export type PageSize = (typeof PAGE_SIZES)[number];

export function KeywordsPanel({
  config,
  device,
  devices,
  since,
  status,
  allRows,
  rows,
  pageRows,
  page,
  pageSize,
  onPage,
  onPageSize,
  view,
  onView,
  historyAvailable,
  matrixCells,
  filters,
  onFilters,
  sort,
  onSort,
  selected,
  onSelect,
  currentId,
  onOpen,
  onSetPinned,
  onAddKeywords,
  onExport,
  onRefreshMetrics,
  metricsRefreshing,
  canRefreshMetrics,
  refetchError,
}: {
  config: RankTrackingConfig;
  device: Device;
  devices: Device[];
  since: string;
  status: "loading" | "error" | "ready";
  /** Every tracked keyword, before filters. */
  allRows: RankTrackingRow[];
  /** After filters and sort. */
  rows: RankTrackingRow[];
  pageRows: RankTrackingRow[];
  page: number;
  pageSize: PageSize;
  onPage: (page: number) => void;
  onPageSize: (size: PageSize) => void;
  view: "table" | "history";
  onView: (view: "table" | "history") => void;
  historyAvailable: boolean;
  matrixCells: RankPositionMatrixCell[];
  filters: Filters;
  onFilters: (filters: Filters) => void;
  sort: GridSort;
  onSort: (column: string) => void;
  selected: Set<string>;
  onSelect: (next: Set<string>) => void;
  currentId: string | null;
  onOpen: (row: RankTrackingRow) => void;
  onSetPinned: (vars: { trackingKeywordId: string; pinned: boolean }) => void;
  onAddKeywords: () => void;
  onExport: (format: "csv" | "sheets") => void;
  onRefreshMetrics: () => void;
  metricsRefreshing: boolean;
  canRefreshMetrics: boolean;
  /** Set when a refetch failed with rows still on screen. */
  refetchError: ReactNode;
}) {
  const t = useT();
  const readOnly = useReadOnly();
  const money = useMoney();
  const filtered = rows.length !== allRows.length;
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(rows.length, page * pageSize);

  return (
    <section
      className="o-panel o-results o-thick o-cast rt-keywords"
      aria-labelledby="rt-kw-title"
    >
      <header className="o-res-head">
        <h2 className="o-panel-title" id="rt-kw-title">
          {t("rank.kw.title")}
          {status === "ready" ? (
            <span className="o-count">
              {filtered
                ? `${fmtInt(rows.length)} of ${fmtInt(allRows.length)}`
                : fmtInt(allRows.length)}
            </span>
          ) : null}
        </h2>
        {historyAvailable && status === "ready" && allRows.length > 0 ? (
          <Seg
            size="sm"
            label={t("rank.kw.view")}
            value={view}
            onChange={onView}
            options={[
              { value: "table", label: t("rank.kw.latest") },
              { value: "history", label: t("rank.kw.byCheck") },
            ]}
          />
        ) : null}
        {status === "ready" && allRows.length > 0 ? (
          <FilterControls
            rows={allRows}
            values={filters}
            devices={devices}
            depth={config.serpDepth}
            onApply={onFilters}
          />
        ) : null}
        <span className="o-grow" />
        {status === "ready" && allRows.length > 0 ? (
          <>
            <ExportMenu
              disabled={rows.length === 0}
              label={t("rank.kw.export", {
                count: fmtInt(rows.length),
                filtered: filtered ? t("rank.kw.filtered") : "",
              })}
              formats={["csv", "sheets"]}
              onExport={(format) => {
                if (format !== "excel") onExport(format);
              }}
              onCopy={() =>
                void copyLines(
                  rows.map((row) => row.keyword),
                  {
                    one: t("keywords.noun.keyword.one"),
                    many: t("keywords.noun.keyword.many"),
                  },
                )
              }
              copyLabel={t("rank.kw.copy")}
            />
            {canRefreshMetrics ? (
              <MoreMenu
                onRefreshMetrics={onRefreshMetrics}
                refreshing={metricsRefreshing}
                keywordCount={allRows.length}
              />
            ) : null}
          </>
        ) : null}
      </header>

      {refetchError}

      {status === "loading" ? (
        <TableSkeleton />
      ) : status === "error" ? null : allRows.length === 0 ? (
        <SectionMessage
          icon={PlusIcon}
          divider
          title={t("rank.kw.none")}
          actions={
            !readOnly && (
              <button
                type="button"
                className="o-btn o-btn-primary o-sm"
                onClick={onAddKeywords}
              >
                <PlusIcon aria-hidden />
                {t("rank.kw.add")}
              </button>
            )
          }
        >
          {!readOnly && <>{t("rank.kw.noneBody", { domain: config.domain })}</>}
        </SectionMessage>
      ) : rows.length === 0 ? (
        <NoMatches rows={allRows} filters={filters} onFilters={onFilters} />
      ) : (
        <>
          {view === "history" ? (
            <HistoryMatrix
              cells={matrixCells}
              rows={pageRows}
              depth={config.serpDepth}
              currentId={currentId}
              onOpen={onOpen}
            />
          ) : (
            <KeywordTable
              money={money}
              rows={pageRows}
              config={config}
              device={device}
              since={since}
              sort={sort}
              onSort={onSort}
              selected={selected}
              onSelect={onSelect}
              currentId={currentId}
              onOpen={onOpen}
              onSetPinned={readOnly ? undefined : onSetPinned}
            />
          )}
          <footer className="o-res-foot">
            <span className="o-tnum">
              {pageCount > 1
                ? t("rank.kw.range", {
                    from: fmtInt(start),
                    to: fmtInt(end),
                    total: fmtInt(rows.length),
                  })
                : t("rank.kw.count", { count: fmtInt(rows.length) })}
            </span>
            <div className="o-right">
              {rows.length > PAGE_SIZES[0] ? (
                <>
                  <span>{t("rank.kw.rows")}</span>
                  <Seg
                    size="sm"
                    label={t("rank.kw.rowsPerPage")}
                    value={pageSize}
                    onChange={onPageSize}
                    options={PAGE_SIZES.map((size) => ({
                      value: size,
                      label: String(size),
                    }))}
                  />
                </>
              ) : null}
              <Pager page={page} pageCount={pageCount} onPage={onPage} />
            </div>
          </footer>
        </>
      )}
    </section>
  );
}

function NoMatches({
  rows,
  filters,
  onFilters,
}: {
  rows: RankTrackingRow[];
  filters: Filters;
  onFilters: (filters: Filters) => void;
}) {
  const t = useT();
  const money = useMoney();
  const best = useMemo(
    () => bestFilterToRemove(rows, filters, t, money),
    [rows, filters, t, money],
  );
  return (
    <SectionMessage
      icon={MagnifyingGlassMinusIcon}
      divider
      title={t("rank.kw.noMatch")}
      actions={
        <>
          {best ? (
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={() => onFilters(clearedGroup(filters, best.group))}
            >
              {t("rank.kw.remove", { label: best.label })}
            </button>
          ) : null}
          <button
            type="button"
            className="o-btn o-btn-quiet o-sm"
            onClick={() => onFilters(EMPTY_FILTERS)}
          >
            {t("rank.kw.clearAll")}
          </button>
        </>
      }
    >
      {best
        ? t("keywords.results.removing", {
            label: best.label,
            count: fmtInt(best.gain),
            noun:
              best.gain === 1
                ? t("keywords.noun.keyword.one")
                : t("keywords.noun.keyword.many"),
          })
        : t("rank.kw.widen")}
    </SectionMessage>
  );
}
