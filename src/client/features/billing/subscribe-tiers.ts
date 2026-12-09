import {
  MAX_PLAN_OFFER,
  BASE_PLAN_OFFER,
  PRO_PLAN_OFFER,
  type PlanOffer,
} from "@/client/features/billing/plan-offers";
import {
  AUTUMN_MAX_ANNUAL_PLAN_ID,
  AUTUMN_PAID_ANNUAL_PLAN_ID,
  AUTUMN_PRO_ANNUAL_PLAN_ID,
  type CheckoutPlanId,
} from "@/shared/billing";
import type { MessageKey } from "@/shared/i18n/messages";

// The tiers on openseo.so/pricing, with the same copy. Its "Get started"
// links highlight one with ?plan=. Each tier's yearly plan costs ten months
// and grants the same monthly credits.
export const TIERS = {
  base: {
    offer: BASE_PLAN_OFFER,
    annual: { planId: AUTUMN_PAID_ANNUAL_PLAN_ID, priceUsd: 100 },
    descriptionKey: "billing.plan.baseDescription",
    featureKeys: [
      "billing.plan.baseFeature1",
      "billing.plan.baseFeature2",
      "billing.plan.baseFeature3",
      "billing.plan.baseFeature4",
    ],
  },
  pro: {
    offer: PRO_PLAN_OFFER,
    annual: { planId: AUTUMN_PRO_ANNUAL_PLAN_ID, priceUsd: 300 },
    descriptionKey: "billing.plan.proDescription",
    featureKeys: [
      "billing.plan.proFeature1",
      "billing.plan.proFeature2",
      "billing.plan.proFeature3",
    ],
  },
  max: {
    offer: MAX_PLAN_OFFER,
    annual: { planId: AUTUMN_MAX_ANNUAL_PLAN_ID, priceUsd: 1000 },
    descriptionKey: "billing.plan.maxDescription",
    featureKeys: [
      "billing.plan.maxFeature1",
      "billing.plan.maxFeature2",
      "billing.plan.maxFeature3",
      "billing.plan.maxFeature4",
    ],
  },
} satisfies Record<
  string,
  {
    offer: PlanOffer;
    annual: { planId: CheckoutPlanId; priceUsd: number };
    descriptionKey: MessageKey;
    featureKeys: MessageKey[];
  }
>;
export type Tier = keyof typeof TIERS;

export function isTier(value: unknown): value is Tier {
  return typeof value === "string" && Object.hasOwn(TIERS, value);
}
