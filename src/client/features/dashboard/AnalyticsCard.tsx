import { useReadOnly } from "@/client/features/team/readOnly";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { PlugsIcon, WarningIcon } from "@phosphor-icons/react";
import { percentChange } from "@/client/components/MetricsTable";
import { btnClass, SectionMessage } from "@/client/components/optic";
import { ANALYTICS_PROVIDERS } from "@/client/features/analytics/analyticsProviders";
import { useT } from "@/client/i18n/I18nProvider";
import {
  formatCount,
  formatCtr,
} from "@/client/features/search-performance/SearchPerformanceColumns";
import {
  DashboardMetricFormat,
  type AnalyticsProvider,
} from "@/shared/analytics";
import type { MessageKey } from "@/shared/i18n/messages";
import { getAnalyticsDashboardReport } from "@/serverFunctions/analytics";
import { AnalyticsConnectCard } from "./AnalyticsConnectCard";
import {
  DashPanel,
  Delta,
  Ghost,
  MetaParts,
  PanelError,
  PanelLink,
  Stat,
} from "./parts";
import { TrendLines } from "./TrendLines";

const FORMATTERS: Record<DashboardMetricFormat, (value: number) => string> = {
  [DashboardMetricFormat.Count]: formatCount,
  [DashboardMetricFormat.Percent]: formatCtr,
};

const METRIC_LABEL_KEYS: Record<string, MessageKey> = {
  Sessions: "dashboard.ga4.sessions",
  "Active users": "dashboard.ga4.activeUsers",
  "Engagement rate": "dashboard.ga4.engagementRate",
  "Key events": "dashboard.ga4.keyEvents",
  Visitors: "analytics.metric.visitors",
  Pageviews: "analytics.metric.pageviews",
  "Bounce rate": "analytics.metric.bounceRate",
  Visits: "analytics.metric.visits",
};

/** A count's change in percent; a rate's in points. */
function metricChange(
  metric: {
    format: DashboardMetricFormat;
    current: number | null;
    previous: number | null;
  },
  t: ReturnType<typeof useT>,
) {
  if (metric.format === DashboardMetricFormat.Count)
    return (
      <Delta
        change={percentChange(metric.current, metric.previous)}
        label={t("dashboard.ga4.vs")}
      />
    );
  return (
    <Delta
      change={
        metric.current !== null && metric.previous !== null
          ? Math.round((metric.current - metric.previous) * 1000) / 10
          : null
      }
      unit={t("analytics.deltaPointsUnit")}
      label={t("dashboard.ga4.vs")}
    />
  );
}

/** Organic traffic from the project's active analytics provider over the last 28 days. */
export function AnalyticsCard({
  projectId,
  provider,
}: {
  projectId: string;
  provider: AnalyticsProvider | null;
}) {
  const t = useT();
  const reportQuery = useQuery({
    queryKey: ["dashboardAnalyticsReport", projectId, provider],
    queryFn: () => getAnalyticsDashboardReport({ data: { projectId } }),
    enabled: provider !== null,
  });
  const report = reportQuery.data;
  const metricLabel = (label: string) => {
    const key = METRIC_LABEL_KEYS[label];
    return key ? t(key) : label;
  };

  // No provider yet: the connect card asks which one and runs its setup.
  const readOnly = useReadOnly();
  if (!provider) return <AnalyticsConnectCard projectId={projectId} />;

  // The active provider can change between the activation and report reads.
  const { name, Logo } =
    ANALYTICS_PROVIDERS[report?.connected ? report.provider : provider];
  const manage = {
    to: "/p/$projectId/settings/integrations",
    params: { projectId },
    hash: "analytics",
  } as const;
  return (
    <DashPanel
      id="traffic"
      title={t("dashboard.ga4.title")}
      icon={<Logo className="size-4" />}
      meta={<MetaParts parts={[name, t("dashboard.ga4.last28")]} />}
      action={
        !readOnly && (
          <PanelLink {...manage}>{t("dashboard.ga4.manage")}</PanelLink>
        )
      }
    >
      {reportQuery.isError ? (
        <PanelError
          title={t("analytics.loadProviderDataError", { provider: name })}
          error={reportQuery.error}
          icon={WarningIcon}
          retrying={reportQuery.isFetching}
          onRetry={() => void reportQuery.refetch()}
        />
      ) : !report ? (
        <div className="o-dash-body" aria-hidden>
          <div className="o-dash-stats">
            {[56, 48, 52, 40].map((width, index) => (
              <div key={index} className="o-stat">
                <Ghost width={72} height={6} />
                <Ghost width={width} height={14} className="o-dash-ghost-v" />
              </div>
            ))}
          </div>
          <div className="o-dash-ghost-chart o-short" />
        </div>
      ) : !report.connected ? (
        // A revoked grant or key, or a property or project it can no longer
        // read: found only when the report runs.
        <SectionMessage
          icon={PlugsIcon}
          tone="warn"
          title={t("analytics.connectionRejectedTitle", { provider: name })}
          actions={
            !readOnly && (
              <Link {...manage} className={btnClass("secondary", "sm")}>
                {t("analytics.reconnectInSettings")}
              </Link>
            )
          }
        />
      ) : !report.headline ? (
        // A null headline (no report row) and 0 both land here: an empty
        // period would otherwise draw a flat line in an empty box.
        <div className="o-dash-body">
          <div className="o-dash-chart-empty o-dash-fill">
            {t("dashboard.ga4.noTraffic")}
          </div>
        </div>
      ) : (
        <div className="o-dash-body">
          <dl className="o-dash-stats">
            {report.metrics.map((metric) => (
              <Stat
                key={metric.label}
                label={metricLabel(metric.label)}
                value={
                  metric.current === null
                    ? "–"
                    : FORMATTERS[metric.format](metric.current)
                }
              >
                {metricChange(metric, t)}
              </Stat>
            ))}
          </dl>
          <TrendLines
            series={[
              {
                key: "value",
                label: metricLabel(report.trendLabel),
                color: "var(--o-dash-c1)",
                format: formatCount,
              },
            ]}
            data={report.trend}
            label={t("analytics.dailyChartLabel", {
              metric: metricLabel(report.trendLabel).toLowerCase(),
            })}
          />
        </div>
      )}
    </DashPanel>
  );
}
