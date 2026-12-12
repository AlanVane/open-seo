import {
  ArrowSquareOutIcon,
  MonitorIcon,
  DeviceMobileIcon,
} from "@phosphor-icons/react";
import { ScoreRing, scoreBand } from "@/client/features/audit/display";
import { formatStartedAt } from "@/client/features/audit/shared";
import type { LighthouseMetrics, LighthouseScores } from "./types";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const METRICS: {
  key: keyof LighthouseMetrics;
  label: string;
  nameKey: MessageKey;
}[] = [
  {
    key: "firstContentfulPaint",
    label: "FCP",
    nameKey: "lighthouse.metric.fcp",
  },
  {
    key: "largestContentfulPaint",
    label: "LCP",
    nameKey: "lighthouse.metric.lcp",
  },
  { key: "totalBlockingTime", label: "TBT", nameKey: "lighthouse.metric.tbt" },
  { key: "speedIndex", label: "SI", nameKey: "lighthouse.metric.si" },
  { key: "timeToInteractive", label: "TTI", nameKey: "lighthouse.metric.tti" },
  {
    key: "cumulativeLayoutShift",
    label: "CLS",
    nameKey: "lighthouse.metric.cls",
  },
  {
    key: "interactionToNextPaint",
    label: "INP",
    nameKey: "lighthouse.metric.inp",
  },
  {
    key: "serverResponseTime",
    label: "TTFB",
    nameKey: "lighthouse.metric.ttfb",
  },
];

/**
 * A metric's value as a short figure. Lighthouse writes TTFB as a sentence
 * ("Root document took 310 ms"), which wraps in the grid; show "310 ms" like
 * the others.
 */
function metricText(
  key: keyof LighthouseMetrics,
  value: LighthouseMetrics[keyof LighthouseMetrics],
) {
  if (key === "serverResponseTime" && value.numericValue != null)
    return `${Math.round(value.numericValue).toLocaleString()} ms`;
  return value.displayValue;
}

/** The checked page, its four scores and its speed metrics. */
export function LighthouseIssuesSummary({
  finalUrl,
  strategy,
  scannedAt,
  scores,
  metrics,
}: {
  finalUrl: string;
  strategy: "mobile" | "desktop";
  scannedAt: string;
  scores: LighthouseScores | null;
  metrics: LighthouseMetrics | null;
}) {
  const t = useT();
  const metricItems = metrics
    ? METRICS.filter((metric) => metrics[metric.key].displayValue != null)
    : [];
  let path = finalUrl;
  try {
    const url = new URL(finalUrl);
    path = url.pathname + url.search;
  } catch {
    // Keep the raw value.
  }

  return (
    <section
      className="o-panel o-thick o-cast o-lh-sum"
      aria-labelledby="lh-title"
    >
      <header className="o-lh-head">
        <div className="o-idetail-meta">
          <span className="o-device">
            {strategy === "mobile" ? (
              <DeviceMobileIcon aria-hidden />
            ) : (
              <MonitorIcon aria-hidden />
            )}
            {t(
              strategy === "mobile"
                ? "audit.lighthouse.mobile"
                : "audit.lighthouse.desktop",
            )}
          </span>
          <span className="o-tnum">
            {t("lighthouse.checked", {
              date: formatStartedAt(scannedAt),
            })}
          </span>
        </div>
        <h2 id="lh-title" title={finalUrl}>
          {path}
        </h2>
        <a
          className="o-btn o-btn-secondary o-sm o-open"
          href={finalUrl}
          target="_blank"
          rel="noreferrer"
        >
          <ArrowSquareOutIcon aria-hidden />
          {t("lighthouse.openPage")}
        </a>
      </header>
      {scores || metricItems.length > 0 ? (
        <div className="o-lh-body">
          {scores ? (
            <div className="o-rings">
              <ScoreRing
                label={t("audit.overview.performance")}
                score={scores.performance}
              />
              <ScoreRing
                label={t("audit.overview.accessibility")}
                score={scores.accessibility}
              />
              <ScoreRing
                label={t("lighthouse.bestPractices")}
                score={scores["best-practices"]}
              />
              <ScoreRing
                label={t("audit.lighthouse.colSeo")}
                score={scores.seo}
              />
            </div>
          ) : null}
          {metricItems.length > 0 && metrics ? (
            <dl className="o-lh-metrics">
              {metricItems.map((metric) => {
                const value = metrics[metric.key];
                const band = scoreBand(
                  value.score == null ? null : Math.round(value.score * 100),
                );
                return (
                  <div key={metric.key} title={t(metric.nameKey)}>
                    <dt>
                      {metric.label}
                      <span className="o-sr"> ({t(metric.nameKey)})</span>
                    </dt>
                    <dd data-band={band ?? undefined} className="o-tnum">
                      {metricText(metric.key, value)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
