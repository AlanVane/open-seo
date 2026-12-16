import { useMemo, useState } from "react";
import { sort as sortRows } from "remeda";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  WarningIcon,
  ArrowSquareOutIcon,
  FileTextIcon,
  GlobeIcon,
  LayoutIcon,
  MagnifyingGlassIcon,
  MagnifyingGlassMinusIcon,
  TrashIcon,
  XIcon,
} from "@phosphor-icons/react";
import {
  DataGrid,
  fmtInt,
  PageFrame,
  PageHead,
  Panel,
  PanelHead,
  SectionMessage,
  type GridColumn,
  type GridSort,
} from "@/client/components/optic";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import { formatRelativeTime } from "@/client/lib/relative-time";
import { listReports, type ReportListItem } from "@/serverFunctions/reports";
import { REPORT_APP_LIST_LIMIT } from "@/types/schemas/reports";
import { DeleteReportDialog } from "./dialogs";
import { fullDate, reportKind } from "./format";
import { ReportsStart } from "./ListStates";
import { RetryButton } from "./parts";
import { formatCreatedBy, reportsQueryKey, useDeleteReport } from "./shared";

/** Lists past this many rows get a filter field. */
const FILTER_FROM = 8;

export function ReportsListPage({ projectId }: { projectId: string }) {
  const t = useT();
  const [pendingDelete, setPendingDelete] = useState<ReportListItem | null>(
    null,
  );
  const reportsQuery = useQuery({
    queryKey: reportsQueryKey(projectId),
    queryFn: () =>
      listReports({ data: { projectId, limit: REPORT_APP_LIST_LIMIT } }),
    // This page exists to inspect what an agent just wrote; the app-wide
    // 5-minute staleTime would show a pre-save list as current.
    staleTime: 0,
  });
  const deleteMutation = useDeleteReport(projectId, () =>
    setPendingDelete(null),
  );
  const reports = reportsQuery.data?.reports;

  let body;
  if (!reports && !reportsQuery.isPending) {
    body = (
      <Panel>
        <SectionMessage
          icon={WarningIcon}
          tone="bad"
          title={t("reports.loadErrorTitle")}
          actions={
            <RetryButton
              pending={reportsQuery.isFetching}
              onClick={() => void reportsQuery.refetch()}
            />
          }
        >
          {getStandardErrorMessage(reportsQuery.error, t("common.error"))}
        </SectionMessage>
      </Panel>
    );
  } else if (reports?.length === 0) {
    body = <ReportsStart projectId={projectId} />;
  } else {
    body = (
      <ReportsPanel
        projectId={projectId}
        reports={reports ?? []}
        loading={reportsQuery.isPending}
        refetchError={reportsQuery.isError ? reportsQuery.error : null}
        refetching={reportsQuery.isFetching}
        onRetry={() => void reportsQuery.refetch()}
        onDelete={setPendingDelete}
      />
    );
  }

  return (
    <div className="o-area-reports">
      <PageFrame
        head={
          <PageHead
            title={t("reports.title")}
            description={t("reports.description")}
            actions={
              <Link
                className="o-btn o-btn-secondary"
                to="/p/$projectId/reports/templates"
                params={{ projectId }}
              >
                <LayoutIcon aria-hidden />
                {t("reports.templatesAction")}
              </Link>
            }
          />
        }
      >
        {body}
      </PageFrame>
      {pendingDelete ? (
        <DeleteReportDialog
          title={pendingDelete.title}
          pending={deleteMutation.isPending}
          onClose={() => setPendingDelete(null)}
          onConfirm={() => deleteMutation.mutate(pendingDelete.id)}
        />
      ) : null}
    </div>
  );
}

const sorters: Record<
  string,
  (a: ReportListItem, b: ReportListItem) => number
> = {
  title: (a, b) => a.title.localeCompare(b.title),
  kind: (a, b) =>
    (reportKind(a)?.label ?? "￿").localeCompare(reportKind(b)?.label ?? "￿"),
  updated: (a, b) => a.updatedAt.localeCompare(b.updatedAt),
};

function ReportsPanel({
  projectId,
  reports,
  loading,
  refetchError,
  refetching,
  onRetry,
  onDelete,
}: {
  projectId: string;
  reports: ReportListItem[];
  loading: boolean;
  refetchError: unknown;
  refetching: boolean;
  onRetry: () => void;
  onDelete: (report: ReportListItem) => void;
}) {
  const t = useT();
  const { locale } = useI18n();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<GridSort>({
    field: "updated",
    dir: "desc",
  });

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matched = needle
      ? reports.filter((report) =>
          [report.title, reportKind(report)?.label ?? ""].some((text) =>
            text.toLowerCase().includes(needle),
          ),
        )
      : reports;
    const compare = sorters[sort.field];
    return sortRows(matched, (a, b) =>
      sort.dir === "desc" ? compare(b, a) : compare(a, b),
    );
  }, [reports, query, sort]);

  const filtered = query.trim() !== "";
  const open = (report: ReportListItem) =>
    void navigate({
      to: "/p/$projectId/reports/$reportId",
      params: { projectId, reportId: report.id },
    });

  const columns: GridColumn<ReportListItem>[] = [
    {
      id: "title",
      header: t("reports.colTitle"),
      // Narrow enough that Title, Updated and the actions fit a phone.
      width: "minmax(120px, 1fr)",
      sortable: true,
      cell: (report) => (
        <span className="o-rp-title">
          <FileTextIcon aria-hidden />
          <Link
            to="/p/$projectId/reports/$reportId"
            params={{ projectId, reportId: report.id }}
            title={report.title}
            // The row opens the report too; this keeps cmd-click and
            // middle-click working without opening it twice.
            onClick={(event) => event.stopPropagation()}
            tabIndex={-1}
          >
            {report.title}
          </Link>
          {report.shareToken ? (
            <span className="o-rp-public" title={t("reports.publicTitle")}>
              <GlobeIcon aria-hidden />
              {t("reports.publicLabel")}
            </span>
          ) : null}
        </span>
      ),
    },
    {
      id: "kind",
      header: t("reports.colType"),
      width: "minmax(150px, 240px)",
      sortable: true,
      hideBelow: 560,
      cell: (report) => {
        const kind = reportKind(report);
        if (!kind) return <span className="o-rp-nil">—</span>;
        return (
          <span
            className="o-rp-kind"
            title={kind.template ? t("reports.fromTemplate") : undefined}
          >
            {kind.template ? <LayoutIcon aria-hidden /> : null}
            {kind.label}
          </span>
        );
      },
    },
    {
      id: "by",
      header: t("reports.colCreatedBy"),
      width: "minmax(130px, 220px)",
      hideBelow: 820,
      cell: (report) => (
        <span className="o-rp-by">{formatCreatedBy(report)}</span>
      ),
    },
    {
      id: "updated",
      header: t("reports.colUpdated"),
      width: "112px",
      align: "end",
      sortable: true,
      cell: (report) => (
        <time
          className="o-rp-when"
          dateTime={report.updatedAt}
          title={fullDate(report.updatedAt, locale)}
        >
          {formatRelativeTime(report.updatedAt)}
        </time>
      ),
    },
  ];

  return (
    <Panel className="o-results" labelledBy="reports-title">
      <PanelHead
        id="reports-title"
        title={t("reports.allTitle")}
        count={
          loading
            ? undefined
            : filtered
              ? t("reports.countFiltered", {
                  shown: fmtInt(rows.length),
                  total: fmtInt(reports.length),
                })
              : fmtInt(reports.length)
        }
      >
        {reports.length > FILTER_FROM ? (
          <FilterField value={query} onChange={setQuery} />
        ) : null}
      </PanelHead>
      {loading ? (
        <p className="o-sr" role="status">
          {t("reports.loading")}
        </p>
      ) : null}
      {refetchError ? (
        <div className="o-error-strip" role="alert">
          <WarningIcon aria-hidden />
          <span>
            {t("reports.refreshError")}{" "}
            {getStandardErrorMessage(refetchError, t("common.error"))}
          </span>
          <RetryButton pending={refetching} onClick={onRetry} />
        </div>
      ) : null}
      {!loading && rows.length === 0 ? (
        <SectionMessage
          icon={MagnifyingGlassMinusIcon}
          title={t("reports.noMatch", { query: query.trim() })}
          divider
          actions={
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              onClick={() => setQuery("")}
            >
              {t("reports.clearFilter")}
            </button>
          }
        />
      ) : (
        <DataGrid
          loading={loading ? 5 : false}
          label={t("reports.gridLabel")}
          columns={columns}
          rows={rows}
          getRowId={(report) => report.id}
          sort={sort}
          onSort={(field) =>
            setSort((current) =>
              current.field === field
                ? { field, dir: current.dir === "asc" ? "desc" : "asc" }
                : { field, dir: field === "updated" ? "desc" : "asc" },
            )
          }
          onRowOpen={open}
          rowActions={(report) => (
            <>
              <a
                className="o-btn o-btn-quiet o-sm o-icon-btn"
                href={`/r/${report.id}`}
                target="_blank"
                rel="noreferrer"
                aria-label={t("reports.openAria", { title: report.title })}
                title={t("reports.openNewTab")}
              >
                <ArrowSquareOutIcon aria-hidden />
              </a>
              <button
                type="button"
                className="o-btn o-btn-quiet o-sm o-icon-btn"
                aria-label={t("reports.deleteAria", {
                  title: report.title,
                })}
                title={t("reports.delete")}
                onClick={() => onDelete(report)}
              >
                <TrashIcon aria-hidden />
              </button>
            </>
          )}
        />
      )}
      {reports.length >= REPORT_APP_LIST_LIMIT ? (
        <footer className="o-res-foot">
          <span>
            {t("reports.showingRecent", {
              count: fmtInt(REPORT_APP_LIST_LIMIT),
            })}
          </span>
        </footer>
      ) : null}
    </Panel>
  );
}

function FilterField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const t = useT();
  return (
    <div className="o-field o-rp-filter">
      <MagnifyingGlassIcon aria-hidden />
      <input
        type="search"
        value={value}
        placeholder={t("reports.filterPlaceholder")}
        aria-label={t("reports.filterAria")}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && value) {
            event.preventDefault();
            onChange("");
          }
        }}
      />
      {value ? (
        <button
          type="button"
          className="o-rp-clear"
          aria-label={t("reports.clearFilter")}
          onClick={() => onChange("")}
        >
          <XIcon aria-hidden />
        </button>
      ) : null}
    </div>
  );
}
