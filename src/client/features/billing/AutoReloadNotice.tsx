import { useState } from "react";
import { toast } from "sonner";
import { Btn } from "@/client/components/optic";
import type { useCreditBalance } from "@/client/features/billing/useCreditBalance";
import { Note } from "@/client/features/settings/optic/layout";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { SUPPORT_EMAIL } from "@/client/lib/support";
import { createBillingPortalSession } from "@/serverFunctions/billing";
import {
  AUTO_RELOAD_CARD_FAILURE_REASONS,
  AUTO_RELOAD_MAX_MONTHLY_USD,
  BILLING_ROUTE,
} from "@/shared/billing";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";

type AutoReload = NonNullable<
  ReturnType<typeof useCreditBalance>["autoReload"]
>;
type AutoReloadState = ReturnType<typeof useCreditBalance>["autoReloadState"];

// What the one-click raise adds once the cycle's budget is spent.
const BUDGET_RAISE_STEP_USD = 50;

// Why a reload did not go through, in the customer's terms, for the reasons
// in AUTO_RELOAD_CARD_FAILURE_REASONS. Anything else is ours and gets support.
const CARD_FAILURE_KEYS: Record<string, MessageKey> = {
  charge_failed: "billing.cardDeclined",
  suspended_after_failures: "billing.cardKeptDeclining",
  missing_payment_method: "billing.noCard",
  payment_method_not_supported: "billing.cardNotSupported",
  payment_method_delayed: "billing.cardDelayed",
};

function formatDate(epochMs: number) {
  return new Date(epochMs).toLocaleDateString(
    getClientLocale() === "zh-CN" ? "zh-CN" : "en-US",
    { month: "short", day: "numeric" },
  );
}

/** The last failed reload, or the cycle's budget being spent. */
export function AutoReloadNotice({
  saved,
  state,
  canRetry,
  resetDate,
  onRaise,
  pending,
}: {
  saved: AutoReload;
  state: AutoReloadState;
  /** Whether saving below charges the card again, which is the retry. */
  canRetry: boolean;
  resetDate: string | null;
  /** Saves a higher budget at once; absent when saving would charge the card. */
  onRaise: ((monthlyLimitUsd: number) => void) | undefined;
  pending: boolean;
}) {
  const t = useT();
  // A failure is news while reloads are expected; off, it is history.
  if (saved.enabled && saved.failure) {
    const isCardFailure = AUTO_RELOAD_CARD_FAILURE_REASONS.has(
      saved.failure.reason,
    );
    return (
      <Note tone="bad" action={isCardFailure ? <UpdateCardButton /> : null}>
        {isCardFailure ? (
          <>
            {t("billing.reloadFailedOn", {
              date: formatDate(saved.failure.at),
            })}{" "}
            {t(
              CARD_FAILURE_KEYS[saved.failure.reason] ?? "billing.cardDeclined",
            )}
            .{" "}
            {t(
              canRetry
                ? "billing.updateThenRetry"
                : "billing.updateForNextTime",
            )}
          </>
        ) : (
          <>{t("billing.reloadNotWorking", { email: SUPPORT_EMAIL })}</>
        )}
      </Note>
    );
  }
  if (state === "budget_spent") {
    const raised = Math.min(
      saved.monthlyLimitUsd + BUDGET_RAISE_STEP_USD,
      AUTO_RELOAD_MAX_MONTHLY_USD,
    );
    // At the maximum there is nothing to raise; the reset is the way out.
    const canRaise = raised > saved.monthlyLimitUsd;
    return (
      <Note
        tone="warn"
        action={
          onRaise && canRaise ? (
            <Btn size="sm" pending={pending} onClick={() => onRaise(raised)}>
              {t("billing.raiseBudget", { amount: raised })}
            </Btn>
          ) : null
        }
      >
        {t("billing.budgetSpent", {
          limit: saved.monthlyLimitUsd,
          until: resetDate ? ` ${resetDate}` : "",
        })}
        {canRaise ? t("billing.budgetSpentRaise") : ""}
      </Note>
    );
  }
  return null;
}

/** Opens the Stripe billing portal, where the card on file is changed. */
export function UpdateCardButton() {
  const t = useT();
  const [isOpening, setIsOpening] = useState(false);

  async function openPortal() {
    setIsOpening(true);
    try {
      window.location.assign(
        await createBillingPortalSession({ data: { returnTo: BILLING_ROUTE } }),
      );
    } catch (error) {
      setIsOpening(false);
      toast.error(getStandardErrorMessage(error, t("billing.portalError")));
    }
  }

  return (
    <Btn size="sm" pending={isOpening} onClick={() => void openPortal()}>
      {isOpening ? t("billing.openingStripe") : t("billing.updateCard")}
    </Btn>
  );
}
