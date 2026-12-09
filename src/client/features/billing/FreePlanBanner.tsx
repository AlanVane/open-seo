import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { AppBanner } from "@/client/layout/AppBanner";
import { BASE_PLAN_OFFER } from "@/client/features/billing/plan-offers";
import { useCreditBalance } from "@/client/features/billing/useCreditBalance";
import { captureClientEvent } from "@/client/lib/posthog";
import { useCanManageBilling } from "@/client/features/team/organizationQueries";
import { BILLING_ROUTE, SUBSCRIBE_ROUTE } from "@/shared/billing";
import { useT } from "@/client/i18n/I18nProvider";

export function FreePlanBanner() {
  const t = useT();
  const {
    accountQuery,
    isFreePlan,
    isOutOfCredits,
    isLowCredits,
    refillDate,
    autoReload,
    autoReloadState,
    isPausedByBudget,
  } = useCreditBalance();
  const canManageBilling = useCanManageBilling();
  const showsOutOfCredits = Boolean(accountQuery.data) && isOutOfCredits;

  useEffect(() => {
    if (showsOutOfCredits)
      captureClientEvent("billing:out_of_credits_shown", { surface: "banner" });
  }, [showsOutOfCredits]);

  if (!accountQuery.data) {
    return null;
  }

  // Credits may be in the balance, but the budget holds them back; buying
  // more would not help, only raising it does.
  if (isPausedByBudget && autoReload) {
    const until = refillDate ? ` ${refillDate}` : "";
    return (
      <AppBanner variant="warning">
        {canManageBilling ? (
          <>
            {t("billing.budgetOwnerBefore", {
              limit: autoReload.monthlyLimitUsd,
              until,
            })}{" "}
            <Link to={BILLING_ROUTE} className="o-ws-link">
              {t("billing.raiseYourBudget")}
            </Link>{" "}
            {t("billing.toKeepGoing")}
          </>
        ) : (
          <>{t("billing.budgetBannerMember", { until })}</>
        )}
      </AppBanner>
    );
  }

  // Out of credits with auto-reload on and working means Autumn is charging
  // the card right now; a "buy more" notice would have them pay twice.
  if (!isFreePlan && isOutOfCredits && autoReloadState === "on" && autoReload) {
    return (
      <AppBanner variant="info">
        {t("billing.reloadAdding", { amount: autoReload.amountUsd })}
      </AppBanner>
    );
  }

  // Only the owner can change the plan or buy credits, so a link would lead
  // everyone else to a page where they can't act.
  if (!canManageBilling && (isOutOfCredits || isLowCredits)) {
    return (
      <AppBanner variant={isOutOfCredits ? "destructive" : "warning"}>
        {isOutOfCredits
          ? autoReloadState === "card_failed"
            ? t("billing.orgCardDeclined")
            : t("billing.orgUsed")
          : t("billing.orgLow")}{" "}
        {t("billing.askOwner", {
          action:
            autoReloadState === "card_failed"
              ? t("billing.updateIt")
              : t("billing.addMore"),
        })}
      </AppBanner>
    );
  }

  const creditsActionLink = isFreePlan ? (
    <Link to={SUBSCRIBE_ROUTE} search={{ upgrade: true }} className="o-ws-link">
      {t("billing.upgradePlan")}
    </Link>
  ) : (
    <Link to={BILLING_ROUTE} className="o-ws-link">
      {t("billing.buyMore")}
    </Link>
  );

  if (isOutOfCredits) {
    return (
      <AppBanner variant="destructive">
        {isFreePlan ? (
          <>
            {t("billing.freeUsedBefore")} {creditsActionLink}{" "}
            {t("billing.freeUsedAfter", {
              amount: BASE_PLAN_OFFER.monthlyCreditsUsd,
            })}
          </>
        ) : autoReloadState === "card_failed" ? (
          <>
            {t("billing.cardFailedBefore")}{" "}
            <Link to={BILLING_ROUTE} className="o-ws-link">
              {t("billing.updateCard")}
            </Link>{" "}
            {t("billing.cardFailedAfter")}
          </>
        ) : autoReloadState === "failed" ? (
          <>
            {t("billing.reloadFailedBuyBefore")} {creditsActionLink}{" "}
            {t("billing.reloadFailedBuyAfter")}
          </>
        ) : (
          <>
            {t("billing.usedThisMonthBefore")} {creditsActionLink}{" "}
            {t("billing.usedThisMonthAfter", {
              refill: refillDate
                ? t("billing.refillSuffix", { date: refillDate })
                : "",
            })}
          </>
        )}
      </AppBanner>
    );
  }

  if (isLowCredits) {
    return (
      <AppBanner variant="warning">
        {t("billing.lowBannerBefore")} {creditsActionLink}{" "}
        {t("billing.lowBannerAfter")}
      </AppBanner>
    );
  }

  if (isFreePlan) {
    return (
      <AppBanner variant="info">
        {t("billing.enjoyBefore")}{" "}
        <Link
          to={SUBSCRIBE_ROUTE}
          search={{ upgrade: true }}
          className="o-ws-link"
        >
          {t("billing.upgradeAnytime")}
        </Link>{" "}
        {t("billing.enjoyOr")}{" "}
        <Link to="/support" className="o-ws-link">
          {t("billing.reachOut")}
        </Link>
        {t("billing.enjoyAfter")}
      </AppBanner>
    );
  }

  return null;
}
