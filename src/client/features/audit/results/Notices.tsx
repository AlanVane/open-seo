import { useReadOnly } from "@/client/features/team/readOnly";
import type { ReactNode } from "react";
import {
  FileCodeIcon,
  ShieldWarningIcon,
  WarningIcon,
} from "@phosphor-icons/react";
import { fmtInt } from "@/client/components/optic";
import type { AuditResultsData } from "@/client/features/audit/results/types";
import { ShopifyCrawlWarning } from "@/client/features/audit/results/ShopifyCrawlWarning";
import { ShopifyRateLimitAlert } from "@/client/features/audit/results/ShopifyRateLimitAlert";
import { BotProtectionAdvice } from "@/client/features/audit/shared";
import { Notice } from "@/client/features/audit/display";
import { SUPPORT_EMAIL } from "@/client/lib/support";
import { AuditStatus } from "@/shared/audit-status";
import { useT } from "@/client/i18n/I18nProvider";

/* ═══════════════ Notices ═══════════════ */

export function Notices({
  projectId,
  data,
  stoppedEarly,
}: {
  projectId: string;
  data: AuditResultsData;
  stoppedEarly: boolean;
}) {
  const t = useT();
  const readOnly = useReadOnly();
  const { audit, issueGroups } = data;
  const blockedCount = data.fetchClassCounts.blocked;
  const rateLimitedCount = data.fetchClassCounts.rate_limited;
  const unreadCount = data.fetchClassCounts.error;
  const rendered = audit.config.renderJavaScript === true;
  const crawlStopped = issueGroups.some(
    (group) => group.issueType === "crawl-rate-limited",
  );
  const hasShells = issueGroups.some(
    (group) => group.issueType === "javascript-rendering-suspected",
  );
  // Shopify stores get their own notices instead of the generic advice.
  const isShopify = audit.config.sitePlatform === "shopify";
  const shopifyRateLimited = isShopify && rateLimitedCount > 0;
  const shopifyBlocked = isShopify && !shopifyRateLimited && blockedCount > 0;
  const shopifyNotice = shopifyRateLimited || shopifyBlocked;

  const rows: ReactNode[] = [];
  if (stoppedEarly) {
    rows.push(
      <Notice
        key="stopped"
        tone="bad"
        icon={<WarningIcon />}
        title={t("audit.notice.stoppedTitle", {
          count: fmtInt(data.pageCount),
          noun: t(data.pageCount === 1 ? "audit.page.one" : "audit.page.many"),
        })}
      >
        {t("audit.notice.stoppedBody")}{" "}
        <a className="o-link" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>{" "}
        {t("audit.notice.stoppedAfter")}
      </Notice>,
    );
  }
  if (!readOnly && shopifyRateLimited) {
    rows.push(
      <ShopifyRateLimitAlert
        key="shopify-429"
        projectId={projectId}
        audit={audit}
        rateLimitedCount={rateLimitedCount}
      />,
    );
  }
  if (!readOnly && shopifyBlocked) {
    rows.push(
      <ShopifyCrawlWarning key="shopify" projectId={projectId} audit={audit} />,
    );
  }
  if (!shopifyNotice && blockedCount > 0) {
    rows.push(
      <Notice
        key="blocked"
        icon={<ShieldWarningIcon />}
        title={
          audit.status === AuditStatus.Refused && rateLimitedCount === 0
            ? t("audit.notice.blockedTitle")
            : t("audit.notice.blockedCount", {
                count: fmtInt(blockedCount),
                noun: t(
                  blockedCount === 1 ? "audit.page.one" : "audit.page.many",
                ),
              })
        }
      >
        <BotProtectionAdvice projectId={projectId} rendered={rendered} />
      </Notice>,
    );
  }
  if (!shopifyNotice && (rateLimitedCount > 0 || crawlStopped)) {
    rows.push(
      <Notice
        key="rate"
        icon={<ShieldWarningIcon />}
        title={
          crawlStopped
            ? t("audit.notice.rateStoppedTitle")
            : t("audit.notice.rateCount", {
                count: fmtInt(rateLimitedCount),
                noun: t(
                  rateLimitedCount === 1 ? "audit.page.one" : "audit.page.many",
                ),
              })
        }
      >
        {crawlStopped
          ? `${t("audit.notice.rateStoppedBody")} `
          : `${t("audit.notice.rateBody")} `}
        {t("audit.notice.rateBefore")}{" "}
        <a
          className="o-link"
          href="https://seodeck.dev/docs/crawler"
          target="_blank"
          rel="noreferrer"
        >
          {t("audit.notice.rateLink")}
        </a>
        {t("audit.notice.rateAfter")}
      </Notice>,
    );
  }
  if (hasShells) {
    rows.push(
      <Notice
        key="shells"
        icon={<FileCodeIcon />}
        title={t("audit.notice.shellsTitle")}
      >
        {rendered
          ? t("audit.notice.shellsRenderedBody")
          : t("audit.notice.shellsUnrenderedBody")}
      </Notice>,
    );
  }
  if (rendered && unreadCount > 0) {
    rows.push(
      <Notice
        key="unread"
        icon={<FileCodeIcon />}
        title={t("audit.notice.unreadTitle", {
          count: fmtInt(unreadCount),
          noun: t(unreadCount === 1 ? "audit.page.one" : "audit.page.many"),
        })}
      >
        {t("audit.notice.unreadBody")}
      </Notice>,
    );
  }
  if (rows.length === 0) return null;
  return (
    <section
      className="o-panel o-thick o-cast o-notices"
      aria-label={t("audit.notice.notesAria")}
    >
      {rows}
    </section>
  );
}
