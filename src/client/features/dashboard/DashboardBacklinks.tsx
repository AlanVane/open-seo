import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { WarningIcon } from "@phosphor-icons/react";
import { Favicon, fmtInt, Seg } from "@/client/components/optic";
import { getErrorCode } from "@/client/lib/error-messages";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { getDashboardBacklinks } from "@/serverFunctions/dashboard";
import {
  ExternalPage,
  formatSeenDay,
  Freshness,
  PanelError,
  pathOf,
} from "./parts";
import { SiteTable, type TableColumn, type TableFilter } from "./SiteTable";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

type Kind = "new" | "lost" | "all";

const KINDS: { value: Kind; labelKey: MessageKey }[] = [
  { value: "new", labelKey: "dashboard.backlinks.source.new" },
  { value: "lost", labelKey: "dashboard.backlinks.source.lost" },
  { value: "all", labelKey: "dashboard.backlinks.source.all" },
];

const DESCRIPTIONS: Record<Kind, MessageKey> = {
  new: "dashboard.backlinks.description.new",
  lost: "dashboard.backlinks.description.lost",
  all: "dashboard.backlinks.description.all",
};

type Backlink = Awaited<
  ReturnType<typeof getDashboardBacklinks>
>["value"][number];

const RANK_STOPS = [0, 50, 100, 200, 300, 400, 500, 600, 800, 1000];
const SPAM_STOPS = [0, 10, 20, 30, 40, 50, 60, 80, 100];

/** Links to the website: new this week, lost, and still active. */
export function DashboardBacklinks({
  projectId,
  domain,
}: {
  projectId: string;
  domain: string;
}) {
  const t = useT();
  const [kind, setKind] = useState<Kind>("new");
  const query = useQuery({
    queryKey: ["dashboardBacklinks", projectId, domain, kind],
    queryFn: () => getDashboardBacklinks({ data: { projectId, kind } }),
    staleTime: 86400_000,
    retry: false,
  });
  const outOfCredits = getErrorCode(query.error) === "INSUFFICIENT_CREDITS";
  const dateLabel =
    kind === "lost"
      ? t("dashboard.backlinks.date.lastChecked")
      : t("dashboard.backlinks.date.firstFound");
  const dateOf = (row: Backlink) =>
    (kind === "lost" ? row.lastSeen : row.firstSeen) ?? null;

  const columns: TableColumn<Backlink>[] = [
    {
      id: "urlFrom",
      header: t("dashboard.backlinks.column.referringPage"),
      width: "minmax(160px, 1.2fr)",
      cell: (row) => (
        <span className="o-kw">
          <Favicon domain={row.domainFrom ?? row.urlFrom ?? ""} />
          <ExternalPage url={row.urlFrom} label={row.domainFrom} />
        </span>
      ),
      sortValue: (row) => row.domainFrom ?? row.urlFrom ?? "",
    },
    {
      id: "anchor",
      header: t("dashboard.backlinks.column.anchor"),
      width: "minmax(120px, 1fr)",
      hideBelow: 640,
      cell: (row) =>
        row.anchor ? (
          <span className="o-dash-anchor" title={row.anchor}>
            {row.anchor}
          </span>
        ) : (
          <span className="o-nil">–</span>
        ),
    },
    {
      id: "urlTo",
      header: t("dashboard.backlinks.column.targetPage"),
      width: "minmax(140px, 1fr)",
      hideBelow: 820,
      cell: (row) => <ExternalPage url={row.urlTo} label={pathOf(row.urlTo)} />,
    },
    {
      id: "follow",
      header: t("dashboard.backlinks.column.linkType"),
      width: "96px",
      hideBelow: 960,
      cell: (row) =>
        row.isDofollow == null ? (
          <span className="o-nil">–</span>
        ) : row.isDofollow ? (
          t("dashboard.backlinks.linkType.follow")
        ) : (
          <span className="o-dash-quiet-cell">
            {t("dashboard.backlinks.linkType.nofollow")}
          </span>
        ),
    },
    {
      id: "domainFromRank",
      header: t("dashboard.backlinks.column.domainRank"),
      width: "112px",
      align: "end",
      hideBelow: 520,
      help: t("dashboard.backlinks.help.domainRank"),
      cell: (row) => fmtInt(row.domainFromRank),
      sortValue: (row) => row.domainFromRank,
    },
    {
      id: "spamScore",
      header: t("dashboard.backlinks.column.spamScore"),
      width: "104px",
      align: "end",
      hideBelow: 760,
      help: t("dashboard.backlinks.help.spamScore"),
      cell: (row) => fmtInt(row.spamScore),
      sortValue: (row) => row.spamScore,
    },
    {
      id: "date",
      header: dateLabel,
      width: "116px",
      align: "end",
      cell: (row) => {
        const date = dateOf(row);
        return date ? (
          <span title={date.slice(0, 10)}>{formatSeenDay(date)}</span>
        ) : (
          <span className="o-nil">–</span>
        );
      },
      sortValue: (row) => dateOf(row) ?? "",
    },
  ];
  const filters: TableFilter<Backlink>[] = [
    {
      id: "urlFrom",
      label: t("dashboard.backlinks.filter.referringPage"),
      kind: "text",
      get: (row) => `${row.domainFrom ?? ""} ${row.urlFrom ?? ""}`,
      placeholder: t("dashboard.backlinks.filter.referringPagePlaceholder"),
    },
    {
      id: "anchor",
      label: t("dashboard.backlinks.filter.anchor"),
      kind: "text",
      get: (row) => row.anchor ?? "",
      placeholder: t("dashboard.backlinks.filter.anchorPlaceholder"),
    },
    {
      id: "urlTo",
      label: t("dashboard.backlinks.filter.targetPage"),
      kind: "text",
      get: (row) => row.urlTo ?? "",
      placeholder: t("dashboard.backlinks.filter.targetPagePlaceholder"),
    },
    {
      id: "domainFromRank",
      label: t("dashboard.backlinks.filter.domainRank"),
      kind: "range",
      get: (row) => row.domainFromRank,
      stops: RANK_STOPS,
      format: (n) => fmtInt(n),
      presets: [
        { label: t("dashboard.backlinks.preset.100plus"), min: "100", max: "" },
        { label: t("dashboard.backlinks.preset.300plus"), min: "300", max: "" },
      ],
    },
    {
      id: "spamScore",
      label: t("dashboard.backlinks.filter.spamScore"),
      kind: "range",
      get: (row) => row.spamScore,
      stops: SPAM_STOPS,
      format: (n) => String(n),
      presets: [
        { label: t("dashboard.backlinks.preset.under30"), min: "", max: "29" },
        { label: t("dashboard.backlinks.preset.30plus"), min: "30", max: "" },
      ],
    },
    {
      id: "follow",
      label: t("dashboard.backlinks.filter.linkType"),
      kind: "choice",
      get: (row) =>
        row.isDofollow == null ? "" : row.isDofollow ? "follow" : "nofollow",
      options: [
        {
          value: "follow",
          label: t("dashboard.backlinks.linkType.follow"),
        },
        {
          value: "nofollow",
          label: t("dashboard.backlinks.linkType.nofollow"),
        },
      ],
    },
  ];

  return (
    <SiteTable
      label={t("dashboard.backlinks.label")}
      noun={{
        one: t("dashboard.table.noun.link.one"),
        many: t("dashboard.table.noun.link.many"),
      }}
      resetKey={kind}
      views={
        <Seg
          size="sm"
          label={t("dashboard.backlinks.listLabel")}
          value={kind}
          onChange={setKind}
          options={KINDS.map((item) => ({
            value: item.value,
            label: t(item.labelKey),
          }))}
        />
      }
      description={
        <>
          {t(DESCRIPTIONS[kind])}
          {query.data ? <Freshness {...query.data} /> : null}
        </>
      }
      rows={query.data?.value ?? []}
      columns={columns}
      getRowId={(row) =>
        `${row.urlFrom ?? ""}\u0000${row.urlTo ?? ""}\u0000${row.anchor ?? ""}`
      }
      filters={filters}
      initialSort={{ field: "date", dir: "desc" }}
      isLoading={query.isPending}
      error={
        query.isError ? (
          outOfCredits ? (
            <div className="o-msg o-msg-divider" role="alert">
              <span className="o-ic o-warn">
                <WarningIcon aria-hidden />
              </span>
              <h3>{t("dashboard.backlinks.outOfCreditsTitle")}</h3>
              <p>{t("dashboard.backlinks.outOfCreditsBody")}</p>
              <div className="o-actions">
                <GetCreditsButton />
              </div>
            </div>
          ) : (
            <PanelError
              title={t("dashboard.backlinks.error")}
              error={query.error}
              icon={WarningIcon}
              retrying={query.isFetching}
              onRetry={() => void query.refetch()}
            />
          )
        ) : null
      }
      empty={{
        title:
          kind === "new"
            ? t("dashboard.backlinks.empty.new")
            : kind === "lost"
              ? t("dashboard.backlinks.empty.lost")
              : t("dashboard.backlinks.empty.all"),
      }}
    />
  );
}
