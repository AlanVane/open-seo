import { useState } from "react";
import { DEFAULT_COUNTRY_CODE } from "@/lib/free-tools/countries";
import { keywordTableCopy, toolComponentCopy } from "@/lib/free-tools/copy";
import {
  CountrySelect,
  FIELD_CLASS,
  FieldLabel,
  SubmitButton,
  ToolForm,
} from "@/lib/free-tools/form";
import { KeywordTable } from "@/lib/free-tools/keyword-table";
import type { RankedKeywordRow } from "@/lib/free-tools/labs";
import type { KeywordIdea } from "@/lib/free-tools/labs";
import { formatCount } from "@/lib/free-tools/metric-grid";
import { ToolTable } from "@/lib/free-tools/tool-table";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import { useToolRun } from "@/lib/free-tools/use-tool-run";
import { localizedLocationName } from "../../../src/shared/keyword-locations";
import type { SiteLocale } from "@/lib/site-i18n";

type Result =
  | { target: string; locationCode: number; keywords: RankedKeywordRow[] }
  | { keyword: string; locationCode: number; keywords: KeywordIdea[] };
export function KeywordDiscoveryTool({
  tool,
  locale = "en",
}: {
  tool: "competitor-keyword-finder" | "keyword-generator";
  locale?: SiteLocale;
}) {
  const t = toolComponentCopy[locale].keywordDiscovery;
  const competitor = tool === "competitor-keyword-finder";
  const [input, setInput] = useState("");
  const [locationCode, setLocationCode] = useState(DEFAULT_COUNTRY_CODE);
  const { status, errorMessage, result, run } = useToolRun<Result>(
    tool,
    `/api/${tool}`,
  );
  const dataLocale = locale === "zh-cn" ? "zh-CN" : "en";
  return (
    <div>
      <ToolForm
        onSubmit={run}
        input={{ [competitor ? "target" : "keyword"]: input, locationCode }}
        status={status}
        errorMessage={errorMessage}
        locale={locale}
      >
        <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
          <div>
            <FieldLabel htmlFor={`${tool}-input`}>
              {competitor ? t.labelCompetitor : t.labelTopic}
            </FieldLabel>
            <input
              id={`${tool}-input`}
              name={competitor ? "target" : "keyword"}
              type="text"
              inputMode={competitor ? "url" : "text"}
              autoComplete="off"
              required
              maxLength={competitor ? 300 : 100}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={competitor ? "competitor.com" : t.placeholderTopic}
              disabled={status === "loading"}
              className={`mt-1 ${FIELD_CLASS}`}
            />
          </div>
          <div>
            <FieldLabel htmlFor={`${tool}-country`}>{t.labelCountry}</FieldLabel>
            <div className="mt-1">
              <CountrySelect
                id={`${tool}-country`}
                value={locationCode}
                onChange={setLocationCode}
                disabled={status === "loading"}
                locale={locale}
              />
            </div>
          </div>
        </div>
        <div className="mt-3">
          <SubmitButton
            status={status}
            idleLabel={competitor ? t.idleCompetitor : t.idleTopic}
            loadingLabel={t.loading}
            locale={locale}
          />
        </div>
      </ToolForm>
      {status === "done" && result ? (
        <section className="mt-6 space-y-4" aria-label={t.resultsAria}>
          <h2 className="break-words text-xl font-semibold text-neutral-950">
            {"target" in result
              ? t.topKeywordsFor(result.target)
              : t.ideasFor(result.keyword)}
          </h2>
          <p className="text-sm leading-6 text-[var(--color-brand-muted)]">
            {t.resultsNote(
              result.keywords.length,
              localizedLocationName(result.locationCode, dataLocale),
            )}
          </p>
          {"target" in result ? (
            <KeywordTable rows={result.keywords} locale={locale} />
          ) : result.keywords.length ? (
            <ToolTable label={t.ideasTableLabel} locale={locale}>
              <table className="w-full min-w-[360px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border-subtle)] text-xs text-[var(--color-brand-muted)]">
                    <th className="px-4 py-3 font-medium">
                      {keywordTableCopy[locale].keyword}
                    </th>
                    <th className="px-4 py-3 font-medium">
                      {keywordTableCopy[locale].volume}
                    </th>
                    <th className="px-4 py-3 font-medium">
                      {keywordTableCopy[locale].difficulty}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-subtle)]">
                  {result.keywords.map((row) => (
                    <tr key={row.keyword}>
                      <td className="max-w-[320px] break-words px-4 py-3 font-medium">
                        {row.keyword}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatCount(row.searchVolume)}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatCount(row.difficulty)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ToolTable>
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
