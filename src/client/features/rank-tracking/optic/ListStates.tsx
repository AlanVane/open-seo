import {
  WarningIcon,
  PlusIcon,
  ArrowClockwiseIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";
import {
  Panel,
  SectionMessage,
  Spinner,
  StartSteps,
} from "@/client/components/optic";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { useCreditBalance } from "@/client/features/billing/useCreditBalance";
import { Notice } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

export function RetryButton({
  busy,
  onClick,
}: {
  busy: boolean;
  onClick: () => void;
}) {
  const t = useT();
  return (
    <button
      type="button"
      className="o-btn o-btn-secondary o-sm"
      disabled={busy}
      onClick={onClick}
    >
      {busy ? <Spinner size="xs" /> : <ArrowClockwiseIcon aria-hidden />}
      {t("rank.tryAgain")}
    </button>
  );
}

/** A spent auto-reload budget holds credits back, so it isn't "out of credits". */
export function CreditsSkipNotice({ count }: { count: number }) {
  const t = useT();
  const { autoReloadState } = useCreditBalance();
  const reason =
    autoReloadState === "budget_spent"
      ? t("rank.creditsSkipBodyBudget")
      : t("rank.creditsSkipBodyCredits");
  return (
    <Notice
      tone="warn"
      icon={WarningIcon}
      title={t("rank.creditsSkipTitle", {
        count,
        noun: t("rank.noun.check.many"),
      })}
      action={<GetCreditsButton />}
    >
      {reason}
    </Notice>
  );
}

/** First visit: the action, then what rank tracking does in three steps. */
export function StartPanel({ onAddDomain }: { onAddDomain: () => void }) {
  const t = useT();
  return (
    <Panel labelledBy="rt-start-title">
      <SectionMessage
        size="page"
        icon={TrendUpIcon}
        title={t("rank.startTitle")}
        titleId="rt-start-title"
        actions={
          <button
            type="button"
            className="o-btn o-btn-primary"
            onClick={onAddDomain}
          >
            <PlusIcon aria-hidden />
            {t("rank.addDomain")}
          </button>
        }
      />
      <StartSteps
        steps={[
          {
            title: t("rank.start.step1.title"),
            body: t("rank.start.step1.body"),
          },
          {
            title: t("rank.start.step2.title"),
            body: t("rank.start.step2.body"),
          },
          {
            title: t("rank.start.step3.title"),
            body: t("rank.start.step3.body"),
          },
        ]}
      />
    </Panel>
  );
}
