import { WarningCircleIcon, WarningIcon } from "@phosphor-icons/react";
import { Panel } from "@/client/components/optic";
import { BASE_PLAN_OFFER } from "@/client/features/billing/plan-offers";
import { useCreditBalance } from "@/client/features/billing/useCreditBalance";
import { useT } from "@/client/i18n/I18nProvider";

/** What is left to spend: the total first, then the monthly credits against
 *  the plan's allowance and the top-up credits. */
export function CreditsCard() {
  const t = useT();
  const {
    accountQuery,
    isFreePlan,
    monthlyRemaining,
    topUpRemaining,
    totalRemaining,
    isOutOfCredits,
    isLowCredits,
    refillDate,
  } = useCreditBalance();
  const monthlyCreditsUsd = accountQuery.data?.monthlyCreditsUsd ?? 0;

  return (
    <Panel className="o-ws-sum" labelledBy="billing-credits-title">
      <h2 className="o-ws-sum-label" id="billing-credits-title">
        {t("billing.credits")}
      </h2>
      <p className="o-ws-sum-value">
        <span className="o-tnum">${totalRemaining.toFixed(2)}</span>
        <small>{t("billing.remaining")}</small>
      </p>
      {isOutOfCredits ? (
        <p className="o-ws-sum-alert" data-tone="bad">
          <WarningCircleIcon aria-hidden />
          {isFreePlan
            ? t("billing.outFree")
            : `${t("billing.outPaid")}${
                refillDate
                  ? t("billing.refillSuffix", { date: refillDate })
                  : ""
              }.`}
        </p>
      ) : isLowCredits ? (
        <p className="o-ws-sum-alert" data-tone="warn">
          <WarningIcon aria-hidden />
          <span>
            {t("billing.lowCredits")}{" "}
            {isFreePlan
              ? t("billing.lowFree", {
                  amount: BASE_PLAN_OFFER.monthlyCreditsUsd,
                })
              : t("billing.lowPaid")}
          </span>
        </p>
      ) : isFreePlan ? (
        <p className="o-ws-sum-line">{t("billing.freeNoRefill")}</p>
      ) : null}

      {isFreePlan ? null : (
        <dl className="o-ws-balances">
          <div>
            <dt>{t("billing.monthly")}</dt>
            <dd className="o-tnum">
              ${monthlyRemaining.toFixed(2)}
              {monthlyCreditsUsd > 0 ? (
                <span>
                  {" "}
                  {t("billing.balanceOf", {
                    amount: `$${monthlyCreditsUsd.toFixed(2)}`,
                  })}
                </span>
              ) : null}
            </dd>
          </div>
          {monthlyCreditsUsd > 0 ? (
            <div
              className="o-ws-meter"
              role="meter"
              aria-label={t("billing.monthlyLeftAria")}
              aria-valuemin={0}
              aria-valuemax={100}
              // Credits carried over from an upgrade can top the allowance.
              aria-valuenow={Math.round(
                Math.min(monthlyRemaining / monthlyCreditsUsd, 1) * 100,
              )}
            >
              <i
                style={{
                  width: `${Math.min(monthlyRemaining / monthlyCreditsUsd, 1) * 100}%`,
                }}
              />
            </div>
          ) : null}
          {refillDate ? (
            <p className="o-ws-sum-note">
              {t("billing.refills", { date: refillDate })}
            </p>
          ) : null}
          <div>
            <dt>{t("billing.topUps")}</dt>
            <dd className="o-tnum">${topUpRemaining.toFixed(2)}</dd>
          </div>
        </dl>
      )}
    </Panel>
  );
}
