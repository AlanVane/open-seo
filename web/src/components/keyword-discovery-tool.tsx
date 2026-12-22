import { keywordTableCopy, toolComponentCopy } from "@/lib/free-tools/copy";
import {
  CountrySelect,
  FIELD_CLASS,
  FieldLabel,
  SubmitButton,
  ToolForm,
} from "@/lib/free-tools/form";
import { KeywordTable } from "@/lib/free-tools/keyword-table";
import type { KeywordIdea, RankedKeywordRow } from "@/lib/free-tools/labs";
import { formatCount, MetricGrid } from "@/lib/free-tools/metric-grid";
import { ToolTable } from "@/lib/free-tools/tool-table";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import { useToolRun } from "@/lib/free-tools/use-tool-run";
import { localizedLocationName } from "../../../src/shared/keyword-locations";
import type { SiteLocale } from "@/lib/site-i18n";

type Result =
  | { target: string; locationCode: number; keywords: RankedKeywordRow[] }
  | {
      keyword: string;
      locationCode: number;
      seed: KeywordIdea | null;
      keywords: KeywordIdea[];
    };

export function KeywordDiscoveryTool({
  tool,
  locale = "en",
}: {
  tool: "competitor-keyword-finder" | "keyword-generator";
  locale?: SiteLocale;
}) {
  const t = toolComponentCopy[locale].keywordDiscovery;
  const competitor = tool === "competitor-keyword-finder";
  const fieldName = competitor ? "target" : "keyword";
  const { status, errorMessage, result, run } = useToolRun<Result>(
    tool,
    `/api/${tool}`,
  );
  const dataLocale = locale === "zh-cn" ? "zh-CN" : "en";
  const countryName = (code: number) => localizedLocationName(code, dataLocale);
  return (
    <div>
      <ToolForm
        onSubmit={run}
        input={(fields) => ({
          [fieldName]: fields.get(fieldName),
          locationCode: Number(fields.get("country")),
        })}
        status={status}
        errorMessage={errorMessage}
        locale={locale}
      >
        <div
          className={
            competitor
              ? "grid gap-3 md:grid-cols-[2fr_1fr]"
              : "grid gap-3 md:grid-cols-[2fr_1fr_auto] md:items-end"
          }
        >
          <div>
            <FieldLabel htmlFor={`${tool}-input`}>
              {competitor ? t.labelCompetitor : t.labelTopic}
            </FieldLabel>
            <input
              id={`${tool}-input`}
              name={fieldName}
              type="text"
              inputMode={competitor ? "url" : "text"}
              autoComplete="off"
              required
              maxLength={competitor ? 300 : 100}
              placeholder={competitor ? "competitor.com" : t.placeholderTopic}
              disabled={status === "loading"}
              className={`mt-1 ${FIELD_CLASS}`}
            />
          </div>
          <div>
            <FieldLabel htmlFor={`${tool}-country`}>
              {t.labelCountry}
            </FieldLabel>
            <div className="mt-1">
              <CountrySelect
                id={`${tool}-country`}
                disabled={status === "loading"}
                locale={locale}
              />
            </div>
          </div>
          <div className={competitor ? "md:col-span-2" : undefined}>
            <SubmitButton
              status={status}
              idleLabel={competitor ? t.idleCompetitor : t.idleTopic}
              loadingLabel={t.loading}
              locale={locale}
            />
          </div>
        </div>
      </ToolForm>
      {status === "done" && result ? (
        <section className="mt-6 space-y-4" aria-label={t.resultsAria}>
          {"target" in result ? (
            <>
              <h2 className="break-words text-xl font-semibold text-neutral-950">
                {t.topKeywordsFor(result.target)}
              </h2>
              <p className="text-sm leading-6 text-[var(--color-brand-muted)]">
                {t.resultsNote(countryName(result.locationCode))}
              </p>
            </>
          ) : (
            <>
              <h2 className="break-words text-lg font-semibold tracking-tight text-neutral-950">
                {t.ideasFor(result.keyword)}
              </h2>
              <MetricGrid
                metrics={[
                  {
                    label: t.metricSearches,
                    value: formatCount(result.seed?.searchVolume),
                    tip: t.metricSearchesTip(countryName(result.locationCode)),
                  },
                  {
                    label: t.metricDifficulty,
                    value: formatCount(result.seed?.difficulty),
                    tip: t.metricDifficultyTip,
                  },
                ]}
              />
            </>
          )}
          {"target" in result ? (
            <KeywordTable rows={result.keywords} locale={locale} />
          ) : result.keywords.length ? (
            <>
              <h3 className="pt-2 text-base font-semibold text-neutral-950">
                {t.relatedIdeas(result.keywords.length)}
              </h3>
              <ToolTable label={t.relatedIdeasLabel} locale={locale}>
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--color-border-subtle)] text-xs text-[var(--color-brand-muted)]">
                      <th className="p-2.5 font-medium sm:px-4 sm:py-3">
                        {keywordTableCopy[locale].keyword}
                      </th>
                      <th className="p-2.5 font-medium sm:px-4 sm:py-3">
                        {keywordTableCopy[locale].volume}
                      </th>
                      <th className="p-2.5 font-medium sm:px-4 sm:py-3">
                        {keywordTableCopy[locale].difficulty}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border-subtle)]">
                    {result.keywords.map((row) => (
                      <tr key={row.keyword}>
                        <td className="max-w-[320px] p-2.5 font-medium [overflow-wrap:anywhere] sm:px-4 sm:py-3">
                          {row.keyword}
                        </td>
                        <td className="whitespace-nowrap p-2.5 tabular-nums sm:px-4 sm:py-3">
                          {formatCount(row.searchVolume)}
                        </td>
                        <td className="whitespace-nowrap p-2.5 tabular-nums sm:px-4 sm:py-3">
                          {formatCount(row.difficulty)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ToolTable>
            </>
          ) : (
            <p className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 text-sm">
              {t.ideasEmpty}
            </p>
          )}
          <UpsellCard tool={tool} cta={t.upsellCta} locale={locale}>
            {t.upsellBody}
          </UpsellCard>
        </section>
      ) : null}
    </div>
  );
}
