import type { ReactNode } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { Seg } from "@/client/components/optic";
import {
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/client/components/ui/dropdown-menu";
import { type ThemePreference, useThemePreference } from "@/client/lib/theme";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

const THEME_OPTIONS: {
  value: ThemePreference;
  labelKey: MessageKey;
  icon: ReactNode;
}[] = [
  {
    value: "system",
    labelKey: "settings.themeSystem",
    icon: <MonitorIcon />,
  },
  { value: "light", labelKey: "settings.themeLight", icon: <SunIcon /> },
  { value: "dark", labelKey: "settings.themeDark", icon: <MoonIcon /> },
];

/** System / Light / Dark segmented radio for the account menu. */
export function ThemePreferenceRadio() {
  const { themePreference, setThemePreference } = useThemePreference();
  const t = useT();

  return (
    <Seg
      size="sm"
      label={t("settings.theme")}
      value={themePreference}
      onChange={setThemePreference}
      options={THEME_OPTIONS.map(({ value, labelKey, icon }) => ({
        value,
        label: (
          <span
            title={t(labelKey)}
            className="flex items-center [&_svg]:size-4"
          >
            {icon}
            <span className="sr-only">{t(labelKey)}</span>
          </span>
        ),
      }))}
    />
  );
}

export function ThemePreferenceDropdownItems() {
  const { themePreference, setThemePreference } = useThemePreference();
  const t = useT();

  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel>{t("settings.theme")}</DropdownMenuLabel>
      <DropdownMenuRadioGroup
        value={themePreference}
        onValueChange={(value) => {
          const option = THEME_OPTIONS.find((item) => item.value === value);
          if (option) setThemePreference(option.value);
        }}
      >
        {THEME_OPTIONS.map(({ value, labelKey, icon }) => (
          <DropdownMenuRadioItem key={value} value={value}>
            {icon} {t(labelKey)}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  );
}
