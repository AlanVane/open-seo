import { useEffect, useState } from "react";
import { toolComponentCopy } from "@/lib/free-tools/copy";
import { trackTool } from "@/lib/free-tools/analytics";
import {
  FIELD_CLASS,
  FieldLabel,
  SubmitButton,
  ToolForm,
  type ToolStatus,
} from "@/lib/free-tools/form";
import { UpsellCard } from "@/lib/free-tools/upsell-card";
import {
  isAccepted,
  SEO_REPORT_API_PATH,
  SeoReportAccepted,
  SeoReportRefusal,
  type SeoReportResponse,
  type SeoReportStatus,
} from "@/lib/seo-report/contract";
import type { SiteLocale } from "@/lib/site-i18n";

const TOOL = "seo-report";
const PANEL =
  "rounded-xl border border-[var(--color-border-subtle)] bg-white p-4 md:p-5";

const VALID_STATUSES: ReadonlySet<string> = new Set([
  ...Object.values(SeoReportAccepted),
  ...Object.values(SeoReportRefusal),
]);

async function sendRequest(body: Record<string, unknown>) {
  const response = await fetch(SEO_REPORT_API_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const answer: Partial<SeoReportResponse> = await response.json();
  return answer.status && VALID_STATUSES.has(answer.status)
    ? answer.status
    : SeoReportRefusal.InvalidRequest;
}

export function SeoReportTool({
  initialSite,
  locale = "en",
}: {
  initialSite?: string;
  locale?: SiteLocale;
}) {
  const t = toolComponentCopy[locale].seoReport;
  const [site, setSite] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<ToolStatus>("idle");
  const [answer, setAnswer] = useState<SeoReportStatus | null>(null);

  const messages: Record<SeoReportStatus, string> = {
    [SeoReportAccepted.Writing]: t.accepted,
    [SeoReportAccepted.InLine]: t.inLine,
    [SeoReportAccepted.Sent]: t.sent,
    [SeoReportRefusal.InvalidRequest]: t.invalidRequest,
    [SeoReportRefusal.InvalidSite]: t.invalidSite,
    [SeoReportRefusal.InvalidEmail]: t.invalidEmail,
    [SeoReportRefusal.SiteNotFound]: t.siteNotFound,
    [SeoReportRefusal.Removed]: t.removed,
    [SeoReportRefusal.NotHuman]: t.notHuman,
    [SeoReportRefusal.OriginNotAllowed]: t.originNotAllowed,
    [SeoReportRefusal.RateLimited]: t.rateLimited,
    [SeoReportRefusal.EmailLimit]: t.emailLimit,
    [SeoReportRefusal.NetworkLimit]: t.networkLimit,
    [SeoReportRefusal.DayFull]: t.dayFull,
    [SeoReportRefusal.LineFull]: t.lineFull,
    [SeoReportRefusal.SiteBusy]: t.siteBusy,
    [SeoReportRefusal.Unavailable]: t.unavailable,
  };

  // Applied after hydration so the prerendered HTML and the first client
  // render agree, whatever ?site= the visitor arrived with.
  useEffect(() => {
    if (initialSite) setSite(initialSite);
  }, [initialSite]);

  const send = async (
    input: Record<string, unknown>,
    turnstileToken: string,
  ) => {
    setStatus("loading");
    trackTool("tool_run", TOOL);
    const result = await sendRequest({ ...input, turnstileToken }).catch(
      () => SeoReportRefusal.InvalidRequest,
    );
    setAnswer(result);
    if (isAccepted(result)) trackTool("tool_result", TOOL);
    setStatus(isAccepted(result) ? "done" : "error");
  };

  if (answer && isAccepted(answer))
    return (
      <div>
        <p role="status" className={`${PANEL} font-medium text-neutral-950`}>
          {messages[answer]}
        </p>
        <UpsellCard tool={TOOL} cta={t.upsellCta} locale={locale}>
          {t.upsellBody}
        </UpsellCard>
      </div>
    );

  return (
    <ToolForm
      onSubmit={send}
      input={{ site, email }}
      status={status}
      errorMessage={answer ? messages[answer] : ""}
      notes={false}
      locale={locale}
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <FieldLabel htmlFor="seo-report-site">{t.labelSite}</FieldLabel>
          <input
            id="seo-report-site"
            name="site"
            type="text"
            inputMode="url"
            autoCapitalize="none"
            autoComplete="url"
            spellCheck={false}
            required
            maxLength={300}
            value={site}
            onChange={(event) => setSite(event.target.value)}
            placeholder="yourcompany.com"
            disabled={status === "loading"}
            className={`${FIELD_CLASS} mt-1.5`}
          />
        </div>
        <div>
          <FieldLabel htmlFor="seo-report-email">{t.labelEmail}</FieldLabel>
          <input
            id="seo-report-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@yourcompany.com"
            disabled={status === "loading"}
            className={`${FIELD_CLASS} mt-1.5`}
          />
        </div>
        <SubmitButton
          status={status}
          idleLabel={t.idle}
          loadingLabel={t.loading}
          locale={locale}
        />
      </div>
      <p className="mt-2.5 text-xs text-[var(--color-brand-muted)]">
        {t.note}
      </p>
    </ToolForm>
  );
}
