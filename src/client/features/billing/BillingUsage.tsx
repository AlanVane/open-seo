import { useState } from "react";
import { ChartBarIcon } from "@phosphor-icons/react";
import type { BillingUsage as BillingUsageData } from "@/server/billing/usage";
import { SectionMessage } from "@/client/components/optic";
import { useBillingUsage } from "@/client/features/billing/useBillingUsage";
import { LoadError, Note } from "@/client/features/settings/optic/layout";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";

// Usage events carry a project from Nov 1, 2026. Until that day leaves the
// 30-day window, older usage still shows as Workspace.
const PROJECT_USAGE_COMPLETE_AT = Date.parse("2026-12-02T00:00:00Z");

const FEATURE_LABEL_KEYS: Record<string, MessageKey> = {
  "Keyword Research": "billing.feature.keywordResearch",
  "Domain Overview": "billing.feature.domainOverview",
  Backlinks: "billing.feature.backlinks",
  "Site Audit": "billing.feature.siteAudit",
  "Rank Tracking": "billing.feature.rankTracking",
  "AI Citations": "billing.feature.aiCitations",
  "AI Prompt Responses": "billing.feature.aiPromptResponses",
  "AI Search": "billing.feature.aiSearch",
  "Local SEO": "billing.feature.localSeo",
  "Web Research": "billing.feature.webResearch",
  Onboarding: "billing.feature.onboarding",
  "AI Usage": "billing.feature.agent",
  Other: "billing.feature.other",
};

const PROJECT_LABEL_KEYS: Record<string, MessageKey> = {
  Workspace: "billing.usage.workspace",
  Other: "billing.feature.other",
};

function localizeRows(
  rows: BillingUsageData["features"],
  keys: Record<string, MessageKey>,
  t: ReturnType<typeof useT>,
) {
  return rows.map((row) => {
    const key = keys[row.label];
    return key ? { ...row, label: t(key) } : row;
  });
}

/** The billing Usage tab: the last 30 days by day, feature and project. */
export function BillingUsage() {
  const t = useT();
  const usageQuery = useBillingUsage();

  if (usageQuery.isPending) return <UsageSkeleton />;
  if (!usageQuery.data) {
    return (
      <div className="o-ws-usage">
        <LoadError
          error={usageQuery.error}
          fallback={t("billing.usageLoadError")}
          onRetry={() => void usageQuery.refetch()}
          retrying={usageQuery.isFetching}
        />
      </div>
    );
  }
  return (
    <>
      {usageQuery.isError ? (
        <div className="o-ws-usage-alert">
          <LoadError
            error={usageQuery.error}
            fallback={t("billing.usageRefreshError")}
            onRetry={() => void usageQuery.refetch()}
            retrying={usageQuery.isFetching}
          />
        </div>
      ) : null}
      <UsageReport usage={usageQuery.data} />
    </>
  );
}

function UsageReport({ usage }: { usage: BillingUsageData }) {
  const t = useT();
  const totalUsd = usage.days.reduce((sum, day) => sum + day.usd, 0);

  // Every section would be empty, so one empty state stands for all three.
  if (totalUsd === 0) {
    return (
      <SectionMessage compact icon={ChartBarIcon} title={t("billing.noUsage")}>
        {t("billing.noUsageBody")}
      </SectionMessage>
    );
  }

  return (
    <div className="o-ws-usage">
      <div className="o-ws-usage-top">
        <div>
          <p className="o-ws-sum-label">{t("billing.spent30")}</p>
          <p className="o-ws-usage-total o-tnum">${totalUsd.toFixed(2)}</p>
        </div>
        <UsageChart days={usage.days} />
      </div>

      {Date.now() < PROJECT_USAGE_COMPLETE_AT ? (
        <Note>{t("billing.projectTrackingNote")}</Note>
      ) : null}

      <div className="o-ws-breakdowns">
        <Breakdown
          title={t("billing.byFeature")}
          rows={localizeRows(usage.features, FEATURE_LABEL_KEYS, t)}
        />
        <Breakdown
          title={t("billing.byProject")}
          rows={localizeRows(usage.projects, PROJECT_LABEL_KEYS, t)}
        />
      </div>
    </div>
  );
}

/** Daily spend as bars; hovering or focusing a bar reads it out. */
function UsageChart({ days }: { days: BillingUsageData["days"] }) {
  const t = useT();
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...days.map((day) => day.usd), 0.01);
  const shown = active === null ? null : days[active];
  const first = days[0];
  const last = days[days.length - 1];
  return (
    <div className="o-ws-usage-chart">
      <p className="o-ws-usage-read" aria-live="polite">
        {shown ? (
          <>
            <b className="o-tnum">${shown.usd.toFixed(2)}</b>{" "}
            {formatShortDate(shown.date)}
          </>
        ) : (
          <>{t("billing.peak", { amount: `$${max.toFixed(2)}` })}</>
        )}
      </p>
      <div
        className="o-ws-bars"
        role="img"
        aria-label={t("billing.chartAria", {
          days: days.length,
          amount: `$${max.toFixed(2)}`,
        })}
        onMouseLeave={() => setActive(null)}
      >
        {days.map((day, index) => (
          <span
            key={day.date}
            className="o-ws-bar"
            data-on={active === index ? "" : undefined}
            onMouseEnter={() => setActive(index)}
          >
            <i
              style={{
                height: `${day.usd > 0 ? Math.max((day.usd / max) * 100, 3) : 0}%`,
              }}
            />
          </span>
        ))}
      </div>
      {first && last ? (
        <div className="o-ws-bars-axis">
          <span>{formatShortDate(first.date)}</span>
          <span>{formatShortDate(last.date)}</span>
        </div>
      ) : null}
    </div>
  );
}

function Breakdown({
  title,
  rows,
}: {
  title: string;
  rows: BillingUsageData["features"];
}) {
  const total = rows.reduce((sum, row) => sum + row.usd, 0);

  return (
    <section className="o-ws-breakdown">
      <h3>{title}</h3>
      <ul>
        {rows.map((row) => (
          <li key={row.label}>
            <div className="o-ws-breakdown-line">
              <span>{row.label}</span>
              <span className="o-tnum">${row.usd.toFixed(2)}</span>
            </div>
            <div className="o-ws-meter" aria-hidden>
              <i style={{ width: `${(row.usd / total) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function UsageSkeleton() {
  return (
    <div aria-busy className="o-ws-usage">
      <div className="o-ws-usage-top">
        <div>
          <span className="o-ghost" style={{ width: 140 }} />
          <span
            className="o-ghost"
            style={{ width: 90, height: 18, marginTop: 12 }}
          />
        </div>
        <span className="o-ghost" style={{ width: "100%", height: 120 }} />
      </div>
      <div className="o-ws-breakdowns">
        {[0, 1].map((column) => (
          <div key={column} className="o-ws-breakdown">
            {[0, 1, 2, 3].map((row) => (
              <span
                key={row}
                className="o-ghost"
                style={{ width: "100%", marginTop: 16 }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function formatShortDate(timestamp: number) {
  return new Date(timestamp).toLocaleDateString(
    getClientLocale() === "zh-CN" ? "zh-CN" : "en-US",
    { month: "short", day: "numeric" },
  );
}
