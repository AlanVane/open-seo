import { ToolTable } from "@/lib/free-tools/tool-table";
import { useState } from "react";
import { toolComponentCopy } from "@/lib/free-tools/copy";
import { FIELD_CLASS, SubmitButton, ToolForm } from "@/lib/free-tools/form";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import { useToolRun } from "@/lib/free-tools/use-tool-run";
import type { SiteLocale } from "@/lib/site-i18n";

const TOOL = "domain-age-checker";
const MAX_DOMAINS = 10;

type AgeRow = {
  domain: string;
  created: string | null;
  updated: string | null;
  expires: string | null;
  registrar: string | null;
  ageYears: number | null;
  ageMonths: number | null;
  error: string | null;
};

function formatDate(value: string | null, dataLocale: string): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(dataLocale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function DomainAgeCheckerTool({
  locale = "en",
}: {
  locale?: SiteLocale;
}) {
  const t = toolComponentCopy[locale].domainAge;
  const dataLocale = locale === "zh-cn" ? "zh-CN" : "en-US";
  const [domains, setDomains] = useState("");
  const { status, errorMessage, result, run } = useToolRun<{
    rows: AgeRow[];
  }>(TOOL, "/api/domain-age-checker");

  const entered = domains
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  const overLimit = entered.length > MAX_DOMAINS;

  return (
    <div>
      <ToolForm
        onSubmit={run}
        input={{ domains: entered.slice(0, MAX_DOMAINS) }}
        status={status}
        errorMessage={errorMessage}
        cacheDuration={t.cacheDuration}
        locale={locale}
      >
        <label htmlFor="age-domains" className="sr-only">
          {t.srLabel}
        </label>
        <textarea
          id="age-domains"
          name="domains"
          rows={5}
          required
          spellCheck={false}
          value={domains}
          onChange={(e) => setDomains(e.target.value)}
          placeholder={"example.com\ncompetitor.com"}
          disabled={status === "loading"}
          className={`${FIELD_CLASS} h-auto py-2.5`}
        />
        <p className="mt-2 text-xs text-[var(--color-brand-muted)]">
          {t.limitNote(MAX_DOMAINS)}
        </p>
        {overLimit ? (
          <p className="mt-1 text-xs text-neutral-900">
            {t.overLimit(entered.length, MAX_DOMAINS)}
          </p>
        ) : null}
        <div className="mt-3">
          <SubmitButton status={status} idleLabel={t.idle} locale={locale} />
        </div>
      </ToolForm>

      {status === "done" && result ? (
        <div className="mt-6">
          <ToolTable label={t.resultsTableLabel} locale={locale}>
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)] text-xs text-[var(--color-brand-muted)]">
                  <th className="px-4 py-3 font-medium">{t.headerDomain}</th>
                  <th className="px-4 py-3 font-medium">{t.headerAge}</th>
                  <th className="px-4 py-3 font-medium">{t.headerRegistered}</th>
                  <th className="px-4 py-3 font-medium">{t.headerUpdated}</th>
                  <th className="px-4 py-3 font-medium">{t.headerExpires}</th>
                  <th className="px-4 py-3 font-medium">{t.headerRegistrar}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border-subtle)]">
                {result.rows.map((row) => (
                  <tr key={row.domain}>
                    <td className="px-4 py-3 align-top font-medium text-neutral-950">
                      {row.domain}
                    </td>
                    {row.error ? (
                      <td
                        colSpan={5}
                        className="px-4 py-3 align-top text-neutral-600"
                      >
                        {row.error}
                      </td>
                    ) : (
                      <>
                        <td className="px-4 py-3 align-top text-neutral-950">
                          {row.ageYears === null || row.ageMonths === null
                            ? "—"
                            : t.formatAge(row.ageYears, row.ageMonths)}
                        </td>
                        <td className="px-4 py-3 align-top text-neutral-700">
                          {formatDate(row.created, dataLocale)}
                        </td>
                        <td className="px-4 py-3 align-top text-neutral-700">
                          {formatDate(row.updated, dataLocale)}
                        </td>
                        <td className="px-4 py-3 align-top text-neutral-700">
                          {formatDate(row.expires, dataLocale)}
                        </td>
                        <td className="max-w-[200px] truncate px-4 py-3 align-top text-neutral-700">
                          {row.registrar ?? "—"}
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </ToolTable>

          <UpsellCard tool={TOOL} cta={t.upsellCta} locale={locale}>
            {t.upsellBody}
          </UpsellCard>
        </div>
      ) : null}
    </div>
  );
}
