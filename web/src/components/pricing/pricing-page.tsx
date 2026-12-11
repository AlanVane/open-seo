import { useMemo, useState } from "react";
import { pricingCopy } from "@/components/pricing/copy";
import {
  hasTrustpilotReviews,
  TrustpilotRating,
  TrustpilotReviews,
} from "@/components/trustpilot";
import { MetaEvent, trackMetaEvent } from "@/lib/meta-pixel";
import { siteHref, type SiteLocale } from "@/lib/site-i18n";

/* ------------------------------------------------------------------ *
 * COST MODEL — edit everything pricing-related here.
 * Verified against the app call paths and live DataForSEO prices (Jul 2026).
 * Keep the math consistent with src/shared/billing.ts:
 *   billedUsd = roundTo5Decimals(rawDataForSeoCostUsd * MARKUP)
 *   creditsCharged = ceil(billedUsd * 1000)
 *   1 credit = $0.001  (1,000 credits = $1.00)
 * ------------------------------------------------------------------ */
const MARKUP = 1.28; // OpenSEO's flat 28% premium over raw DataForSEO cost
const CREDIT_USD = 0.001; // $ value of a single credit
const BASE_PRICE_USD = 10; // Base Plan / month
const BASE_INCLUDED_CREDIT_USD = 10; // $10 of usage credits included, reset monthly
const DEFAULT_RANK_DEPTH = 40;
const DEFAULT_LOCAL_SERP_DEPTH = 20;
const BACKLINK_HISTORY_DAYS = 365;
const RANK_CHECK_OPTIONS = [0, 1, 7] as const;

// Priced like the app's "up to" estimate: a check reads each keyword up to
// twice, weekly is 4 checks a month and daily is 30 (MAX_READS_PER_CHECK and
// scheduledChecksPerMonth in src/shared/rank-tracking.ts).
const RANK_MAX_READS_PER_CHECK = 2;
const RANK_CHECKS_PER_MONTH: Record<number, number> = { 0: 0, 1: 4, 7: 30 };

// Raw DataForSEO per-call cost in USD (NOT including OpenSEO's markup).
const RAW_COST_USD = {
  // Rank checks use the queued API. The app defaults to one device and the top
  // 40 results: $0.0006 for page one + $0.00045 per extra page, per read, plus
  // $0.0006 for resolve_poisoned_results.
  rankCheck: 0.0006 + (DEFAULT_RANK_DEPTH / 10 - 1) * 0.00045 + 0.0006,
  // Labs live costs $0.012/task + $0.00012/row (measured Sep 2026). Auto mode
  // blends two half-limit calls (suggestions + ideas), so the default
  // 150-result search is 2 x (0.012 + 75 x 0.00012) = $0.042; 300 results is
  // $0.060 and 500 is $0.084. Price the default, which is what nearly every
  // search uses.
  keywordLabs: 0.042,
  // The MCP-only local SERP tool defaults to a live Google Maps/Local Finder
  // request with 20 results: $0.002 for page one + $0.0015 for page two.
  localSerp: 0.002 + (DEFAULT_LOCAL_SERP_DEPTH / 10 - 1) * 0.0015,
  // A domain overview loads a summary plus one year of daily history. Current
  // Backlinks API pricing is $0.024/request + $0.000036/result for each call.
  backlinkProfile:
    0.024 + 0.000036 + (0.024 + BACKLINK_HISTORY_DAYS * 0.000036),
  aiPromptCheck: 0.0012, // One standard-queue answer per prompt and AI platform.
} as const;

// Ahrefs Lite list price, verified 2026-10-05 (ahrefs.com/pricing). Starter
// ($29) is cheaper but has 200 credits and no API, so Lite is the comparison.
const COMPETITORS = {
  ahrefsLite: 129,
} as const;

/** creditsCharged for a single action, per the billing formula. */
function creditsForRaw(rawUsd: number): number {
  const billedUsd = Math.round(rawUsd * MARKUP * 100_000) / 100_000;
  return Math.ceil(billedUsd * 1000);
}

// Credits charged per unit of each action (computed once from the model above).
const CREDITS_PER_UNIT = {
  keywordLabs: creditsForRaw(RAW_COST_USD.keywordLabs), // 54
  localSerp: creditsForRaw(RAW_COST_USD.localSerp), // 5
  backlinkProfile: creditsForRaw(RAW_COST_USD.backlinkProfile), // 79
  aiPromptCheck: creditsForRaw(RAW_COST_USD.aiPromptCheck), // 2
} as const;

/* ------------------------------------------------------------------ *
 * Plans — the cards at the top of the page. Pro and Max include 20%
 * more usage than their price. Copy (audience, features, notes) comes
 * from the pricing copy file; this is the pricing skeleton.
 * ------------------------------------------------------------------ */
/** The plan's ?plan= value on the app's subscribe page. */
type CheckoutPlan = "base" | "pro" | "max";

type Plan = {
  name: string;
  id: CheckoutPlan;
  priceUsd: number;
  /** The yearly price, 2 months free. */
  annualPriceUsd: number;
  includedUsageUsd: number;
  /** Max plans can book a call instead of self-serving. */
  contactHref?: string;
  featured?: boolean;
};

const SIGN_UP_URL = "https://app.openseo.so/sign-up";

/**
 * Sign-up that goes straight to this plan on the app's subscribe page. Base
 * monthly is the free trial, so it stays a plain sign-up.
 */
function signUpHref(plan: CheckoutPlan, yearly: boolean) {
  if (plan === "base" && !yearly) return SIGN_UP_URL;
  const url = new URL(SIGN_UP_URL);
  url.searchParams.set(
    "redirect",
    `/subscribe?upgrade=true&plan=${plan}${yearly ? "&billing=yearly" : ""}`,
  );
  return url.href;
}

const PLANS: Plan[] = [
  {
    name: "Base",
    id: "base",
    priceUsd: BASE_PRICE_USD,
    annualPriceUsd: 100,
    includedUsageUsd: BASE_INCLUDED_CREDIT_USD,
    featured: true,
  },
  {
    name: "Pro",
    id: "pro",
    priceUsd: 30,
    annualPriceUsd: 300,
    includedUsageUsd: 36,
  },
  {
    name: "Max",
    id: "max",
    priceUsd: 100,
    annualPriceUsd: 1000,
    includedUsageUsd: 120,
    contactHref: "https://calendar.app.google/F2ZQ9Rs3Jr4rfnpFA",
  },
];

/* ------------------------------------------------------------------ *
 * Personas — preset the estimator to the two modeled customers.
 * ------------------------------------------------------------------ */
type Inputs = {
  sites: number;
  keywordsPerSite: number;
  checksPerWeek: number;
  keywordRuns: number; // keyword-research runs / month
  localSerps: number; // MCP-only Google Maps / Local Finder SERPs per month
  backlinks: number; // backlink profile lookups / month
  aiPromptChecks: number; // One prompt on one AI platform, per month.
};

const PRESETS: Record<"business" | "freelancer", Inputs> = {
  // About $10/mo of usage: one site with weekly rank tracking and regular research.
  business: {
    sites: 1,
    keywordsPerSite: 50,
    checksPerWeek: 1,
    keywordRuns: 100,
    localSerps: 0,
    backlinks: 20,
    aiPromptChecks: 0,
  },
  // About $41/mo of usage: an agency checking 15 client sites weekly.
  freelancer: {
    sites: 15,
    keywordsPerSite: 20,
    checksPerWeek: 1,
    keywordRuns: 370,
    localSerps: 200,
    backlinks: 30,
    aiPromptChecks: 0,
  },
};

const usd = (n: number) =>
  n >= 100 ? `$${Math.round(n).toLocaleString()}` : `$${n.toFixed(2)}`;

export function PricingPage({ locale }: { locale: SiteLocale }) {
  const copy = pricingCopy[locale];
  const [persona, setPersona] = useState<"business" | "freelancer">("business");
  const [yearly, setYearly] = useState(false);
  const [inputs, setInputs] = useState<Inputs>(PRESETS.business);

  function applyPersona(next: "business" | "freelancer") {
    setPersona(next);
    setInputs(PRESETS[next]);
  }

  function set<K extends keyof Inputs>(key: K, value: number) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  const estimate = useMemo(() => {
    const scheduledRunsPerMonth =
      inputs.sites * RANK_CHECKS_PER_MONTH[inputs.checksPerWeek];
    const rankChecksPerMonth = scheduledRunsPerMonth * inputs.keywordsPerSite;

    const lines = [
      {
        key: "keywords",
        label: copy.estimate.labels.keywords,
        detail: copy.estimate.details.searches(
          inputs.keywordRuns.toLocaleString(),
        ),
        credits: inputs.keywordRuns * CREDITS_PER_UNIT.keywordLabs,
      },
      {
        key: "backlinks",
        label: copy.estimate.labels.backlinks,
        detail: copy.estimate.details.checks(
          inputs.backlinks.toLocaleString(),
        ),
        credits: inputs.backlinks * CREDITS_PER_UNIT.backlinkProfile,
      },
      {
        key: "ai",
        label: copy.estimate.labels.ai,
        detail: copy.estimate.details.checks(
          inputs.aiPromptChecks.toLocaleString(),
        ),
        credits: inputs.aiPromptChecks * CREDITS_PER_UNIT.aiPromptCheck,
      },
      ...(persona === "freelancer"
        ? [
            {
              key: "local-serp",
              label: copy.estimate.labels.localSerp,
              detail: copy.estimate.details.checks(
                inputs.localSerps.toLocaleString(),
              ),
              credits: inputs.localSerps * CREDITS_PER_UNIT.localSerp,
            },
          ]
        : []),
      {
        key: "rank",
        label: copy.estimate.labels.rank,
        detail: copy.estimate.details.checks(
          rankChecksPerMonth.toLocaleString(),
        ),
        // The app bills each read of a site's keywords as one batch.
        credits:
          scheduledRunsPerMonth *
          RANK_MAX_READS_PER_CHECK *
          creditsForRaw(inputs.keywordsPerSite * RAW_COST_USD.rankCheck),
      },
    ];

    const totalCredits = lines.reduce((sum, l) => sum + l.credits, 0);
    const usageUsd = totalCredits * CREDIT_USD;
    const includedInBase = usageUsd <= BASE_INCLUDED_CREDIT_USD;
    const topUpUsd = Math.max(0, usageUsd - BASE_INCLUDED_CREDIT_USD);
    const billUsd = Math.max(BASE_PRICE_USD, usageUsd);

    return { lines, usageUsd, includedInBase, topUpUsd, billUsd };
  }, [inputs, persona, copy]);

  return (
    <article>
      {/* 1. Hero */}
      <div className="text-center">
        <p className="text-sm font-medium text-[var(--color-brand-accent)]">
          {copy.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-5xl">
          {copy.heroTitle}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[var(--color-brand-muted)]">
          {copy.heroSubtitle}
        </p>
      </div>

      {/* 2. Plans */}
      <div
        className="mx-auto mt-10 flex w-fit rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-1"
        role="group"
        aria-label={copy.billingGroup}
      >
        {(
          [
            [false, copy.monthly],
            [true, copy.yearly],
          ] as const
        ).map(([value, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => setYearly(value)}
            aria-pressed={yearly === value}
            className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
              yearly === value
                ? "border border-[var(--color-border-subtle)] bg-white text-neutral-950 shadow-sm"
                : "border border-transparent text-neutral-600 hover:text-neutral-950"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <section
        aria-label={copy.plansAria}
        className="mt-6 grid gap-5 md:grid-cols-3 md:items-stretch"
      >
        {PLANS.map((plan) => (
          <PlanCard
            key={plan.name}
            plan={plan}
            yearly={yearly}
            locale={locale}
          />
        ))}
      </section>

      {hasTrustpilotReviews ? (
        <section aria-label="Reviews" className="mt-12 text-center">
          <TrustpilotRating />
          <div className="mt-5">
            <TrustpilotReviews layout="grid" limit={3} />
          </div>
        </section>
      ) : null}

      {/* 3. How usage works */}
      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          {copy.howUsage.title}
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-6 text-[var(--color-brand-muted)]">
          <p>
            {copy.howUsage.markup(String(Math.round((MARKUP - 1) * 100)))}
          </p>
          <p>{copy.howUsage.neverExpires}</p>
        </div>
      </section>

      {/* 4. The estimator */}
      <section className="mx-auto mt-10 max-w-4xl">
        <div className="grid divide-y divide-[var(--color-border-subtle)] rounded-xl border border-[var(--color-border-subtle)] bg-white lg:grid-cols-[1.1fr_1fr] lg:divide-x lg:divide-y-0">
          {/* Inputs */}
          <div className="p-5 sm:p-6">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
              {copy.estimator.title}
            </h2>

            {/* Persona toggle */}
            <div
              className="mt-4 inline-flex rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-1"
              role="group"
              aria-label={copy.estimator.personaGroup}
            >
              {(
                [
                  ["business", copy.estimator.personas.business],
                  ["freelancer", copy.estimator.personas.freelancer],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => applyPersona(value)}
                  aria-pressed={persona === value}
                  className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    persona === value
                      ? "border border-[var(--color-border-subtle)] bg-white text-neutral-950 shadow-sm"
                      : "border border-transparent text-neutral-600 hover:text-neutral-950"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-4">
              <Slider
                label={copy.estimator.sliders.keywordRuns.label}
                hint={copy.estimator.sliders.keywordRuns.hint}
                value={inputs.keywordRuns}
                min={0}
                max={1000}
                step={10}
                onChange={(v) => set("keywordRuns", v)}
              />
              <Slider
                label={copy.estimator.sliders.backlinks.label}
                hint={copy.estimator.sliders.backlinks.hint}
                value={inputs.backlinks}
                min={0}
                max={100}
                onChange={(v) => set("backlinks", v)}
              />
              <Slider
                label={copy.estimator.sliders.aiPromptChecks.label}
                hint={copy.estimator.sliders.aiPromptChecks.hint}
                value={inputs.aiPromptChecks}
                min={0}
                max={persona === "business" ? 2000 : 10000}
                step={10}
                onChange={(v) => set("aiPromptChecks", v)}
              />
              {persona === "freelancer" ? (
                <>
                  <Slider
                    label={copy.estimator.sliders.localSerps.label}
                    hint={copy.estimator.sliders.localSerps.hint}
                    value={inputs.localSerps}
                    min={0}
                    max={1000}
                    step={10}
                    onChange={(v) => set("localSerps", v)}
                  />
                  <Slider
                    label={copy.estimator.sliders.sites.label}
                    value={inputs.sites}
                    min={1}
                    max={500}
                    onChange={(v) => set("sites", v)}
                  />
                </>
              ) : null}
              <Slider
                label={copy.estimator.sliders.keywordsPerSite.label}
                value={inputs.keywordsPerSite}
                min={0}
                max={200}
                step={5}
                onChange={(v) => set("keywordsPerSite", v)}
              />
              <Slider
                label={copy.estimator.sliders.rankFrequency.label}
                value={inputs.checksPerWeek}
                valueLabel={copy.rankCheckLabels[inputs.checksPerWeek]}
                options={RANK_CHECK_OPTIONS}
                onChange={(v) => set("checksPerWeek", v)}
              />
            </div>
          </div>

          {/* Results */}
          <div className="p-5 sm:p-6">
            <p className="text-sm text-[var(--color-brand-muted)]">
              {copy.estimate.title}
            </p>
            <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight text-neutral-950">
              {estimate.includedInBase
                ? `$${BASE_PRICE_USD}`
                : usd(estimate.billUsd)}
              <span className="text-lg font-normal text-[var(--color-brand-muted)]">
                {copy.estimate.perMonth}
              </span>
            </p>
            {estimate.includedInBase ? (
              <p className="mt-2 text-sm leading-6 text-[var(--color-brand-muted)]">
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle"
                />
                {copy.estimate.includedNote(usd(estimate.usageUsd))}
              </p>
            ) : (
              <p className="mt-2 text-sm leading-6 tabular-nums text-[var(--color-brand-muted)]">
                {copy.estimate.topUpNote(usd(estimate.topUpUsd))}
              </p>
            )}

            {/* Per-feature breakdown */}
            <div className="mt-5 border-t border-[var(--color-border-subtle)] pt-5">
              <p className="text-sm font-semibold text-neutral-950">
                {copy.estimate.whereItGoes}
              </p>
              <dl className="mt-3 space-y-2.5">
                {estimate.lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-sm text-neutral-700">
                      {line.label}
                      <span className="block text-xs text-neutral-500">
                        {line.detail}
                      </span>
                    </dt>
                    <dd className="shrink-0 text-sm font-medium tabular-nums text-neutral-950">
                      {line.key === "rank" && line.credits > 0
                        ? copy.estimate.upTo
                        : null}
                      {usd(line.credits * CREDIT_USD)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-5 border-t border-[var(--color-border-subtle)] pt-5 text-sm text-[var(--color-brand-muted)]">
              {copy.comparison.before}
              <a
                href={siteHref("/ahrefs-pricing", locale)}
                className="underline decoration-[var(--color-brand-accent)] underline-offset-4 hover:text-neutral-950"
              >
                {copy.comparison.linkText}
              </a>
              {copy.comparison.middle}
              <span className="font-medium text-neutral-950">
                {copy.comparison.priceWithUnit(usd(COMPETITORS.ahrefsLite))}
              </span>
              {copy.comparison.end}
            </p>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-xl font-semibold tracking-tight text-neutral-950">
          {copy.faqTitle}
        </h2>
        <dl className="mt-5 divide-y divide-[var(--color-border-subtle)]">
          {copy.faq.map((item) => (
            <div key={item.q} className="py-4 first:pt-0 last:pb-0">
              <dt className="text-sm font-medium text-neutral-950">
                {item.q}
              </dt>
              <dd className="mt-1.5 text-sm leading-6 text-[var(--color-brand-muted)]">
                {item.a}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}

function PlanCard({
  plan,
  yearly,
  locale,
}: {
  plan: Plan;
  yearly: boolean;
  locale: SiteLocale;
}) {
  const copy = pricingCopy[locale];
  const planCopy = copy.plans[plan.id];
  const price = yearly ? plan.annualPriceUsd : plan.priceUsd;
  return (
    <div
      className={`flex flex-col rounded-xl border bg-white p-6 ${
        plan.featured
          ? "border-neutral-950 shadow-md"
          : "border-[var(--color-border-subtle)]"
      }`}
    >
      <h2 className="font-semibold text-neutral-950">{plan.name}</h2>
      <p className="mt-1 text-sm text-[var(--color-brand-muted)]">
        {planCopy.audience}
      </p>
      <p className="mt-5 text-4xl font-semibold tabular-nums tracking-tight text-neutral-950">
        ${price.toLocaleString()}
        <span className="text-base font-normal text-[var(--color-brand-muted)]">
          {yearly ? copy.planCard.perYr : copy.planCard.perMo}
        </span>
      </p>
      <p className="mt-1 text-sm font-medium text-neutral-800">
        {copy.planCard.includes(`$${plan.includedUsageUsd}`)}
      </p>
      <a
        href={signUpHref(plan.id, yearly)}
        onClick={() =>
          trackMetaEvent(MetaEvent.AddToCart, {
            content_ids: [plan.id],
            content_name: plan.name,
            content_type: "product",
            currency: "USD",
            value: price,
          })
        }
        className={`mt-6 inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
          plan.featured
            ? "bg-neutral-950 text-white hover:bg-neutral-800"
            : "border border-[var(--color-border-subtle)] text-neutral-950 hover:border-neutral-950"
        }`}
      >
        {copy.planCard.getStarted}
        <span aria-hidden="true" className="ml-1.5">
          &rarr;
        </span>
      </a>
      <p className="mt-2 h-4 text-center text-xs text-neutral-500">
        {yearly ? null : planCopy.signUpNote}
      </p>
      <ul className="mt-4 space-y-2.5 border-t border-[var(--color-border-subtle)] pt-6">
        {planCopy.features.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-neutral-700">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-brand-accent)]">
              <span className="sr-only">{copy.planCard.includedSr}</span>
            </span>
            {item}
          </li>
        ))}
      </ul>
      {plan.contactHref ? (
        <p className="mt-auto pt-6 text-sm text-[var(--color-brand-muted)]">
          {copy.planCard.questionsFirst}{" "}
          <a
            href={plan.contactHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4"
          >
            {copy.planCard.bookACall}
          </a>
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Slider — native range input + live numeric readout.
 * ------------------------------------------------------------------ */
function Slider({
  label,
  hint,
  value,
  min,
  max,
  options,
  step = 1,
  valueLabel,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  min?: number;
  max?: number;
  options?: readonly number[];
  step?: number;
  valueLabel?: string;
  onChange: (value: number) => void;
}) {
  const optionIndex = options?.indexOf(value) ?? -1;
  const sliderValue = options ? Math.max(0, optionIndex) : value;
  const sliderMin = options ? 0 : (min ?? 0);
  const sliderMax = options ? options.length - 1 : (max ?? 0);

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label className="text-sm font-medium text-neutral-800">{label}</label>
        <span className="text-sm font-semibold tabular-nums text-neutral-950">
          {valueLabel ?? value.toLocaleString()}
        </span>
      </div>
      {hint ? (
        <p className="mt-0.5 text-xs text-[var(--color-brand-muted)]">{hint}</p>
      ) : null}
      <input
        type="range"
        min={sliderMin}
        max={sliderMax}
        step={options ? 1 : step}
        value={sliderValue}
        onChange={(e) => {
          const next = Number(e.target.value);
          onChange(options?.[next] ?? next);
        }}
        aria-label={label}
        aria-valuetext={valueLabel}
        className="mt-2 h-1 w-full cursor-pointer appearance-none rounded-full bg-[var(--color-border-subtle)] accent-[var(--color-brand-accent)]"
      />
    </div>
  );
}
