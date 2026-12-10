import { useId, useMemo, useState } from "react";
import { sortBy } from "remeda";
import {
  AtIcon,
  CheckIcon,
  CaretDownIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "@phosphor-icons/react";
import { cn } from "cn";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/client/components/ui/combobox";
import type { PromptExplorerSearch } from "@/client/features/ai-search/promptExplorerQuery";
import {
  WEB_SEARCH_COUNTRY_CODES,
  ignoresWebSearchCountry,
  supportsWebSearchCountry,
} from "@/shared/prompt-search-countries";
import {
  formatCountryLabel,
  formatModelLabel,
} from "@/shared/prompt-explorer-labels";
import {
  PROMPT_EXPLORER_MODELS,
  type PromptExplorerModel,
  type WebSearchCountrySelection,
} from "@/types/schemas/ai-search";
import { ModelIcon, ToggleRow } from "./marks";
import { useI18n, useT } from "@/client/i18n/I18nProvider";

/** The search bar's menus: models, brand, and web search options. */

type Form = PromptExplorerSearch;
type Update = <K extends keyof Form>(key: K, value: Form[K]) => void;

type CountryItem = {
  value: WebSearchCountrySelection;
  label: string;
};

function countryItems(locale: string, noCountry: string): CountryItem[] {
  return [
    { value: "default", label: noCountry },
    ...sortBy(
      WEB_SEARCH_COUNTRY_CODES.map((code) => ({
        value: code,
        label: formatCountryLabel(code, locale),
      })),
      (item) => item.label,
    ),
  ];
}

function countryNote(
  model: PromptExplorerModel,
  form: Form,
  blocked: PromptExplorerModel[],
  locale: string,
  t: ReturnType<typeof useT>,
) {
  if (!form.webSearch || form.webSearchCountryCode === "default") return null;
  if (blocked.includes(model))
    return t("aiPrompt.cantSearchFrom", {
      country: formatCountryLabel(form.webSearchCountryCode, locale),
    });
  if (ignoresWebSearchCountry(model)) return t("aiPrompt.withoutCountry");
  return null;
}

export function ModelsMenu({
  form,
  update,
  blocked,
  runnable,
}: {
  form: Form;
  update: Update;
  blocked: PromptExplorerModel[];
  runnable: PromptExplorerModel[];
}) {
  const t = useT();
  const { locale } = useI18n();
  const label =
    runnable.length === 0
      ? t("aiPrompt.noModel")
      : runnable.length === 1
        ? formatModelLabel(runnable[0])
        : runnable.length === PROMPT_EXPLORER_MODELS.length
          ? t("aiPrompt.allModels")
          : t("aiPrompt.modelsCount", { count: runnable.length });
  const toggle = (model: PromptExplorerModel) =>
    update(
      "models",
      form.models.includes(model)
        ? form.models.filter((m) => m !== model)
        : [...form.models, model],
    );

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet pe-chip"
            aria-label={t("aiPrompt.modelsAria", {
              models:
                runnable.map(formatModelLabel).join(", ") || t("aiPrompt.none"),
            })}
          />
        }
      >
        <span className="pe-model-ics" aria-hidden>
          {runnable.map((model) => (
            <ModelIcon key={model} k={model} />
          ))}
        </span>
        <span>{label}</span>
        <CaretDownIcon aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="o-pop pe-pop gap-0"
      >
        <div className="o-pop-h">
          <b>{t("aiPrompt.models")}</b>
        </div>
        <div
          className="o-radio-list"
          role="group"
          aria-label={t("aiPrompt.models")}
        >
          {PROMPT_EXPLORER_MODELS.map((model) => {
            const unavailable = blocked.includes(model);
            const on = form.models.includes(model) && !unavailable;
            // At least one model stays chosen.
            const last = on && runnable.length === 1;
            const note = countryNote(model, form, blocked, locale, t);
            return (
              <button
                key={model}
                type="button"
                role="checkbox"
                className="o-radio pe-model-opt"
                aria-checked={on}
                aria-disabled={last || undefined}
                disabled={unavailable}
                title={last ? t("aiPrompt.keepOneModel") : undefined}
                onClick={() => {
                  if (!last) toggle(model);
                }}
              >
                <span className="pe-model-opt-main">
                  <ModelIcon k={model} />
                  <span>
                    <b>{formatModelLabel(model)}</b>
                    {note ? <small>{note}</small> : null}
                  </span>
                </span>
                <CheckIcon aria-hidden />
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

/**
 * Optional brand to look for in each answer. Empty reads "Brand"; once set, the
 * name shows and a clear button takes the chevron's place.
 */
export function BrandField({
  value,
  onChange,
  suggestions,
}: {
  value: string;
  onChange: (value: string) => void;
  suggestions: string[];
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const id = useId();
  const set = value.trim() !== "";
  const picks = suggestions.filter(
    (name) => name.toLowerCase() !== value.trim().toLowerCase(),
  );
  return (
    <div className="o-market">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              className={cn(
                "o-btn o-btn-quiet pe-chip min-w-0",
                set ? "pe-chip-set" : "pe-chip-empty",
              )}
              aria-label={
                set
                  ? t("aiPrompt.highlightedBrand", { brand: value })
                  : t("aiPrompt.highlightBrand")
              }
            />
          }
        >
          <AtIcon aria-hidden />
          <span className="pe-chip-text">
            {set ? value : t("aiPrompt.brand")}
          </span>
          {set ? null : <CaretDownIcon aria-hidden />}
        </PopoverTrigger>
        <PopoverContent
          align="end"
          sideOffset={10}
          className="o-pop pe-pop gap-0"
        >
          <div className="o-pop-h">
            <b>{t("aiPrompt.highlightBrand")}</b>
            <span>{t("aiPrompt.optional")}</span>
          </div>
          <div className="o-pop-field">
            <label className="o-field" htmlFor={id}>
              <AtIcon aria-hidden />
              <input
                id={id}
                value={value}
                placeholder={t("aiPrompt.brandPlaceholder")}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => onChange(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    setOpen(false);
                  }
                }}
              />
            </label>
          </div>
          {picks.length > 0 ? (
            <div className="o-pop-field">
              <span className="o-pop-label">{t("aiPrompt.suggestions")}</span>
              <div className="pe-picks">
                {picks.map((name, index) => (
                  <button
                    key={name}
                    type="button"
                    className="o-preset"
                    onClick={() => {
                      onChange(name);
                      setOpen(false);
                    }}
                  >
                    {name}
                    {index === 0 && suggestions[0] === name ? (
                      <span className="pe-pick-note">
                        {t("aiPrompt.yours")}
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </PopoverContent>
      </Popover>
      {set ? (
        <button
          type="button"
          className="o-clear"
          aria-label={t("aiPrompt.clearBrand")}
          onClick={() => onChange("")}
        >
          <XIcon aria-hidden />
        </button>
      ) : null}
    </div>
  );
}

/** Web search and its country. They apply to the next ask. */
export function AskOptions({
  form,
  update,
  defaultCountry,
}: {
  form: Form;
  update: Update;
  defaultCountry: WebSearchCountrySelection;
}) {
  const t = useT();
  const { locale } = useI18n();
  const webId = useId();
  const countryId = useId();
  const items = useMemo(
    () => countryItems(locale, t("aiPrompt.noCountry")),
    [locale, t],
  );
  const changed = [
    !form.webSearch,
    form.webSearch && form.webSearchCountryCode !== defaultCountry,
  ].filter(Boolean).length;
  // Countries no chosen model can use are left out, except the current one.
  const availableItems = items.filter(
    (item) =>
      item.value === "default" ||
      item.value === form.webSearchCountryCode ||
      form.models.some((model) => supportsWebSearchCountry(model, item.value)),
  );

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet"
            aria-label={
              changed > 0
                ? t("aiPrompt.optionsChanged", { count: changed })
                : t("aiPrompt.options")
            }
          />
        }
      >
        <SlidersHorizontalIcon aria-hidden />
        <span className="o-lbl">{t("aiPrompt.options")}</span>
        {changed > 0 ? <span className="o-badge">{changed}</span> : null}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={10}
        className="o-pop pe-pop gap-0"
      >
        <div className="o-pop-h">
          <b>{t("aiPrompt.options")}</b>
          <span>{t("aiPrompt.applyNext")}</span>
        </div>
        <ToggleRow
          id={webId}
          label={t("aiPrompt.letSearch")}
          help={t("aiPrompt.letSearchHelp")}
          checked={form.webSearch}
          onChange={(checked) => update("webSearch", checked)}
        />
        <div className="o-pop-sep" />
        <div
          className="o-pop-field"
          data-disabled={form.webSearch ? undefined : ""}
        >
          <label className="o-pop-label" htmlFor={countryId}>
            {t("aiPrompt.searchCountry")}
          </label>
          <Combobox
            items={availableItems}
            value={
              items.find((item) => item.value === form.webSearchCountryCode) ??
              null
            }
            itemToStringLabel={(item) => item.label}
            autoHighlight
            onValueChange={(item) => {
              if (item) update("webSearchCountryCode", item.value);
            }}
            disabled={!form.webSearch}
          >
            <ComboboxInput
              id={countryId}
              placeholder={t("aiPrompt.searchCountries")}
              className="w-full"
            />
            <ComboboxContent>
              <ComboboxEmpty>{t("aiPrompt.noCountryMatch")}</ComboboxEmpty>
              <ComboboxList>
                {(item: CountryItem) => (
                  <ComboboxItem key={item.value} value={item}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          {form.webSearch ? null : (
            <p className="pe-pop-hint">{t("aiPrompt.webSearchOff")}</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
