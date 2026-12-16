import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  WarningIcon,
  ArrowClockwiseIcon,
  TrendDownIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";
import {
  DataGrid,
  Seg,
  Spinner,
  type GridColumn,
} from "@/client/components/optic";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import type { getSearchPerformanceChanges } from "@/serverFunctions/searchPerformance";
import type { SearchPerformanceTableDimension } from "@/types/schemas/search-performance";
import { ClickChange, PositionMove } from "./metrics";
import { formatCount, pagePath } from "./SearchPerformanceColumns";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientT } from "@/client/i18n/getClientT";
import {
  changesQueryOptions,
  type DetailSelection,
  type FilterInput,
} from "./searchPerformanceQueries";

type ChangeRow = Extract<
  Awaited<ReturnType<typeof getSearchPerformanceChanges>>,
  { connected: true }
>["gained"][number];

function columns(
  dimension: SearchPerformanceTableDimension,
  showPosition: boolean,
): GridColumn<ChangeRow>[] {
  const t = getClientT();
  return [
    {
      id: "key",
      header: t(dimension === "query" ? "sp.moved.query" : "sp.moved.page"),
      width: "minmax(120px, 1fr)",
      cell: (row) => (
        <span className="sp-key" title={row.key}>
          {dimension === "query" ? row.key : pagePath(row.key)}
        </span>
      ),
    },
    ...(showPosition
      ? [
          {
            id: "position",
            header: t("sp.moved.position"),
            width: "112px",
            align: "end" as const,
            hideBelow: 420,
            help: t("sp.moved.positionHelp"),
            cell: (row: ChangeRow) => (
              <PositionMove from={row.prevPosition} to={row.position} />
            ),
          },
        ]
      : []),
    {
      id: "clicks",
      header: t("sp.moved.clicks"),
      width: "68px",
      align: "end",
      cell: (row) => formatCount(row.clicks),
    },
    {
      id: "change",
      header: t("sp.moved.change"),
      width: "72px",
      align: "end",
      cell: (row) => <ClickChange change={row.clicks - row.prevClicks} />,
    },
  ];
}

/**
 * The queries or pages that gained and lost the most clicks against the
 * previous period. Views without queries list pages only.
 */
export function WhatMoved({
  projectId,
  filterInput,
  hasQueries,
  showPosition,
  comparedWith,
  current,
  onOpen,
}: {
  projectId: string;
  filterInput: FilterInput;
  hasQueries: boolean;
  showPosition: boolean;
  /** "Oct 3 – Oct 30" */
  comparedWith: string;
  current: DetailSelection | null;
  onOpen: (selection: DetailSelection) => void;
}) {
  const t = useT();
  const [picked, setPicked] =
    useState<SearchPerformanceTableDimension>("query");
  const dimension = hasQueries ? picked : "page";
  const query = useQuery({
    ...changesQueryOptions(projectId, dimension, filterInput),
    // Keep the rows (dimmed) while the filters change, but not across the
    // Queries/Pages switch: query rows must not show under Pages.
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey[2] === dimension ? previous : undefined,
  });
  const changes = query.data?.connected ? query.data : null;

  return (
    <section
      className="o-panel o-thick o-cast sp-moved"
      aria-labelledby="sp-moved-title"
      aria-busy={query.isFetching || undefined}
      data-stale={query.isPlaceholderData ? "" : undefined}
    >
      <header className="o-res-head">
        <h2 className="o-panel-title" id="sp-moved-title">
          {t("sp.connect.moved")}
          <span className="o-count">{t("sp.vs", { value: comparedWith })}</span>
        </h2>
        <span className="o-grow" />
        {query.isFetching && changes ? (
          <Spinner label={t("sp.moved.updating")} />
        ) : null}
        {hasQueries ? (
          <Seg
            label={t("sp.moved.show")}
            value={picked}
            onChange={setPicked}
            options={[
              { value: "query", label: t("sp.tab.queries") },
              { value: "page", label: t("sp.tab.pages") },
            ]}
          />
        ) : null}
      </header>
      {query.isError && !changes ? (
        <div className="o-error-strip" role="alert">
          <WarningIcon aria-hidden />
          <span>
            {getStandardErrorMessage(query.error, t("sp.moved.loadError"))}
          </span>
          <button
            type="button"
            className="o-btn o-btn-secondary o-sm"
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
          >
            {query.isFetching ? (
              <Spinner size="xs" />
            ) : (
              <ArrowClockwiseIcon aria-hidden />
            )}
            {t("common.retry")}
          </button>
        </div>
      ) : query.data && !query.data.connected ? null : (
        <ChangesGrid
          dimension={dimension}
          showPosition={showPosition}
          changes={changes}
          current={current}
          onOpen={onOpen}
        />
      )}
    </section>
  );
}

export function ChangesGrid({
  dimension,
  showPosition,
  changes,
  current,
  onOpen,
}: {
  dimension: SearchPerformanceTableDimension;
  showPosition: boolean;
  changes?: { gained: ChangeRow[]; lost: ChangeRow[] } | null;
  current?: DetailSelection | null;
  onOpen?: (selection: DetailSelection) => void;
}) {
  const t = useT();
  const noun = t(dimension === "query" ? "sp.tab.queries" : "sp.tab.pages");
  const side = (kind: "gained" | "lost", rows: ChangeRow[] | null) => (
    <div className="sp-moved-side" data-kind={kind}>
      <h3 className="sp-moved-title">
        {kind === "gained" ? (
          <TrendUpIcon aria-hidden />
        ) : (
          <TrendDownIcon aria-hidden />
        )}
        {t(kind === "gained" ? "sp.moved.gained" : "sp.moved.lost")}
      </h3>
      {rows?.length === 0 ? (
        <p className="sp-moved-empty">
          {t(kind === "gained" ? "sp.moved.noneGained" : "sp.moved.noneLost", {
            noun,
          })}
        </p>
      ) : (
        <DataGrid
          label={t(
            kind === "gained" ? "sp.moved.gridGained" : "sp.moved.gridLost",
            { noun },
          )}
          columns={columns(dimension, showPosition)}
          rows={rows ?? []}
          loading={rows === null ? 5 : false}
          getRowId={(row) => row.key}
          currentRowId={current?.dimension === dimension ? current.key : null}
          onRowOpen={
            onOpen ? (row) => onOpen({ dimension, key: row.key }) : undefined
          }
        />
      )}
    </div>
  );

  return (
    <div className="sp-moved-body">
      {side("gained", changes?.gained ?? null)}
      {side("lost", changes?.lost ?? null)}
    </div>
  );
}
