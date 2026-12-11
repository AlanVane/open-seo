import { ToolTable } from "@/lib/free-tools/tool-table";
import { useState } from "react";
import { toolComponentCopy } from "@/lib/free-tools/copy";
import { FIELD_CLASS, SubmitButton, ToolForm } from "@/lib/free-tools/form";
import { formatCount, MetricGrid } from "@/lib/free-tools/metric-grid";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import { useToolRun } from "@/lib/free-tools/use-tool-run";
import type { SiteLocale } from "@/lib/site-i18n";

const TOOL = "spam-score-checker";

type SpamResult = {
  target: string;
  spamScore: number | null;
  targetSpamScore: number | null;
  rank: number | null;
  backlinks: number | null;
  referringDomains: number | null;
  worstBacklinks: Array<{
    domainFrom: string | null;
    urlFrom: string | null;
    anchor: string | null;
    dofollow: boolean | null;
    domainRank: number | null;
    spamScore: number | null;
  }>;
};

export function SpamScoreCheckerTool({
  locale = "en",
}: {
  locale?: SiteLocale;
}) {
  const t = toolComponentCopy[locale].spamScore;
  const [target, setTarget] = useState("");
  const { status, errorMessage, result, run } = useToolRun<SpamResult>(
    TOOL,
    "/api/spam-score-checker",
  );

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
          <label htmlFor="spam-target" className="sr-only">
            {t.srLabel}
          </label>
          <input
            id="spam-target"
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
        <div className="mt-6">
          <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
            {t.signalsBefore}
            <span className="text-[var(--color-brand-accent)]">
              {result.target}
            </span>
            {t.signalsAfter}
          </h2>

          <div className="mt-3">
            <MetricGrid
              metrics={[
                {
                  label: t.metricBacklinkScore,
                  value: formatCount(result.spamScore),
                  tip: t.metricBacklinkScoreTip,
                },
                {
                  label: t.metricDomainScore,
                  value: formatCount(result.targetSpamScore),
                  tip: t.metricDomainScoreTip,
                },
                {
                  label: t.metricReferringDomains,
                  value: formatCount(result.referringDomains),
                  tip: t.metricReferringDomainsTip,
                },
                {
                  label: t.metricDomainRank,
                  value: formatCount(result.rank),
                  tip: t.metricDomainRankTip,
                },
              ]}
            />
          </div>

          <h3 className="mt-6 text-base font-semibold text-neutral-950">
            {t.worstHeading}
          </h3>
          {result.worstBacklinks.length > 0 ? (
            <ToolTable label={t.resultsTableLabel} className="mt-3" locale={locale}>
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border-subtle)] text-xs text-[var(--color-brand-muted)]">
                    <th className="px-4 py-3 font-medium">
                      {t.headerSpamScore}
                    </th>
                    <th className="px-4 py-3 font-medium">
                      {t.headerLinkingPage}
                    </th>
                    <th className="px-4 py-3 font-medium">{t.headerAnchor}</th>
                    <th className="px-4 py-3 font-medium">{t.headerType}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-subtle)]">
                  {result.worstBacklinks.map((row) => (
                    <tr key={row.urlFrom ?? row.domainFrom ?? ""}>
                      <td className="px-4 py-3 align-top tabular-nums text-neutral-950">
                        {formatCount(row.spamScore)}
                      </td>
                      <td className="max-w-[320px] px-4 py-3 align-top">
                        <p className="truncate font-medium text-neutral-950">
                          {row.domainFrom ?? "—"}
                        </p>
                        {row.urlFrom ? (
                          <span className="block truncate text-xs text-[var(--color-brand-muted)]">
                            {row.urlFrom}
                          </span>
                        ) : null}
                      </td>
                      <td className="max-w-[200px] truncate px-4 py-3 align-top text-neutral-700">
                        {row.anchor ?? "—"}
                      </td>
                      <td className="px-4 py-3 align-top text-neutral-700">
                        {row.dofollow ? t.follow : t.nofollow}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ToolTable>
          ) : (
            <p className="mt-3 rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 text-sm text-neutral-700">
              {t.empty}
            </p>
          )}
          <p className="mt-2 text-xs text-[var(--color-brand-muted)]">
            {t.contextNote}
          </p>

          <UpsellCard tool={TOOL} cta={t.upsellCta} locale={locale}>
            {t.upsellBody}
          </UpsellCard>
        </div>
      ) : null}
    </div>
  );
}
