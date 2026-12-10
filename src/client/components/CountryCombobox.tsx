import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/client/components/ui/combobox";
import {
  LOCATION_OPTIONS,
  localizedCountryLabel,
} from "@/shared/keyword-locations";
import { useI18n, useT } from "@/client/i18n/I18nProvider";
import type { Locale } from "@/shared/i18n";

type LocationOption = (typeof LOCATION_OPTIONS)[number];

// Matches the localized name or its ISO code, so the picker works in either
// language.
function matchesCountry(option: LocationOption, query: string, locale: Locale) {
  const needle = query.trim().toLowerCase();
  const label = localizedCountryLabel(option, locale).toLowerCase();
  return (
    label.startsWith(needle) ||
    label.split(/[\s-]+/).some((word) => word.startsWith(needle)) ||
    option.label.toLowerCase().includes(needle) ||
    option.shortLabel.toLowerCase().startsWith(needle)
  );
}

/** A searchable country picker. `value` is a DataForSEO location code. */
export function CountryCombobox({
  id,
  value,
  onChange,
  options = LOCATION_OPTIONS,
}: {
  id?: string;
  value: number;
  onChange: (locationCode: number) => void;
  /** Defaults to the full country list. */
  options?: readonly LocationOption[];
}) {
  const t = useT();
  const { locale } = useI18n();
  const country = options.find((option) => option.code === value) ?? null;

  return (
    <Combobox
      items={options}
      value={country}
      itemToStringLabel={(option) => localizedCountryLabel(option, locale)}
      autoHighlight
      filter={(option, query) => matchesCountry(option, query, locale)}
      onValueChange={(option) => {
        if (option) onChange(option.code);
      }}
    >
      <ComboboxInput
        id={id}
        className="w-full"
        placeholder={t("ui.searchCountries")}
      />
      <ComboboxContent>
        <ComboboxEmpty>{t("ui.noCountries")}</ComboboxEmpty>
        <ComboboxList>
          {(option: LocationOption) => (
            <ComboboxItem key={option.code} value={option}>
              {localizedCountryLabel(option, locale)}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
