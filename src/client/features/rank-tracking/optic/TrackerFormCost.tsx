import { DEFAULT_TRACKER_DEPTH } from "@/shared/rank-tracking";
import { useQuery } from "@tanstack/react-query";
import { previewRankCheckCost } from "@/serverFunctions/rank-tracking";
import { CountryFlag } from "@/client/components/CountryFlag";
import { Checkbox } from "@/client/components/optic";
import { parseDbTimestamp } from "@/client/lib/db-timestamp";
import {
  isSupportedLocationCode,
  LOCATION_OPTIONS,
  localizedCountryLabel,
  localizedLanguageLabel,
  SERP_LANGUAGE_OPTIONS,
} from "@/shared/keyword-locations";
import {
  estimateRankCheckCredits,
  formatRankCheckCost,
  scheduledChecksPerMonth,
} from "@/shared/rank-tracking";
import type { ProjectMarket } from "@/client/features/projects/types";
import type { RankTrackingConfig } from "@/types/schemas/rank-tracking";
import { localScheduleTimeFrom, randomScheduleDate } from "../scheduleTime";
import { marketLabel, plural } from "./positions";
import { FieldRow, type FormValues } from "./TrackerFormFields";
import { useI18n, useT } from "@/client/i18n/I18nProvider";

export function buildTrackerFormDefaults({
  existingConfig,
  sourceConfig,
  initialMarket,
}: {
  existingConfig?: RankTrackingConfig | null;
  sourceConfig: RankTrackingConfig | null;
  initialMarket: ProjectMarket;
}): FormValues {
  const isAddLocation = !existingConfig && !!sourceConfig;
  const sourceLocationCode =
    sourceConfig && isSupportedLocationCode(sourceConfig.locationCode)
      ? sourceConfig.locationCode
      : 2840;
  return {
    domain: existingConfig?.domain ?? sourceConfig?.domain ?? "",
    locationCode:
      existingConfig?.locationCode ??
      (isAddLocation ? sourceLocationCode : initialMarket.locationCode),
    languageCode:
      existingConfig?.languageCode ??
      sourceConfig?.languageCode ??
      initialMarket.languageCode,
    targetingMode: isAddLocation
      ? "local"
      : existingConfig?.locationName
        ? "local"
        : "national",
    locationNames: existingConfig?.locationName
      ? [existingConfig.locationName]
      : [],
    devices: existingConfig?.devices ?? sourceConfig?.devices ?? "mobile",
    schedule:
      existingConfig?.scheduleInterval ??
      sourceConfig?.scheduleInterval ??
      "weekly",
    // Shown and edited in the browser's timezone; the server converts it to UTC.
    scheduleTime: localScheduleTimeFrom(
      existingConfig?.nextCheckAt
        ? parseDbTimestamp(existingConfig.nextCheckAt)
        : randomScheduleDate(),
    ),
    serpDepth:
      existingConfig?.serpDepth ??
      sourceConfig?.serpDepth ??
      DEFAULT_TRACKER_DEPTH,
  };
}

export function LockedMarketRow({
  config,
  onAddLocation,
}: {
  config: RankTrackingConfig;
  onAddLocation?: () => void;
}) {
  const t = useT();
  const { locale } = useI18n();
  const countryOption = LOCATION_OPTIONS.find(
    (option) => option.code === config.locationCode,
  );
  const languageOption = SERP_LANGUAGE_OPTIONS.find(
    (option) => option.code === config.languageCode,
  );
  const country = countryOption
    ? localizedCountryLabel(countryOption, locale)
    : String(config.locationCode);
  const language = languageOption
    ? localizedLanguageLabel(languageOption, locale)
    : config.languageCode;
  const searchArea = config.locationName
    ? marketLabel(config)
    : t("rank.form.cost.wholeCountry");

  return (
    <FieldRow
      label={t("rank.form.cost.locationLanguage")}
      hint={
        onAddLocation ? (
          <>
            <button type="button" className="rt-link" onClick={onAddLocation}>
              {t("rank.form.cost.addLocation")}
            </button>{" "}
            {t("rank.form.cost.addLocationSuffix")}
          </>
        ) : undefined
      }
    >
      <dl className="rt-cost rt-locked-market">
        <div>
          <dt>{t("rank.form.cost.country")}</dt>
          <dd className="rt-locked-country">
            <CountryFlag
              locationCode={config.locationCode}
              className="o-flag"
            />
            {country}
          </dd>
        </div>
        <div>
          <dt>{t("rank.form.cost.language")}</dt>
          <dd>{language}</dd>
        </div>
        <div>
          <dt>{t("rank.form.cost.whereSearch")}</dt>
          <dd title={config.locationName ?? undefined}>{searchArea}</dd>
        </div>
      </dl>
    </FieldRow>
  );
}

export function CopyKeywordsRow({
  sourceConfig,
  keywordCount,
  checked,
  onChange,
}: {
  sourceConfig: RankTrackingConfig;
  keywordCount: number;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const t = useT();
  const label = t("rank.form.copyLabel", {
    count: plural(keywordCount, "keyword"),
    market: marketLabel(sourceConfig),
  });
  return (
    <div className="rt-check-row" onClick={() => onChange(!checked)}>
      <Checkbox label={label} checked={checked} onChange={onChange} />
      <span>
        <b>{label}</b>
        <small>Keep pins and get local search volumes for each location.</small>
      </span>
    </div>
  );
}

export function CostEstimate({
  schedule,
  knownCount,
  locationCount,
  ...input
}: Pick<FormValues, "devices" | "serpDepth" | "schedule" | "locationCode"> & {
  projectId: string;
  configId?: string;
  knownCount: number;
  locationCount: number;
}) {
  const t = useT();
  const { data, isError, isPaused } = useQuery({
    queryKey: ["rankTrackingCostPreview", input, knownCount],
    queryFn: () => previewRankCheckCost({ data: input }),
    retry: false,
  });
  const count = data?.keywordCount ?? knownCount;
  const monthlyCount = count || 50;
  function displayCost(usd: number | undefined, keywords: number, checks = 1) {
    if (!isError && !isPaused) {
      return usd == null
        ? t("rank.form.cost.estimating")
        : t("rank.form.cost.upTo", {
            cost: formatRankCheckCost(usd * checks * locationCount),
          });
    }
    // A cached preview or a plain-keyword example is only an approximation.
    const approx =
      usd ??
      estimateRankCheckCredits(
        Array<string>(keywords).fill(""),
        input.devices,
        input.serpDepth,
      ).costUsd;
    return t("rank.form.cost.approx", {
      cost: formatRankCheckCost(approx * checks * locationCount),
    });
  }
  return (
    <dl className="rt-cost rt-cost-form">
      {locationCount > 1 ? (
        <p>Estimated total for {locationCount} locations</p>
      ) : null}
      <div>
        <dt>
          {count
            ? t("rank.form.cost.keywordsEachCheck", {
                count,
                noun: t(
                  count === 1
                    ? "rank.noun.keyword.one"
                    : "rank.noun.keyword.many",
                ),
              })
            : t("rank.form.cost.eachKeyword")}
        </dt>
        <dd>{displayCost(data?.perCheck, count || 1)}</dd>
      </div>
      {schedule !== "manual" ? (
        <div>
          <dt>
            {t("rank.form.cost.keywordsMonth", {
              count: monthlyCount,
              noun: t(
                monthlyCount === 1
                  ? "rank.noun.keyword.one"
                  : "rank.noun.keyword.many",
              ),
            })}
          </dt>
          <dd>
            {displayCost(
              data?.perScheduledCheck,
              monthlyCount,
              scheduledChecksPerMonth(schedule),
            )}
          </dd>
        </div>
      ) : null}
      <p>{t("rank.duration")}</p>
    </dl>
  );
}
