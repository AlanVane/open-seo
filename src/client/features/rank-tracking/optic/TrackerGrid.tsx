import { formatNextCheck } from "../scheduleTime";
import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import {
  WarningIcon,
  ArchiveIcon,
  CaretRightIcon,
  ClockIcon,
  InfoIcon,
  MagnifyingGlassIcon,
  XIcon,
} from "@phosphor-icons/react";
import {
  DataGrid,
  fmtInt,
  type GridColumn,
  Favicon,
} from "@/client/components/optic";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";
import { CountryFlag } from "@/client/components/CountryFlag";
import type { getRankTrackingConfigSummaries } from "@/serverFunctions/rank-tracking";
import {
  localizedLanguageLabel,
  localizedLocationName,
  SERP_LANGUAGE_OPTIONS,
} from "@/shared/keyword-locations";
import { getClientLocale } from "@/client/i18n/getClientT";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import { isScheduledCheckQueued } from "@/shared/rank-tracking";
import type { RankTrackingListSearch } from "@/types/schemas/rank-tracking-search";
import {
  getDomainListFilterOptions,
  type DomainListFilters,
} from "../RankTrackingFilters";
import { marketLabel, shortDate } from "./positions";
import type { MessageKey } from "@/shared/i18n/messages";

export type ConfigSummary = Awaited<
  ReturnType<typeof getRankTrackingConfigSummaries>
>[number];

function deviceKey(devices: ConfigSummary["devices"]): MessageKey {
  if (devices === "both") return "rank.device.both";
  return devices === "desktop" ? "rank.device.desktop" : "rank.device.mobile";
}

function scheduleKey(interval: ConfigSummary["scheduleInterval"]): MessageKey {
  if (interval === "daily") return "rank.schedule.daily";
  if (interval === "weekly") return "rank.schedule.weekly";
  if (interval === "monthly") return "rank.schedule.monthly";
  return "rank.schedule.manual";
}

function languageLabel(code: string) {
  const option = SERP_LANGUAGE_OPTIONS.find((entry) => entry.code === code);
  return option ? localizedLanguageLabel(option, getClientLocale()) : code;
}

export function TrackerGrid({
  projectId,
  rows,
  all,
  onOpen,
  onArchive,
  loading = false,
}: {
  projectId: string;
  rows: ConfigSummary[];
  all: ConfigSummary[];
  onOpen: (summary: ConfigSummary) => void;
  onArchive?: (summary: ConfigSummary) => void;
  /** Ghost rows in the table's own columns, so nothing moves when it fills. */
  loading?: boolean;
}) {
  const t = useT();
  const { locale } = useI18n();
  // The language only tells apart trackers that differ by language alone;
  // otherwise it's noise.
  const showLanguage = (summary: ConfigSummary) =>
    all.some(
      (other) =>
        other.domain === summary.domain &&
        other.locationCode === summary.locationCode &&
        other.locationName === summary.locationName &&
        other.languageCode !== summary.languageCode,
    );

  const columns: GridColumn<ConfigSummary>[] = [
    {
      id: "domain",
      header: t("rank.domain"),
      width: "minmax(140px, 1.4fr)",
      ghost: (index) => (
        <span className="rt-domain">
          <span className="o-ghost" style={{ width: 16, height: 16 }} />
          <span
            className="o-ghost"
            style={{ width: `${[62, 48, 56][index % 3]}%` }}
          />
        </span>
      ),
      cell: (summary) => (
        <span className="rt-domain">
          <Favicon domain={summary.domain} />
          <Link
            to="/p/$projectId/rank-tracking/$configId"
            params={{ projectId, configId: summary.id }}
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            title={summary.domain}
          >
            {summary.domain}
          </Link>
          {showLanguage(summary) ? (
            <span className="rt-dim">
              {languageLabel(summary.languageCode)}
            </span>
          ) : null}
        </span>
      ),
    },
    {
      id: "market",
      header: t("rank.location"),
      width: "minmax(150px, 1fr)",
      hideBelow: 620,
      ghost: () => <span className="o-ghost" style={{ width: 96 }} />,
      cell: (summary) => (
        <span className="rt-market" title={summary.locationName ?? undefined}>
          <CountryFlag locationCode={summary.locationCode} className="o-flag" />
          <span>{marketLabel(summary)}</span>
        </span>
      ),
    },
    {
      id: "devices",
      header: t("rank.devices"),
      width: "136px",
      hideBelow: 980,
      ghost: () => <span className="o-ghost" style={{ width: 72 }} />,
      cell: (summary) => (
        <span className="rt-dim2">{t(deviceKey(summary.devices))}</span>
      ),
    },
    {
      id: "keywords",
      header: t("rank.keywords"),
      width: "92px",
      align: "end",
      cell: (summary) =>
        summary.keywordCount > 0 ? (
          fmtInt(summary.keywordCount)
        ) : (
          <span className="o-nil">{t("rank.noneYet")}</span>
        ),
    },
    {
      id: "schedule",
      header: t("rank.schedule"),
      width: "minmax(150px, 0.9fr)",
      hideBelow: 820,
      ghost: () => <span className="o-ghost" style={{ width: 88 }} />,
      cell: (summary) => (
        <span className="rt-dim2">
          {t(scheduleKey(summary.scheduleInterval))}
          {summary.scheduleInterval !== "manual" && summary.nextCheckAt ? (
            <span
              className="rt-dim"
              title={t("rank.nextCheck", {
                date: formatNextCheck(summary.nextCheckAt),
              })}
            >
              {" "}
              ·{" "}
              {t("rank.next", {
                date: shortDate(summary.nextCheckAt, locale),
              })}
            </span>
          ) : null}
        </span>
      ),
    },
    {
      id: "last",
      header: t("rank.lastChecked"),
      width: "132px",
      hideBelow: 720,
      ghost: () => <span className="o-ghost" style={{ width: 72 }} />,
      cell: (summary) => <LastCheck summary={summary} />,
    },
  ];

  return (
    <DataGrid
      label={t("rank.trackedDomains")}
      columns={columns}
      rows={rows}
      getRowId={(summary) => summary.id}
      onRowOpen={onOpen}
      loading={loading}
      actionsWidth="76px"
      rowActions={(summary) => (
        <>
          {onArchive && (
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm o-icon-btn rt-archive"
              aria-label={t("rank.archiveAria", {
                domain: summary.domain,
              })}
              title={t("rank.archiveTitle")}
              tabIndex={-1}
              onClick={() => onArchive(summary)}
            >
              <ArchiveIcon aria-hidden />
            </button>
          )}
          <CaretRightIcon className="rt-chev" aria-hidden />
        </>
      )}
    />
  );
}

function LastCheck({ summary }: { summary: ConfigSummary }) {
  const t = useT();
  const { locale } = useI18n();
  if (summary.lastSkipReason) {
    return (
      <span
        className="rt-status"
        data-tone="warn"
        title={
          summary.lastSkipReason === "plan_required"
            ? t("rank.skipPlan")
            : t("rank.skipCredits")
        }
      >
        <WarningIcon aria-hidden />
        {t("rank.skipped")}
      </span>
    );
  }
  if (
    summary.nextCheckAt &&
    isScheduledCheckQueued(summary, summary.checkRunning, Date.now())
  ) {
    return (
      <span
        className="rt-status"
        title={t("rank.queuedDueTitle", {
          date: formatNextCheck(summary.nextCheckAt),
        })}
      >
        <ClockIcon aria-hidden />
        {t("rank.queued")}
      </span>
    );
  }
  if (!summary.lastRunCompletedAt) {
    return <span className="o-nil">{t("rank.notYet")}</span>;
  }
  return (
    <span className="rt-status">
      {shortDate(summary.lastRunCompletedAt, locale)}
      {summary.lastRunIncomplete ? (
        <span
          className="rt-incomplete"
          title={t("rank.incompleteTitle")}
          aria-label={t("rank.incomplete")}
        >
          <InfoIcon aria-hidden />
        </span>
      ) : null}
    </span>
  );
}

export function ListFilters({
  all,
  search,
  filters,
  activeFilterCount,
  onChange,
  onClear,
}: {
  all: ConfigSummary[];
  search: RankTrackingListSearch;
  filters: DomainListFilters;
  activeFilterCount: number;
  onChange: (filters: DomainListFilters) => void;
  onClear: () => void;
}) {
  const t = useT();
  const options = useMemo(() => {
    const next = getDomainListFilterOptions(all);
    // A shared link can filter on a value no tracked domain has. Show it so
    // the select matches the URL.
    const { device, loc } = search;
    if (device && !next.devices.some((o) => o.value === device)) {
      next.devices.push({ value: device, label: t(deviceKey(device)) });
    }
    if (loc && !next.locations.some((o) => o.value === String(loc))) {
      next.locations.push({
        value: String(loc),
        label: localizedLocationName(loc, getClientLocale()),
      });
    }
    return next;
  }, [all, search, t]);
  const deviceItems = [
    { value: "all", label: t("rank.allDevices") },
    ...options.devices,
  ];
  const locationItems = [
    { value: "all", label: t("rank.allCountries") },
    ...options.locations,
  ];

  return (
    <div className="rt-list-filters">
      <label className="o-field rt-find">
        <MagnifyingGlassIcon aria-hidden />
        <input
          value={filters.query}
          placeholder={t("rank.find")}
          aria-label={t("rank.findAria")}
          onChange={(event) =>
            onChange({ ...filters, query: event.target.value })
          }
        />
        {filters.query ? (
          <button
            type="button"
            className="rt-field-clear"
            aria-label={t("rank.clearSearch")}
            onClick={() => onChange({ ...filters, query: "" })}
          >
            <XIcon aria-hidden />
          </button>
        ) : null}
      </label>
      <Select
        items={deviceItems}
        value={filters.device}
        onValueChange={(value) => {
          if (
            value === "all" ||
            value === "both" ||
            value === "desktop" ||
            value === "mobile"
          ) {
            onChange({ ...filters, device: value });
          }
        }}
      >
        <SelectTrigger
          size="sm"
          aria-label={t("rank.device")}
          className="rt-select"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {deviceItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        items={locationItems}
        value={filters.locationCode}
        onValueChange={(value) => {
          if (value) onChange({ ...filters, locationCode: value });
        }}
      >
        <SelectTrigger
          size="sm"
          aria-label={t("rank.country")}
          className="rt-select"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {locationItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {activeFilterCount > 0 ? (
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          onClick={onClear}
        >
          {t("rank.clear")}
        </button>
      ) : null}
    </div>
  );
}
