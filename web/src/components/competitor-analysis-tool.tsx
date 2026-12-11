import { KeywordTable } from "@/lib/free-tools/keyword-table";
import { ToolTable } from "@/lib/free-tools/tool-table";
import { useState } from "react";
import { toolComponentCopy } from "@/lib/free-tools/copy";
import { DEFAULT_COUNTRY_CODE } from "@/lib/free-tools/countries";
import {
  CountrySelect,
  FIELD_CLASS,
  FieldLabel,
  SubmitButton,
  ToolForm,
} from "@/lib/free-tools/form";
import {
  formatCount,
  formatMoney,
  MetricGrid,
} from "@/lib/free-tools/metric-grid";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import { useToolRun } from "@/lib/free-tools/use-tool-run";
import type { SiteLocale } from "@/lib/site-i18n";

const TOOL = "competitor-analysis";

type KeywordRow = {
  keyword: string | null;
  searchVolume: number | null;
  difficulty: number | null;
  position: number | null;
  url: string | null;
};

type GapRow = KeywordRow & { traffic: number | null };

type PageRow = {
  url: string | null;
  traffic: number | null;
  keywords: number | null;
};

type OrganicMetrics = {
  organicTraffic: number | null;
  organicKeywords: number | null;
  trafficValue: number | null;
};

type AnalysisResult = {
  competitor: string;
  yourDomain: string | null;
  keywords: KeywordRow[];
  totalKeywords: number | null;
  pages: PageRow[];
  totalPages: number | null;
  comparison: { competitor: OrganicMetrics; you: OrganicMetrics } | null;
  gap: GapRow[] | null;
  gapFailed: boolean;
};

export function CompetitorAnalysisTool({ locale = "en" }: { locale?: SiteLocale }) {
  const t = toolComponentCopy[locale].competitorAnalysis;
  const [competitor, setCompetitor] = useState("");
  const [yourDomain, setYourDomain] = useState("");
  const [locationCode, setLocationCode] = useState(DEFAULT_COUNTRY_CODE);
  const { status, errorMessage, result, run } = useToolRun<AnalysisResult>(
    TOOL,
    "/api/competitor-analysis",
  );

  return (
    <div>
      <ToolForm
        onSubmit={run}
        input={{
          competitor,
          yourDomain: yourDomain.trim() || undefined,
          locationCode,
        }}
        status={status}
        errorMessage={errorMessage}
        locale={locale}
      >
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <FieldLabel htmlFor="competitor-domain">{t.labelCompetitor}</FieldLabel>
            <input
              id="competitor-domain"
              name="competitor"
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              required
              value={competitor}
              onChange={(e) => setCompetitor(e.target.value)}
              placeholder="competitor.com"
              disabled={status === "loading"}
              className={`mt-1 ${FIELD_CLASS}`}
            />
          </div>
          <div>
            <FieldLabel htmlFor="competitor-your-domain">
              {t.labelYourDomain}
            </FieldLabel>
            <input
              id="competitor-your-domain"
              name="yourDomain"
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={yourDomain}
              onChange={(e) => setYourDomain(e.target.value)}
              placeholder="example.com"
              disabled={status === "loading"}
              className={`mt-1 ${FIELD_CLASS}`}
            />
          </div>
          <div>
            <FieldLabel htmlFor="competitor-country">{t.labelCountry}</FieldLabel>
            <div className="mt-1">
              <CountrySelect
                id="competitor-country"
                value={locationCode}
                onChange={setLocationCode}
                disabled={status === "loading"}
                locale={locale}
              />
            </div>
          </div>
        </div>
        <div className="mt-3">
          <SubmitButton status={status} idleLabel={t.idle} locale={locale} />
        </div>
      </ToolForm>

      {status === "done" && result ? (
        <AnalysisReport result={result} locale={locale} />
      ) : null}
    </div>
  );
}

function AnalysisReport({
  result,
  locale,
}: {
  result: AnalysisResult;
  locale: SiteLocale;
}) {
  const t = toolComponentCopy[locale].competitorAnalysis;
  return (
    <div className="mt-6 space-y-8">
      {result.comparison ? (
        <section>
          <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
            {result.competitor} vs {result.yourDomain}
          </h2>
          <div className="mt-3">
            <MetricGrid
              metrics={[
                {
                  label: t.metricTraffic(result.competitor),
                  value: formatCount(
                    result.comparison.competitor.organicTraffic,
                  ),
                  tip: t.metricTrafficTip,
                },
                {
                  label: t.metricKeywords(result.competitor),
                  value: formatCount(
                    result.comparison.competitor.organicKeywords,
                  ),
                },
                {
                  label: t.metricTraffic(result.yourDomain ?? ""),
                  value: formatCount(result.comparison.you.organicTraffic),
                  tip: t.yourMetricTrafficTip,
                },
                {
                  label: t.metricKeywords(result.yourDomain ?? ""),
                  value: formatCount(result.comparison.you.organicKeywords),
                },
              ]}
            />
          </div>
          <p className="mt-2 text-xs text-[var(--color-brand-muted)]">
            {t.trafficValueLine(
              formatMoney(result.comparison.competitor.trafficValue),
              formatMoney(result.comparison.you.trafficValue),
            )}
          </p>
        </section>
      ) : null}

      {result.gap && result.gap.length > 0 ? (
        <section>
          <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
            {t.gapHeading}
          </h2>
          <KeywordTable rows={result.gap} showTraffic locale={locale} />
        </section>
      ) : null}

      {result.gapFailed ? (
        <p className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 text-sm text-neutral-700">
          {t.gapFailed}
        </p>
      ) : null}

      {result.gap && result.gap.length === 0 ? (
        <p className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 text-sm text-neutral-700">
          {t.gapEmpty}
        </p>
      ) : null}

      <section>
        <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
          {t.topKeywordsBefore}
          <span className="text-[var(--color-brand-accent)]">
            {result.competitor}
          </span>
          {t.topKeywordsAfter}
        </h2>
        <KeywordTable rows={result.keywords} locale={locale} />
      </section>

      <section>
        <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
          {t.topPages}
        </h2>
        {result.pages.length === 0 ? (
          <p className="mt-3 rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 text-sm text-neutral-700">
            {t.pagesEmpty}
          </p>
        ) : (
          <ToolTable label={t.pagesTableLabel} className="mt-3" locale={locale}>
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)] text-xs text-[var(--color-brand-muted)]">
                  <th className="px-4 py-3 font-medium">{t.headerUrl}</th>
                  <th className="px-4 py-3 font-medium">{t.headerTraffic}</th>
                  <th className="px-4 py-3 font-medium">{t.headerKeywords}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {result.pages.map((row) => (
                  <tr key={row.url ?? ""}>
                    <td className="max-w-[420px] truncate px-4 py-3 align-top text-neutral-950">
                      {row.url ?? "—"}
                    </td>
                    <td className="px-4 py-3 align-top tabular-nums text-neutral-700">
                      {formatCount(row.traffic)}
                    </td>
                    <td className="px-4 py-3 align-top tabular-nums text-neutral-700">
                      {formatCount(row.keywords)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ToolTable>
        )}
      </section>

      <UpsellCard tool={TOOL} cta={t.upsellCta} locale={locale}>
        {result.keywords.length > 0
          ? t.upsellShown(
              result.keywords.length,
              result.totalKeywords !== null
                ? formatCount(result.totalKeywords)
                : null,
            )
          : t.upsellTryAnother}
        {t.upsellBody}
      </UpsellCard>
    </div>
  );
}
