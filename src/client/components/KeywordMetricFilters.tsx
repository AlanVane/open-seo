import { useMemo } from "react";
import { useT } from "@/client/i18n/I18nProvider";
import { fmtCompact, RangeFilter } from "@/client/components/optic";
import { cpcRangeFormat, fromUsd, type Money } from "@/client/lib/money";
import type { KeywordResearchRow } from "@/types/keywords";

const VOLUME_STOPS = [
  0, 10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000,
];
const CPC_STOPS = [0, 0.25, 0.5, 1, 2, 3, 5, 8, 12, 20, 35, 50];
const KD_STOPS = Array.from({ length: 21 }, (_, index) => index * 5);

type MetricValues = {
  minKd: string;
  maxKd: string;
  minCpc: string;
  maxCpc: string;
};

export function KeywordMetricFilters({
  rows,
  money,
  volume,
  values,
  onChange,
}: {
  rows: Pick<
    KeywordResearchRow,
    "searchVolume" | "keywordDifficulty" | "cpc"
  >[];
  money: Money;
  // Rank Tracking uses minVolume/maxVolume in links. Other pages use minVol/maxVol.
  volume: {
    min: string;
    max: string;
    onChange: (min: string, max: string) => void;
  };
  values: MetricValues;
  onChange: (patch: Partial<MetricValues>) => void;
}) {
  const t = useT();
  // Editing a draft changes the selection, not the underlying distributions.
  const data = useMemo(
    () => ({
      volume: rows.map((row) => row.searchVolume),
      difficulty: rows.map((row) => row.keywordDifficulty),
      cpc: rows.map((row) =>
        row.cpc == null ? null : fromUsd(row.cpc, money),
      ),
    }),
    [rows, money],
  );

  return (
    <>
      <RangeFilter
        title={t("sharedExtra.searchVolume")}
        stops={VOLUME_STOPS}
        openEnded
        data={data.volume}
        {...volume}
        format={fmtCompact}
        presets={[
          { label: t("sharedExtra.preset.under1k"), min: "", max: "999" },
          { label: t("sharedExtra.preset.100plus"), min: "100", max: "" },
          { label: t("sharedExtra.preset.1kplus"), min: "1000", max: "" },
          { label: t("sharedExtra.preset.10kplus"), min: "10000", max: "" },
        ]}
      />
      <RangeFilter
        title={t("sharedExtra.keywordDifficulty")}
        stops={KD_STOPS}
        data={data.difficulty}
        min={values.minKd}
        max={values.maxKd}
        onChange={(minKd, maxKd) => onChange({ minKd, maxKd })}
        format={String}
        presets={[
          { label: t("sharedExtra.difficulty.easy"), min: "", max: "29" },
          { label: t("sharedExtra.difficulty.medium"), min: "30", max: "49" },
          { label: t("sharedExtra.difficulty.hard"), min: "50", max: "69" },
          {
            label: t("sharedExtra.difficulty.veryHard"),
            min: "70",
            max: "",
          },
        ]}
      />
      <RangeFilter
        title={t("sharedExtra.costPerClick")}
        {...cpcRangeFormat(money)}
        stops={CPC_STOPS}
        openEnded
        step="0.01"
        data={data.cpc}
        min={values.minCpc}
        max={values.maxCpc}
        onChange={(minCpc, maxCpc) => onChange({ minCpc, maxCpc })}
      />
    </>
  );
}
