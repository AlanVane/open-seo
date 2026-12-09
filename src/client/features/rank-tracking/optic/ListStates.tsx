import {
  WarningIcon,
  PlusIcon,
  ArrowClockwiseIcon,
  TrendUpIcon,
} from "@phosphor-icons/react";
import { Panel, Spinner } from "@/client/components/optic";
import { GetCreditsButton } from "@/client/features/billing/InsufficientCreditsError";
import { useCreditBalance } from "@/client/features/billing/useCreditBalance";
import { Notice } from "./cells";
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

const SKELETON_WIDTHS = [46, 38, 54];

export function ListSkeleton() {
  return (
    <div className="o-tbl o-skeleton rt-list-skeleton" aria-busy>
      {SKELETON_WIDTHS.map((width, index) => (
        <div key={index} className="o-row">
          <span className="o-cell rt-domain">
            <span className="o-ghost" style={{ width: 16, height: 16 }} />
            <span className="o-ghost" style={{ width: `${width}%` }} />
          </span>
          <span className="o-cell">
            <span className="o-ghost" style={{ width: 96 }} />
          </span>
          <span className="o-cell">
            <span
              className="o-ghost"
              style={{ width: 28, marginLeft: "auto" }}
            />
          </span>
          <span className="o-cell">
            <span className="o-ghost" style={{ width: 72 }} />
          </span>
        </div>
      ))}
    </div>
  );
}

/** First visit: the action, then what rank tracking does in three steps. */
export function StartPanel({ onAddDomain }: { onAddDomain: () => void }) {
  const t = useT();
  return (
    <Panel className="rt-start" labelledBy="rt-start-title">
      <div className="o-msg">
        <span className="o-ic">
          <TrendUpIcon aria-hidden />
        </span>
        <h3 id="rt-start-title">{t("rank.startTitle")}</h3>
        <div className="o-actions">
          <button
            type="button"
            className="o-btn o-btn-primary"
            onClick={onAddDomain}
          >
            <PlusIcon aria-hidden />
            {t("rank.addDomain")}
          </button>
        </div>
      </div>
      <ol className="rt-steps">
        <li>
          <span className="rt-step-n">1</span>
          <b>{t("rank.start.step1.title")}</b>
          <span>{t("rank.start.step1.body")}</span>
        </li>
        <li>
          <span className="rt-step-n">2</span>
          <b>{t("rank.start.step2.title")}</b>
          <span>{t("rank.start.step2.body")}</span>
        </li>
        <li>
          <span className="rt-step-n">3</span>
          <b>{t("rank.start.step3.title")}</b>
          <span>{t("rank.start.step3.body")}</span>
        </li>
      </ol>
    </Panel>
  );
}
