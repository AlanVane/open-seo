import { useMemo, type ReactElement } from "react";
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
import {
  LOCATION_OPTIONS,
  localizedCountryLabel,
} from "@/shared/keyword-locations";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import type { Locale } from "@/shared/i18n";

type LocationOption = (typeof LOCATION_OPTIONS)[number];
type LocationGroup = { value: string; items: LocationOption[] };

type Props = {
  value: number;
  onChange: (locationCode: number) => void;
};

// The ten countries with the most projects.
const POPULAR_LOCATION_CODES = new Set([
  2036, 2076, 2124, 2250, 2276, 2356, 2528, 2724, 2826, 2840,
]);

function matches(
  option: LocationOption,
  query: string,
  locale: Locale,
): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return (
    localizedCountryLabel(option, locale).toLowerCase().includes(needle) ||
    option.label.toLowerCase().includes(needle) ||
    option.shortLabel.toLowerCase().includes(needle)
  );
}

function groupLocationOptions(
  selected: LocationOption | null,
  popularLabel: string,
  allLabel: string,
) {
  const rest = LOCATION_OPTIONS.filter((option) => option !== selected);
  const groups: LocationGroup[] = [
    // The selected country needs no heading: it sits first with its check.
    { value: "", items: selected ? [selected] : [] },
    {
      value: popularLabel,
      items: rest.filter((option) => POPULAR_LOCATION_CODES.has(option.code)),
    },
    {
      value: allLabel,
      items: rest.filter((option) => !POPULAR_LOCATION_CODES.has(option.code)),
    },
  ];
  return groups.filter((group) => group.items.length > 0);
}

/** A compact country picker button, with its search inside the list. */
export function LocationChipSelect({
  value,
  onChange,
  trigger,
}: Props & {
  /** The trigger element. */
  trigger: ReactElement;
}) {
  const t = useT();
  const { locale } = useI18n();
  const selected =
    LOCATION_OPTIONS.find((option) => option.code === value) ?? null;
  const groups = useMemo(
    () =>
      groupLocationOptions(
        selected,
        t("ui.popularCountries"),
        t("ui.allCountries"),
      ),
    [selected, t],
  );
  const label = selected
    ? localizedCountryLabel(selected, locale)
    : t("ui.selectCountry");

  return (
    <Combobox
      items={groups}
      value={selected}
      itemToStringLabel={(option: LocationOption) =>
        localizedCountryLabel(option, locale)
      }
      autoHighlight
      filter={(option, query) => matches(option, query, locale)}
      onValueChange={(option: LocationOption | null) => {
        if (option) onChange(option.code);
      }}
    >
      <ComboboxTrigger
        aria-label={t("ui.countryAria", { country: label })}
        render={trigger}
      >
        <CountryFlag locationCode={value} />
        <span className="truncate">{label}</span>
      </ComboboxTrigger>
      <ComboboxContent className="w-64">
        <ComboboxInput
          showTrigger={false}
          placeholder={t("ui.search")}
          aria-label={t("ui.searchCountries")}
        >
          <InputGroupAddon>
            <MagnifyingGlassIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxEmpty>{t("ui.noCountries")}</ComboboxEmpty>
        <ComboboxList>
          {(group: LocationGroup) => (
            <ComboboxGroup key={group.value} items={group.items}>
              {group.value ? (
                <ComboboxLabel>{group.value}</ComboboxLabel>
              ) : null}
              <ComboboxCollection>
                {(option: LocationOption) => (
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
