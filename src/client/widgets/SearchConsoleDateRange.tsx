import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/client/components/ui/select";

enum DateRange {
  Custom = "custom",
  Last7Days = "last_7_days",
  Last28Days = "last_28_days",
  Last3Months = "last_3_months",
  Last6Months = "last_6_months",
  Last12Months = "last_12_months",
  Last16Months = "last_16_months",
}

const LABELS: Record<DateRange, MessageKey> = {
  [DateRange.Custom]: "ui.customRange",
  [DateRange.Last7Days]: "ui.last7Days",
  [DateRange.Last28Days]: "ui.last28Days",
  [DateRange.Last3Months]: "ui.last3Months",
  [DateRange.Last6Months]: "ui.last6Months",
  [DateRange.Last12Months]: "ui.last12Months",
  [DateRange.Last16Months]: "ui.last16Months",
};

export function SearchConsoleDateRange({
  input,
  disabled,
  onChange,
}: {
  input: Record<string, unknown>;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const t = useT();
  return (
    <Select
      items={Object.fromEntries(
        Object.entries(LABELS).map(([value, key]) => [value, t(key)]),
      )}
      value={
        input.startDate && input.endDate
          ? DateRange.Custom
          : typeof input.dateRange === "string"
            ? input.dateRange
            : DateRange.Last28Days
      }
      disabled={disabled}
      onValueChange={(value) => {
        if (value != null) onChange(value);
      }}
    >
      <SelectTrigger
        aria-label={t("ui.dateRange")}
        className="w-44 bg-card pr-3"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {Object.values(DateRange).map((value) => (
          <SelectItem
            key={value}
            value={value}
            disabled={value === DateRange.Custom}
          >
            {t(LABELS[value])}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
