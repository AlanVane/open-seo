import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "@tanstack/react-router";
import { AppBanner } from "@/client/layout/AppBanner";
import { billingAccountQueryOptions } from "@/client/features/billing/billingAccountQuery";
import {
  BASE_PLAN_OFFER,
  FREE_PLAN_CREDITS_USD,
} from "@/client/features/billing/plan-offers";
import { useChatGptVisit } from "@/client/features/billing/useChatGptVisit";
import { useCreditBalance } from "@/client/features/billing/useCreditBalance";
import { captureClientEvent } from "@/client/lib/posthog";
import { useCanManageBilling } from "@/client/features/team/organizationQueries";
import {
  AGENT_LOW_CREDITS,
  autumnSeoDataCreditsToUsd,
  BILLING_ROUTE,
  SUBSCRIBE_ROUTE,
} from "@/shared/billing";
import { useT } from "@/client/i18n/I18nProvider";

// The banner's height when this browser last showed the app, so the slot can
// hold its place while the billing account loads instead of pushing the page
// down when it lands.
const HEIGHT_KEY = "openseo:plan-banner-height";

/** The stored height (0 when the banner was hidden), or null if never shown. */
function readHeight() {
  try {
    const stored = localStorage.getItem(HEIGHT_KEY);
    return stored === null ? null : Number(stored) || 0;
  } catch {
    return null;
  }
}

function writeHeight(height: number) {
  try {
    if (readHeight() !== height)
      localStorage.setItem(HEIGHT_KEY, String(height));
  } catch {
    // Storage blocked: the banner just lands without a reserved place.
  }
}

// Longest the page waits for the banner on a browser that has never shown it.
const HOLD_MS = 2000;

/**
 * Whether to keep the page invisible (still loading underneath) until the
 * billing account lands, on a browser that has never shown the banner: its
 * height is unknown, so painting the page first would push it down when the
 * banner arrives. After HOLD_MS the page shows anyway.
 */
export function usePlanBannerHold(enabled: boolean) {
  const accountQuery = useQuery({ ...billingAccountQueryOptions(), enabled });
  const [unknown] = useState(() => readHeight() === null);
  const [expired, setExpired] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setExpired(true), HOLD_MS);
    return () => clearTimeout(timer);
  }, []);
  return enabled && unknown && !expired && accountQuery.isPending;
}

/** The plan and credits banner, holding its last height while it loads. */
export function FreePlanBanner() {
  const { accountQuery } = useCreditBalance();
  // Read on the page ChatGPT opened, before the account loads and the
  // visitor can move on.
  const chatGptVisit = useChatGptVisit();
  const loaded = Boolean(accountQuery.data);
  const ref = useRef<HTMLDivElement>(null);
  const [reserved, setReserved] = useState(0);

  // Before paint, so the reserved space is there in the first frame.
  useLayoutEffect(() => {
    if (!loaded) setReserved(readHeight() ?? 0);
  }, [loaded]);
  useLayoutEffect(() => {
    if (loaded) writeHeight(ref.current?.offsetHeight ?? 0);
  });

  if (!loaded) {
    // Only while it loads: a failed request shows no banner, as before.
    return reserved && accountQuery.isPending ? (
      <div className="shrink-0" style={{ height: reserved }} aria-hidden />
    ) : null;
  }
  return (
    <div ref={ref} className="shrink-0">
      <PlanBanner chatGptVisit={chatGptVisit} />
    </div>
  );
}

function PlanBanner({ chatGptVisit }: { chatGptVisit: boolean }) {
  const t = useT();
  const {
    accountQuery,
    isFreePlan,
    totalRemaining,
    isOutOfCredits,
    isLowCredits,
    refillDate,
    autoReload,
    autoReloadState,
    isPausedByBudget,
  } = useCreditBalance();
  const canManageBilling = useCanManageBilling();
  const onAgent = useLocation({
    select: (location) => location.pathname === "/agent",
  });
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

  const agentWarning =
    onAgent &&
    !isOutOfCredits &&
    totalRemaining < autumnSeoDataCreditsToUsd(AGENT_LOW_CREDITS)
      ? t("billing.agentLow")
      : null;
  if (agentWarning && autoReloadState === "on") {
    return (
      <AppBanner variant="warning">{t("billing.agentLowAutoReload")}</AppBanner>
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
          : (agentWarning ?? t("billing.orgLow"))}{" "}
        {t("billing.askOwner", {
          action:
            autoReloadState === "card_failed"
              ? t("billing.updateIt")
              : t("billing.addMore"),
        })}
      </AppBanner>
    );
  }

  // Free credits never refill, so a free account's owner running low, out, or
  // sent here by ChatGPT sees what's left and what Base would give them.
  if (
    canManageBilling &&
    isFreePlan &&
    (isOutOfCredits || isLowCredits || chatGptVisit)
  ) {
    return (
      <AppBanner
        variant={
          isOutOfCredits ? "destructive" : isLowCredits ? "warning" : "info"
        }
      >
        {isOutOfCredits
          ? t("billing.freeCreditsUsed", {
              amount: FREE_PLAN_CREDITS_USD.toFixed(2),
            })
          : (agentWarning ??
            t("billing.freeCreditsLeft", {
              remaining: totalRemaining.toFixed(2),
              total: FREE_PLAN_CREDITS_USD.toFixed(2),
            }))}{" "}
        <Link
          to={SUBSCRIBE_ROUTE}
          search={{ upgrade: true }}
          className="o-ws-link"
        >
          {t("billing.upgradeToBase")}
        </Link>{" "}
        {t("billing.freeUsedAfter", {
          amount: BASE_PLAN_OFFER.monthlyCreditsUsd,
        })}
      </AppBanner>
    );
  }

  const creditsActionLink = (
    <Link to={BILLING_ROUTE} className="o-ws-link">
      {t("billing.buyMore")}
    </Link>
  );

  if (isOutOfCredits) {
    return (
      <AppBanner variant="destructive">
        {autoReloadState === "card_failed" ? (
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
        {agentWarning ?? t("billing.lowBannerBefore")} {creditsActionLink}{" "}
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
