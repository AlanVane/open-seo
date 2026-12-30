import { useReadOnly } from "@/client/features/team/readOnly";
import { AuditTrigger } from "@/shared/audit-schedule";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { UseQueryResult } from "@tanstack/react-query";
import {
  ArrowClockwiseIcon,
  CaretRightIcon,
  FileMagnifyingGlassIcon,
  GaugeIcon,
  LinkBreakIcon,
  ScanIcon,
  TextTIcon,
  TrashIcon,
  WarningIcon,
} from "@phosphor-icons/react";
import {
  ConfirmAction,
  DataGrid,
  fmtInt,
  type GridColumn,
  PanelHead,
  SectionMessage,
  Spinner,
} from "@/client/components/optic";
import type { getAuditHistory } from "@/serverFunctions/audit";
import { AuditStatus } from "@/shared/audit-status";
import {
  extractHostname,
  extractPathname,
  formatStartedAt,
} from "@/client/features/audit/shared";
import { AuditStatusLabel, errorText } from "@/client/features/audit/display";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

type AuditHistory = Awaited<ReturnType<typeof getAuditHistory>>;
type AuditRow = AuditHistory[number];

/** Past and running audits of this project, newest first. */
export function AuditsPanel({
  projectId,
  historyQuery,
  onDelete,
}: {
  projectId: string;
  historyQuery: UseQueryResult<AuditHistory>;
  onDelete: (auditId: string) => void;
}) {
  const t = useT();
  const readOnly = useReadOnly();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState<AuditRow | null>(null);

  if (historyQuery.isError) {
    return (
      <section className="o-panel o-thick o-cast">
        <SectionMessage
          icon={WarningIcon}
          tone="bad"
          title={t("audit.launch.loadError")}
          actions={
            <button
              type="button"
              className="o-btn o-btn-secondary o-sm"
              disabled={historyQuery.isFetching}
              onClick={() => void historyQuery.refetch()}
            >
              {historyQuery.isFetching ? (
                <Spinner size="xs" />
              ) : (
                <ArrowClockwiseIcon aria-hidden />
              )}
              {t("common.retry")}
            </button>
          }
        >
          {errorText(historyQuery.error, t("audit.launch.tryAgain"))}
        </SectionMessage>
      </section>
    );
  }

  // Loading is the table itself with ghost rows (DataGrid `loading`).
  const loading = historyQuery.isPending;
  const audits = historyQuery.data ?? [];
  if (!loading && audits.length === 0)
    return readOnly ? (
      <section className="o-panel o-thick o-cast">
        <SectionMessage title="No site audits yet" size="page" />
      </section>
    ) : (
      <FirstAudit />
    );

  const columns: GridColumn<AuditRow>[] = [
    {
      id: "site",
      header: t("audit.launch.colSite"),
      // Small enough that Site, Status and the row actions fit at 390px.
      width: "minmax(140px, 1fr)",
      cell: (audit) => {
        const path = extractPathname(audit.startUrl);
        return (
          <span className="o-audit-origin">
            <span className="o-site" title={audit.startUrl}>
              <b>{extractHostname(audit.startUrl)}</b>
              {path && path !== "/" ? <span>{path}</span> : null}
            </span>
            {audit.trigger === AuditTrigger.Scheduled ? (
              <span className="o-badge">{t("audit.trigger.scheduled")}</span>
            ) : null}
          </span>
        );
      },
    },
    {
      id: "status",
      header: t("audit.launch.colStatus"),
      width: "120px",
      cell: (audit) => <AuditStatusLabel status={audit.status} />,
    },
    {
      id: "pages",
      header: t("audit.launch.colPages"),
      width: "112px",
      align: "end",
      hideBelow: 460,
      cell: (audit) =>
        audit.status === AuditStatus.Running ? (
          <span className="o-tnum">
            {fmtInt(audit.pagesCrawled)}
            <span className="o-of"> / {fmtInt(audit.pagesTotal)}</span>
          </span>
        ) : (
          fmtInt(audit.pagesTotal || audit.pagesCrawled)
        ),
    },
    {
      id: "lighthouse",
      header: t("audit.launch.colLighthouse"),
      help: t("audit.launch.lighthouseColHelp"),
      width: "112px",
      hideBelow: 640,
      cell: (audit) => <YesNo value={audit.ranLighthouse} />,
    },
    {
      id: "javascript",
      header: t("audit.launch.colRender"),
      help: t("audit.launch.renderColHelp"),
      width: "148px",
      hideBelow: 720,
      cell: (audit) => <YesNo value={audit.renderedJavaScript} />,
    },
    {
      id: "started",
      header: t("audit.launch.colStarted"),
      width: "156px",
      align: "end",
      hideBelow: 520,
      cell: (audit) => (
        <span className="o-muted-cell o-tnum">
          {formatStartedAt(audit.startedAt)}
        </span>
      ),
    },
  ];

  return (
    <section
      className="o-panel o-results o-thick o-cast"
      aria-labelledby="audits-title"
    >
      <PanelHead
        id="audits-title"
        title={t("audit.launch.audits")}
        count={loading ? undefined : fmtInt(audits.length)}
      />
      <DataGrid
        label={t("audit.launch.audits")}
        columns={columns}
        rows={audits}
        getRowId={(audit) => audit.id}
        loading={loading}
        onRowOpen={(audit) =>
          void navigate({
            to: "/p/$projectId/audit",
            params: { projectId },
            search: { auditId: audit.id, tab: "issues" },
          })
        }
        actionsWidth="76px"
        rowActions={(audit) => (
          <>
            {!readOnly && (
              <button
                type="button"
                className="o-btn o-btn-quiet o-sm o-icon-btn"
                aria-label={t("audit.launch.deleteAria", {
                  host: extractHostname(audit.startUrl),
                })}
                title={t("audit.launch.deleteTitle")}
                onClick={() => setDeleting(audit)}
              >
                <TrashIcon aria-hidden />
              </button>
            )}
            {/* Rows open the audit, so they show it like the tracker lists. */}
            <CaretRightIcon className="o-row-chev" aria-hidden />
          </>
        )}
      />
      <DeleteDialog
        audit={deleting}
        onClose={() => setDeleting(null)}
        onConfirm={(audit) => {
          onDelete(audit.id);
          setDeleting(null);
        }}
      />
    </section>
  );
}

function DeleteDialog({
  audit,
  onClose,
  onConfirm,
}: {
  audit: AuditRow | null;
  onClose: () => void;
  onConfirm: (audit: AuditRow) => void;
}) {
  const t = useT();
  if (!audit) return null;
  return (
    <ConfirmAction
      title={t("audit.launch.deleteConfirmTitle")}
      confirmLabel={t("audit.launch.deleteConfirm")}
      onClose={onClose}
      onConfirm={() => onConfirm(audit)}
    >
      {audit.status === AuditStatus.Running
        ? t("audit.launch.deleteRunning", {
            host: extractHostname(audit.startUrl),
          })
        : t("audit.launch.deleteBody", {
            host: extractHostname(audit.startUrl),
            date: formatStartedAt(audit.startedAt),
          })}
    </ConfirmAction>
  );
}

const CHECKS: {
  icon: typeof LinkBreakIcon;
  title: MessageKey;
  text: MessageKey;
}[] = [
  {
    icon: LinkBreakIcon,
    title: "audit.launch.checkBroken",
    text: "audit.launch.checkBrokenBody",
  },
  {
    icon: TextTIcon,
    title: "audit.launch.checkTitles",
    text: "audit.launch.checkTitlesBody",
  },
  {
    icon: FileMagnifyingGlassIcon,
    title: "audit.launch.checkIndexing",
    text: "audit.launch.checkIndexingBody",
  },
  {
    icon: ScanIcon,
    title: "audit.launch.checkContent",
    text: "audit.launch.checkContentBody",
  },
  {
    icon: GaugeIcon,
    title: "audit.launch.checkSpeed",
    text: "audit.launch.checkSpeedBody",
  },
];

/** Before the first audit: what one finds. The bar above is the action. */
function FirstAudit() {
  const t = useT();
  return (
    <section
      className="o-panel o-thick o-cast o-first"
      aria-labelledby="first-title"
    >
      <div className="o-sub-head">
        <h2 className="o-sub-title" id="first-title">
          {t("audit.launch.firstTitle")}
        </h2>
      </div>
      <ul className="o-checks">
        {CHECKS.map((check) => (
          <li key={check.title}>
            <check.icon aria-hidden />
            <b>{t(check.title)}</b>
            <span>{t(check.text)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function YesNo({ value }: { value: boolean }) {
  const t = useT();
  return value ? (
    t("audit.launch.yes")
  ) : (
    <span className="o-muted-cell">{t("audit.launch.no")}</span>
  );
}
