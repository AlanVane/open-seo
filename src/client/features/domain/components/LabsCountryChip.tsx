import { useMemo } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { CountryFlag } from "@/client/components/CountryFlag";
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@/client/components/ui/combobox";
import { InputGroupAddon } from "@/client/components/ui/input-group";
import { LABS_LOCATION_OPTIONS } from "@/client/features/keywords/locations";
import { localizedCountryLabel } from "@/shared/keyword-locations";
import type { Locale } from "@/shared/i18n";
import { useI18n, useT } from "@/client/i18n/I18nProvider";

type Option = (typeof LABS_LOCATION_OPTIONS)[number];
type Group = { value: string; items: Option[] };

// The ten countries with the most projects, as in the shared country chip.
const POPULAR = new Set([
  2036, 2076, 2124, 2250, 2276, 2356, 2528, 2724, 2826, 2840,
]);

function matches(option: Option, query: string, locale: Locale) {
  const needle = query.trim().toLowerCase();
  return (
    !needle ||
    localizedCountryLabel(option, locale).toLowerCase().includes(needle) ||
    option.label.toLowerCase().includes(needle) ||
    option.shortLabel.toLowerCase().includes(needle)
  );
}

/**
 * The country for a lookup, as a quiet button in the search bar. Domain data
 * exists only for DataForSEO Labs countries, so the list is that subset; the
 * shared `LocationChipSelect` always lists every country.
 */
export function LabsCountryChip({
  value,
  onChange,
}: {
  value: number;
  onChange: (locationCode: number) => void;
}) {
  const t = useT();
  const { locale } = useI18n();
  const selected =
    LABS_LOCATION_OPTIONS.find((option) => option.code === value) ?? null;
  const groups = useMemo<Group[]>(() => {
    const rest = LABS_LOCATION_OPTIONS.filter((option) => option !== selected);
    return [
      { value: "", items: selected ? [selected] : [] },
      {
        value: t("domain.country.popular"),
        items: rest.filter((o) => POPULAR.has(o.code)),
      },
      {
        value: t("domain.country.all"),
        items: rest.filter((o) => !POPULAR.has(o.code)),
      },
    ].filter((group) => group.items.length > 0);
  }, [selected, t]);
  const label = selected
    ? localizedCountryLabel(selected, locale)
    : t("domain.country.select");

  return (
    <Combobox
      items={groups}
      value={selected}
      itemToStringLabel={(option: Option) =>
        localizedCountryLabel(option, locale)
      }
      autoHighlight
      filter={(option, query) => matches(option, query, locale)}
      onValueChange={(option: Option | null) => {
        if (option) onChange(option.code);
      }}
    >
      <ComboboxTrigger
        aria-label={t("domain.country.aria", { label })}
        render={
          <button type="button" className="o-btn o-btn-quiet o-country" />
        }
      >
        <CountryFlag locationCode={value} />
        <span className="truncate">{label}</span>
      </ComboboxTrigger>
      <ComboboxContent
        className="w-64"
        // The chip sits near the bar's right end: open leftwards, inside it.
        align="end"
        sideOffset={10}
      >
        <ComboboxInput
          showTrigger={false}
          placeholder={t("domain.country.search")}
          aria-label={t("domain.country.searchAria")}
        >
          <InputGroupAddon>
            <MagnifyingGlassIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxEmpty>{t("domain.country.noMatch")}</ComboboxEmpty>
        <ComboboxList>
          {(group: Group) => (
            <ComboboxGroup key={group.value} items={group.items}>
              {group.value ? (
                <ComboboxLabel>{group.value}</ComboboxLabel>
              ) : null}
              <ComboboxCollection>
                {(option: Option) => (
                  <ComboboxItem key={option.code} value={option}>
                    <CountryFlag locationCode={option.code} />
                    {localizedCountryLabel(option, locale)}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
