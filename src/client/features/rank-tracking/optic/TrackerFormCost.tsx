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
import { estimateRankCheckCredits } from "@/shared/rank-tracking";
import type { ProjectMarket } from "@/client/features/projects/types";
import type { RankTrackingConfig } from "@/types/schemas/rank-tracking";
import { localScheduleTimeFrom, randomScheduleDate } from "../scheduleTime";
import { marketLabel, plural } from "./positions";
import { FieldRow, type FormValues } from "./TrackerFormFields";
import { useI18n, useT } from "@/client/i18n/I18nProvider";

function formatUsd(amount: number) {
  return amount < 0.01 ? amount.toFixed(4) : amount.toFixed(2);
}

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
    locationName: existingConfig?.locationName ?? undefined,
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
    serpDepth: existingConfig?.serpDepth ?? sourceConfig?.serpDepth ?? 40,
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
        <small>{t("rank.form.copyHelp")}</small>
      </span>
    </div>
  );
}

export function CostEstimate({
  devices,
  serpDepth,
  schedule,
  keywordCount,
}: Pick<FormValues, "devices" | "serpDepth" | "schedule"> & {
  keywordCount?: number;
}) {
  const t = useT();
  const { costUsd: perKeyword } = estimateRankCheckCredits(
    ["plain keyword"],
    devices,
    serpDepth,
  );
  const checksPerMonth =
    schedule === "daily" ? 30 : schedule === "weekly" ? 4 : 1;
  const copiedCost =
    keywordCount && keywordCount > 0
      ? estimateRankCheckCredits(
          Array<string>(keywordCount).fill("plain keyword"),
          devices,
          serpDepth,
        ).costUsd
      : null;
  return (
    <dl className="rt-cost rt-cost-form">
      {copiedCost !== null && keywordCount ? (
        <div>
          <dt>
            {t("rank.form.cost.keywordsEachCheck", {
              count: plural(keywordCount, "keyword"),
            })}
          </dt>
          <dd>
            {t("rank.form.cost.upTo", {
              cost: `$${formatUsd(copiedCost)}`,
            })}
          </dd>
        </div>
      ) : (
        <div>
          <dt>{t("rank.form.cost.eachKeyword")}</dt>
          <dd>
            {t("rank.form.cost.upTo", {
              cost: `$${perKeyword.toFixed(4)}`,
            })}
          </dd>
        </div>
      )}
      {schedule !== "manual" ? (
        <div>
          <dt>
            {copiedCost !== null && keywordCount
              ? t("rank.form.cost.keywordsMonth", {
                  count: plural(keywordCount, "keyword"),
                })
              : t("rank.form.cost.fiftyMonth")}
          </dt>
          <dd>
            {t("rank.form.cost.upTo", {
              cost: `$${formatUsd(
                (copiedCost ?? perKeyword * 50) * checksPerMonth,
              )}`,
            })}
          </dd>
        </div>
      ) : null}
      <p>{t("rank.duration")}</p>
    </dl>
  );
}
