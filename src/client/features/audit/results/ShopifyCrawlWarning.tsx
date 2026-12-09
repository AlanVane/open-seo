import { useIsMutating, useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowClockwiseIcon,
  ShieldWarningIcon,
  ShieldCheckIcon,
} from "@phosphor-icons/react";
import {
  CrawlerAccessForm,
  CrawlerAccessSetupHint,
  useCrawlerAccessNeedsSetup,
  crawlerCredentialsQueryKey,
  saveCrawlerCredentialMutationKey,
} from "@/client/features/crawler-access/CrawlerAccessForm";
import { Spinner } from "@/client/components/optic";
import type { AuditResultsData } from "@/client/features/audit/results/types";
import { useRerunAudit } from "@/client/features/audit/results/useRerunAudit";
import { extractHostname } from "@/client/features/audit/shared";
import { Notice } from "@/client/features/audit/display";
import { listCrawlerCredentials } from "@/serverFunctions/crawlerAccess";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import {
  SHOPIFY_CRAWLER_ACCESS_DOC_URL,
  isCrawlerAccessExpired,
} from "@/shared/crawler-access";

/**
 * Shown instead of the generic bot-protection notice when a Shopify
 * storefront blocked the crawl without rate limiting it (429s get
 * ShopifyRateLimitAlert). Shopify's own fix is a crawler-access signature the
 * merchant creates in admin, so the report asks for it first.
 *
 * The setup steps only show while the domain has no usable signature. Once
 * one is saved they collapse to a single line with the re-run button. Where
 * CRAWLER_ACCESS_SECRET is optional (Every App and self-hosts), the notice
 * says to set it first when it isn't: a signature created too early only runs
 * down its expiry.
 */
export function ShopifyCrawlWarning({
  projectId,
  audit,
}: {
  projectId: string;
  audit: AuditResultsData["audit"];
}) {
  const t = useT();
  const { locale } = useI18n();
  const host = extractHostname(audit.startUrl);
  const usedCredentialId = audit.config.crawlerCredentialId;

  const credentialsQuery = useQuery({
    queryKey: crawlerCredentialsQueryKey,
    queryFn: () => listCrawlerCredentials(),
  });
  const canStoreCrawlerAccess = !useCrawlerAccessNeedsSetup(projectId);
  // A recorded credential id names the signature this crawl used, whatever
  // else is stored for the host on another project. If that one has expired
  // since (possibly mid-crawl), expiry is the explanation. Without a recorded
  // id, an expired row for the host is why the crawl went out unsigned.
  const expiredCredential = credentialsQuery.data?.find(
    (credential) =>
      (usedCredentialId
        ? credential.id === usedCredentialId
        : credential.host === host) &&
      isCrawlerAccessExpired(credential.expiresAt),
  );
  // Several projects can hold a live signature for this host; the one this
  // crawl used decides whether the crawl was signed.
  const liveCredentials = (credentialsQuery.data ?? []).filter(
    (credential) =>
      credential.host === host && !isCrawlerAccessExpired(credential.expiresAt),
  );
  const liveCredential =
    liveCredentials.find((credential) => credential.id === usedCredentialId) ??
    liveCredentials[0];
  // A re-run started mid-save would resolve the old signature, or none.
  const isSaving =
    useIsMutating({ mutationKey: saveCrawlerCredentialMutationKey }) > 0;

  const rerunMutation = useRerunAudit({
    projectId,
    audit,
    renderJavaScript: audit.config.renderJavaScript === true,
  });

  const rerunButton = (
    <button
      type="button"
      className="o-btn o-btn-secondary o-sm"
      disabled={rerunMutation.isPending || isSaving}
      onClick={() => rerunMutation.mutate()}
    >
      {rerunMutation.isPending ? (
        <Spinner size="xs" />
      ) : (
        <ArrowClockwiseIcon aria-hidden />
      )}
      {t("shopify.runAgain")}
    </button>
  );

  // Until the list loads we can't tell which state applies; don't flash the
  // setup steps at someone who already has a signature.
  if (credentialsQuery.isPending) return null;

  if (liveCredential) {
    const signedAndStillLimited = liveCredential.id === usedCredentialId;
    return signedAndStillLimited ? (
      <Notice
        icon={<ShieldWarningIcon />}
        title={t("shopify.limitedDespite")}
        actions={rerunButton}
      >
        {t("shopify.checkHostBefore")} <code>{host}</code>
        {t("shopify.checkHostPaste")}{" "}
        <Link
          className="o-link"
          to="/p/$projectId/settings/integrations"
          params={{ projectId }}
        >
          {t("shopify.projectSettings")}
        </Link>
        {t("shopify.checkHostAfter")}
      </Notice>
    ) : (
      <Notice
        tone="ok"
        icon={<ShieldCheckIcon />}
        title={
          <>
            {t("shopify.savedFor")} <code>{host}</code>
          </>
        }
        actions={rerunButton}
      >
        {t("shopify.runWithIt")}
      </Notice>
    );
  }

  const setupHint = canStoreCrawlerAccess ? null : (
    <p>
      {t("shopify.setupFirst")} <CrawlerAccessSetupHint />
    </p>
  );

  return (
    <Notice
      icon={<ShieldWarningIcon />}
      title={
        expiredCredential?.expiresAt
          ? t("shopify.expiredTitle")
          : t("shopify.limitedTitle")
      }
      actions={
        <>
          {rerunButton}
          <a
            className="o-btn o-btn-quiet o-sm"
            href={SHOPIFY_CRAWLER_ACCESS_DOC_URL}
            target="_blank"
            rel="noreferrer"
          >
            {t("shopify.guide")}
          </a>
        </>
      }
    >
      {expiredCredential?.expiresAt ? (
        <p>
          {t("shopify.expiredBody", {
            date: new Date(expiredCredential.expiresAt).toLocaleDateString(
              locale === "zh-CN" ? "zh-CN" : "en-US",
            ),
          })}
          {canStoreCrawlerAccess ? ` ${t("shopify.expiredRenew")}` : null}
        </p>
      ) : (
        <p>
          {t("shopify.limitedBody")}
          {canStoreCrawlerAccess ? ` ${t("shopify.ownerHint")}` : null}
        </p>
      )}
      {setupHint}
      {canStoreCrawlerAccess ? (
        <>
          <ol className="o-steps-list">
            <li>{t("shopify.step1")}</li>
            <li>{t("shopify.step2", { host })}</li>
            <li>{t("shopify.step3")}</li>
          </ol>
          <div className="o-crawler-form">
            {/* Keyed by host: the report stays mounted when the audit changes. */}
            <CrawlerAccessForm
              key={host}
              projectId={projectId}
              initialHost={host}
              lockHost
            />
          </div>
        </>
      ) : null}
    </Notice>
  );
}
