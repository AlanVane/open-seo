import { useReadOnly } from "@/client/features/team/readOnly";
import { ConfigureAuditSchedule } from "../AuditScheduleDialog";
import { AuditScheduleSummary } from "../AuditScheduleSummary";
import { useRef } from "react";
import {
  ConfirmAction,
  fmtInt,
  PageFrame,
  PageHead,
  usePageShortcuts,
} from "@/client/components/optic";
import { AuditsPanel } from "@/client/features/audit/launch/AuditsPanel";
import { LaunchBar } from "@/client/features/audit/launch/LaunchBar";
import { useLaunchController } from "@/client/features/audit/launch/useLaunchController";
import { useHostedPlanGate } from "@/client/features/billing/HostedPlanGate";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";
import { renderingCostText } from "@/shared/audit-rendering";

type LaunchViewProps = {
  projectId: string;
  initialUrl: string;
  onAuditStarted: (auditId: string) => void;
};

/** The Site Audit home: start an audit, and the audits run so far. */
export function LaunchView({
  projectId,
  initialUrl,
  onAuditStarted,
}: LaunchViewProps) {
  const t = useT();
  // The plan only sets the page limit, so the form stays usable while the
  // plan loads. The server enforces the limit regardless.
  const readOnly = useReadOnly();
  const isFreePlan = useHostedPlanGate() === "free";
  const controller = useLaunchController({
    projectId,
    initialUrl,
    isFreePlan,
    onAuditStarted,
  });
  const inputRef = useRef<HTMLInputElement>(null);
  usePageShortcuts({ "/": () => inputRef.current?.focus() });

  return (
    <div className="o-area-audit">
      <PageFrame
        head={
          <PageHead
            title={t("audit.launch.title")}
            actions={
              !readOnly && <ConfigureAuditSchedule projectId={projectId} />
            }
            description={t("audit.launch.description")}
          />
        }
        band={
          !readOnly && <LaunchBar controller={controller} inputRef={inputRef} />
        }
      >
        {!readOnly && (
          <AuditScheduleSummary projectId={projectId} controller={controller} />
        )}
        <AuditsPanel
          projectId={projectId}
          historyQuery={controller.historyQuery}
          onDelete={controller.deleteAudit}
        />
      </PageFrame>
      <LargeCrawlDialog
        pages={controller.largeCrawlPages}
        renderJavaScript={controller.renderJavaScript}
        onConfirm={controller.confirmLargeCrawl}
        onClose={controller.cancelLargeCrawl}
      />
    </div>
  );
}

function LargeCrawlDialog({
  pages,
  renderJavaScript,
  onConfirm,
  onClose,
}: {
  pages: number | null;
  renderJavaScript: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const t = useT();
  // Only hosted plans pay for rendering, so only they see a price.
  const priced = renderJavaScript && isHostedClientAuthMode();
  if (pages == null) return null;
  const pageCount = fmtInt(pages);
  return (
    <ConfirmAction
      className="o-area-audit-pop"
      title={
        priced
          ? t("audit.launch.renderUpTo", { count: pageCount })
          : t("audit.launch.crawlUpTo", { count: pageCount })
      }
      confirmLabel={t("audit.launch.start")}
      tone="default"
      onClose={onClose}
      onConfirm={onConfirm}
      extra={
        priced ? (
          <p className="o-dialog-body o-dialog-cost">
            {renderingCostText(pages, getClientLocale())}
          </p>
        ) : null
      }
    >
      {priced
        ? `${t("audit.render.note")} ${t("audit.launch.renderNote")}`
        : t("audit.launch.largeNote")}
    </ConfirmAction>
  );
}
