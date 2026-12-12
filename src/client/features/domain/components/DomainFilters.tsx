import { useState, type KeyboardEvent } from "react";
import {
  WarningIcon,
  FunnelSimpleIcon,
  MinusIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import { FilterChip, fmtInt, rangeText } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

type FilterValues = Record<string, string>;
type Key<T extends FilterValues> = Extract<keyof T, string>;

export type TextFilter<T extends FilterValues> = {
  key: Key<T>;
  /** Also the chip's name: "Includes", "Excludes". */
  chip: MessageKey;
  label: MessageKey;
  placeholder: MessageKey;
  exclude?: boolean;
};

export type RangeFilterDef<T extends FilterValues> = {
  title: MessageKey;
  /** Shorter name for the chip. */
  chip: MessageKey;
  min: Key<T>;
  max: Key<T>;
  format: (value: number) => string;
  unit?: string;
  presets: {
    label: MessageKey;
    /** Filled into the label, e.g. the currency symbol. */
    params?: Record<string, string | number>;
    min: string;
    max: string;
  }[];
};

type Props<T extends FilterValues> = {
  /** The filters this table was asked for (URL, else saved defaults). */
  values: T;
  /** They exceed this scope's budget, so the table ignores them. */
  overBudget: boolean;
  fields: readonly Key<T>[];
  text: readonly TextFilter<T>[];
  ranges: readonly RangeFilterDef<T>[];
  countConditions: (values: T) => number;
  maxConditions: number;
  onApply: (values: T) => void;
  onClear: () => void;
};

function clean(value: string) {
  return value.replace(/[^\d.]/g, "");
}

/**
 * Applied filters as chips, and the Filters button that opens the sheet.
 * These filters run on the server, one paid request per change, so the sheet
 * edits a draft and only Apply sends it. Closing the sheet drops the draft.
 */
export function DomainFilters<T extends FilterValues>({
  values,
  overBudget,
  fields,
  text,
  ranges,
  countConditions,
  maxConditions,
  onApply,
  onClear,
}: Props<T>) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<T>(values);
  const applied = overBudget ? null : values;

  const openSheet = () => {
    setDraft(values);
    // Bring the table up under the search bar first, so the sheet opens below
    // its button with the table in view.
    document
      .querySelector(".o-area-domain .o-results")
      ?.scrollIntoView({ block: "start", behavior: "instant" });
    setOpen(true);
  };

  const chips = applied ? chipList(applied, text, ranges, t) : [];

  return (
    <div className="o-filters">
      <Popover
        open={open}
        onOpenChange={(next) => (next ? openSheet() : setOpen(false))}
      >
        <PopoverTrigger
          render={
            <button
              type="button"
              className="o-btn o-btn-quiet o-sm"
              data-filter-trigger
            />
          }
        >
          <FunnelSimpleIcon aria-hidden />
          {t("domain.filters.button")}
          {chips.length > 0 ? (
            <span className="o-sr">
              {t("domain.filters.active", { count: chips.length })}
            </span>
          ) : (
            <span className="o-kbd" aria-hidden>
              F
            </span>
          )}
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={8}
          className="o-area-domain o-filter-pop gap-0"
        >
          <FilterSheet
            draft={draft}
            applied={values}
            fields={fields}
            text={text}
            ranges={ranges}
            countConditions={countConditions}
            maxConditions={maxConditions}
            onChange={(patch) =>
              setDraft((current) => ({ ...current, ...patch }))
            }
            onApply={() => {
              onApply(draft);
              setOpen(false);
            }}
            onClear={() => {
              onClear();
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>
      {chips.map((chip) => (
        <FilterChip
          key={chip.name}
          name={chip.name}
          value={chip.value}
          onEdit={openSheet}
          onRemove={() => {
            const next = { ...values };
            for (const key of chip.keys) Object.assign(next, { [key]: "" });
            onApply(next);
          }}
        />
      ))}
    </div>
  );
}

function chipList<T extends FilterValues>(
  values: T,
  text: readonly TextFilter<T>[],
  ranges: readonly RangeFilterDef<T>[],
  t: ReturnType<typeof useT>,
) {
  const chips: { name: string; value: string; keys: Key<T>[] }[] = [];
  for (const field of text) {
    const value = values[field.key].trim();
    if (value) chips.push({ name: t(field.chip), value, keys: [field.key] });
  }
  for (const range of ranges) {
    const value = rangeText(values[range.min], values[range.max], range.format);
    if (value)
      chips.push({
        name: t(range.chip),
        value,
        keys: [range.min, range.max],
      });
  }
  return chips;
}

function FilterSheet<T extends FilterValues>({
  draft,
  applied,
  fields,
  text,
  ranges,
  countConditions,
  maxConditions,
  onChange,
  onApply,
  onClear,
}: {
  draft: T;
  applied: T;
  fields: readonly Key<T>[];
  text: readonly TextFilter<T>[];
  ranges: readonly RangeFilterDef<T>[];
  countConditions: (values: T) => number;
  maxConditions: number;
  onChange: (patch: Record<string, string>) => void;
  onApply: () => void;
  onClear: () => void;
}) {
  const t = useT();
  const conditions = countConditions(draft);
  const overLimit = conditions > maxConditions;
  // A range is one change however many of its ends moved.
  const differs = (keys: Key<T>[]) =>
    keys.some((key) => draft[key].trim() !== applied[key].trim());
  const unapplied =
    text.filter((field) => differs([field.key])).length +
    ranges.filter((range) => differs([range.min, range.max])).length;
  const anything = fields.some(
    (key) => draft[key].trim() !== "" || applied[key].trim() !== "",
  );
  const canApply = unapplied > 0 && !overLimit;

  const onKeyDown = (event: KeyboardEvent) => {
    // Enter in a field applies; buttons handle their own Enter.
    if (event.key !== "Enter" || event.target instanceof HTMLButtonElement)
      return;
    event.preventDefault();
    if (canApply) onApply();
  };

  return (
    <>
      <div className="o-pop-h">
        <b>{t("domain.filters.refine")}</b>
        <span
          className={overLimit ? "o-dom-budget o-over" : "o-dom-budget"}
          title={t("domain.filters.conditionHint")}
        >
          {t("domain.filters.conditions", {
            count: conditions,
            max: maxConditions,
          })}
        </span>
      </div>
      <div className="o-filter-body" onKeyDown={onKeyDown}>
        <div className="o-fgroup">
          <div className="o-terms">
            {text.map((field) => (
              <label key={field.key}>
                <span>{t(field.label)}</span>
                <span className="o-field">
                  {field.exclude ? (
                    <MinusIcon aria-hidden />
                  ) : (
                    <MagnifyingGlassIcon aria-hidden />
                  )}
                  <input
                    value={draft[field.key]}
                    placeholder={t(field.placeholder)}
                    aria-label={t("domain.filters.containsAria", {
                      label: t(field.label),
                    })}
                    onChange={(event) =>
                      onChange({ [field.key]: event.target.value })
                    }
                  />
                </span>
              </label>
            ))}
          </div>
        </div>
        {ranges.map((range) => (
          <RangeFields
            key={range.title}
            range={range}
            min={draft[range.min]}
            max={draft[range.max]}
            onChange={(min, max) =>
              onChange({ [range.min]: min, [range.max]: max })
            }
          />
        ))}
      </div>
      {overLimit ? (
        <p className="o-notice o-dom-over-note" role="status">
          <WarningIcon aria-hidden />
          <span>
            {t("domain.filters.overLimit", {
              count: conditions,
              max: maxConditions,
            })}
          </span>
        </p>
      ) : null}
      <div className="o-filter-foot">
        <button
          type="button"
          className="o-btn o-btn-quiet o-sm"
          disabled={!anything}
          onClick={onClear}
        >
          {t("domain.filters.clearAll")}
        </button>
        <span className="o-grow" />
        {unapplied > 0 ? (
          <span className="o-dom-unapplied" aria-live="polite">
            {t(
              unapplied === 1
                ? "domain.filters.unappliedOne"
                : "domain.filters.unappliedMany",
              { count: fmtInt(unapplied) },
            )}
          </span>
        ) : null}
        <button
          type="button"
          className="o-btn o-btn-primary o-sm"
          disabled={!canApply}
          onClick={onApply}
        >
          {t("domain.filters.apply")}
        </button>
      </div>
    </>
  );
}

/**
 * A number range typed as min and max, with presets. These tables page on the
 * server, so there's no histogram of the rows to draw (Keyword Research's
 * `RangeFilter` has every row in hand).
 */
function RangeFields<T extends FilterValues>({
  range,
  min,
  max,
  onChange,
}: {
  range: RangeFilterDef<T>;
  min: string;
  max: string;
  onChange: (min: string, max: string) => void;
}) {
  const t = useT();
  const active = min.trim() !== "" || max.trim() !== "";
  const name = t(range.title);
  return (
    <div className="o-fgroup">
      <div className="o-fgroup-h">
        <b>{t(range.title)}</b>
        <span className="o-hint o-tnum">
          {active ? rangeText(min, max, range.format) : t("domain.filters.any")}
        </span>
        {active ? (
          <button type="button" onClick={() => onChange("", "")}>
            {t("domain.filters.clear")}
          </button>
        ) : null}
      </div>
      <div className="o-range-inputs">
        <span className="o-field">
          {range.unit ? <span className="o-unit">{range.unit}</span> : null}
          <input
            inputMode="decimal"
            value={min}
            placeholder={t("domain.filters.min")}
            aria-label={t("domain.filters.minAria", { name })}
            onChange={(event) => onChange(clean(event.target.value), max)}
          />
        </span>
        <span aria-hidden>–</span>
        <span className="o-field">
          {range.unit ? <span className="o-unit">{range.unit}</span> : null}
          <input
            inputMode="decimal"
            value={max}
            placeholder={t("domain.filters.max")}
            aria-label={t("domain.filters.maxAria", { name })}
            onChange={(event) => onChange(min, clean(event.target.value))}
          />
        </span>
      </div>
      <div className="o-presets">
        {range.presets.map((preset) => {
          const on = preset.min === min.trim() && preset.max === max.trim();
          return (
            <button
              key={preset.label}
              type="button"
              className="o-preset"
              aria-pressed={on}
              title={rangeText(preset.min, preset.max, range.format)}
              onClick={() =>
                on ? onChange("", "") : onChange(preset.min, preset.max)
              }
            >
              {t(preset.label, preset.params)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
