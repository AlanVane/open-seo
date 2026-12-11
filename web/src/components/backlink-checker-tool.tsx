import { ToolTable } from "@/lib/free-tools/tool-table";
import { useEffect, useState } from "react";
import { toolComponentCopy } from "@/lib/free-tools/copy";
import { FIELD_CLASS, SubmitButton, ToolForm } from "@/lib/free-tools/form";
import { formatCount, InfoTip, MetricGrid } from "@/lib/free-tools/metric-grid";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import { useToolRun } from "@/lib/free-tools/use-tool-run";
import type { SiteLocale } from "@/lib/site-i18n";

const TOOL = "backlink-checker";

type BacklinkRow = {
  domainFrom: string | null;
  urlFrom: string | null;
  urlTo: string | null;
  pageTitle: string | null;
  anchor: string | null;
  dofollow: boolean | null;
  domainRank: number | null;
};

type CheckResult = {
  target: string;
  summary: {
    rank: number | null;
    backlinks: number | null;
    referringDomains: number | null;
    brokenBacklinks: number | null;
  };
  topBacklinks: BacklinkRow[];
};

export function BacklinkCheckerTool({
  initialTarget,
  locale = "en",
}: {
  initialTarget?: string;
  locale?: SiteLocale;
}) {
  const t = toolComponentCopy[locale].backlinkChecker;
  const [target, setTarget] = useState("");
  const { status, errorMessage, result, run } = useToolRun<CheckResult>(
    TOOL,
    "/api/backlink-check",
  );

  // Applied after hydration so the prerendered HTML and the first client
  // render agree, whatever ?target= the visitor arrived with.
  useEffect(() => {
    if (initialTarget) setTarget(initialTarget);
  }, [initialTarget]);

  return (
    <div>
      <ToolForm
        onSubmit={run}
        input={{ target }}
        status={status}
        errorMessage={errorMessage}
        locale={locale}
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="backlink-target" className="sr-only">
            {t.srLabel}
          </label>
          <input
            id="backlink-target"
            name="target"
            type="text"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            required
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="example.com"
            disabled={status === "loading"}
            className={FIELD_CLASS}
          />
          <SubmitButton status={status} idleLabel={t.idle} locale={locale} />
        </div>
      </ToolForm>

      {status === "done" && result ? (
        <CheckResults result={result} locale={locale} />
      ) : null}
    </div>
  );
}

function CheckResults({
  result,
  locale,
}: {
  result: CheckResult;
  locale: SiteLocale;
}) {
  const t = toolComponentCopy[locale].backlinkChecker;
  const { summary, topBacklinks } = result;
  const total = summary.backlinks;
  const hasMore = typeof total === "number" && total > topBacklinks.length;

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
        {t.profileBefore}
        <span className="text-[var(--color-brand-accent)]">
          {result.target}
        </span>
        {t.profileAfter}
      </h2>

      <div className="mt-4">
        <MetricGrid
          metrics={[
            {
              label: t.metricDomainRank,
              value: formatCount(summary.rank),
              tip: t.metricDomainRankTip,
            },
            {
              label: t.metricBacklinks,
              value: formatCount(summary.backlinks),
              tip: t.metricBacklinksTip,
            },
            {
              label: t.metricReferringDomains,
              value: formatCount(summary.referringDomains),
              tip: t.metricReferringDomainsTip,
            },
            {
              label: t.metricBroken,
              value: formatCount(summary.brokenBacklinks),
              tip: t.metricBrokenTip,
            },
          ]}
        />
      </div>

      {topBacklinks.length > 0 ? (
        <ToolTable label={t.resultsTableLabel} className="mt-4" locale={locale}>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] text-xs text-[var(--color-brand-muted)]">
                <th className="px-4 py-3 font-medium">
                  {t.headerRank}
                  <InfoTip tip={t.headerRankTip} locale={locale} />
                </th>
                <th className="px-4 py-3 font-medium">{t.headerReferringPage}</th>
                <th className="px-4 py-3 font-medium">
                  {t.headerAnchorTarget}
                  <InfoTip tip={t.headerAnchorTargetTip} locale={locale} />
                </th>
                <th className="px-4 py-3 font-medium">
                  {t.headerType}
                  <InfoTip tip={t.headerTypeTip} align="right" locale={locale} />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border-subtle)]">
              {topBacklinks.map((row) => (
                <tr key={row.urlFrom ?? row.domainFrom ?? ""}>
                  <td className="px-4 py-3 align-top tabular-nums text-neutral-950">
                    {formatCount(row.domainRank)}
                  </td>
                  <td className="max-w-[300px] px-4 py-3 align-top">
                    <p className="truncate font-medium text-neutral-950">
                      {row.pageTitle ?? row.domainFrom ?? "—"}
                    </p>
                    {row.urlFrom ? (
                      <a
                        href={row.urlFrom}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="block truncate text-xs text-[var(--color-brand-muted)] hover:text-neutral-900 hover:underline"
                      >
                        {row.urlFrom}
                      </a>
                    ) : null}
                  </td>
                  <td className="max-w-[260px] px-4 py-3 align-top">
                    <p className="truncate text-neutral-700">
                      {row.anchor ?? "—"}
                    </p>
                    {row.urlTo ? (
                      <p className="truncate text-xs text-[var(--color-brand-muted)]">
                        {row.urlTo}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <span
                      className={
                        row.dofollow
                          ? "rounded-full border border-[var(--color-border-subtle)] px-2 py-0.5 text-xs font-medium text-neutral-900"
                          : "rounded-full px-2 py-0.5 text-xs text-neutral-500"
                      }
                    >
                      {row.dofollow ? t.follow : t.nofollow}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ToolTable>
      ) : (
        <p className="mt-4 rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 text-sm text-neutral-700">
          {t.empty}
        </p>
      )}

      <UpsellCard tool={TOOL} cta={t.upsellCta} locale={locale}>
        {hasMore
          ? t.upsellMore(
              topBacklinks.length,
              formatCount(total),
            )
          : t.upsellFull}
      </UpsellCard>
    </div>
  );
}
