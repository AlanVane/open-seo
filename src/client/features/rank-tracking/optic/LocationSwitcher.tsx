import { useNavigate } from "@tanstack/react-router";
import { useT } from "@/client/i18n/I18nProvider";
import { CaretDownIcon, CheckIcon, PlusIcon } from "@phosphor-icons/react";
import { CountryFlag } from "@/client/components/CountryFlag";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/client/components/ui/dropdown-menu";
import {
  localizedLanguageLabel,
  SERP_LANGUAGE_OPTIONS,
} from "@/shared/keyword-locations";
import { getClientLocale } from "@/client/i18n/getClientT";
import type { RankTrackingConfig } from "@/types/schemas/rank-tracking";
import type { RankTrackingDetailSearch } from "@/types/schemas/rank-tracking-search";
import { marketLabel } from "./positions";

function languageLabel(code: string) {
  const option = SERP_LANGUAGE_OPTIONS.find((entry) => entry.code === code);
  return option ? localizedLanguageLabel(option, getClientLocale()) : code;
}

export function LocationSwitcher({
  config,
  activeConfigs,
  projectId,
  search,
  onAddLocation,
}: {
  config: RankTrackingConfig;
  activeConfigs: RankTrackingConfig[];
  projectId: string;
  search: RankTrackingDetailSearch;
  onAddLocation?: () => void;
}) {
  const t = useT();
  const navigate = useNavigate();
  const domainLocations = activeConfigs.filter(
    (other) => other.domain === config.domain,
  );
  const needsLanguage = (target: RankTrackingConfig) =>
    domainLocations.some(
      (other) =>
        other.locationCode === target.locationCode &&
        other.locationName === target.locationName &&
        other.languageCode !== target.languageCode,
    );
  const currentLocationLabel = needsLanguage(config)
    ? `${marketLabel(config)} · ${languageLabel(config.languageCode)}`
    : marketLabel(config);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type="button"
            className="o-btn o-btn-quiet rt-loc-btn"
            title={config.locationName ?? marketLabel(config)}
            aria-label={`Location: ${currentLocationLabel}. Switch or add location`}
          />
        }
      >
        <CountryFlag locationCode={config.locationCode} className="o-flag" />
        <span className="rt-loc-text">{currentLocationLabel}</span>
        <CaretDownIcon aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={6}
        className="o-area-rank-tracking w-72 p-1.5"
      >
        {domainLocations.map((other) => {
          const subtitleParts: string[] = [];
          if (!other.locationName)
            subtitleParts.push(t("rank.location.wholeCountry"));
          if (needsLanguage(other)) {
            subtitleParts.push(languageLabel(other.languageCode));
          }
          return (
            <DropdownMenuItem
              key={other.id}
              onClick={() => {
                if (other.id === config.id) return;
                void navigate({
                  to: "/p/$projectId/rank-tracking/$configId",
                  params: { projectId, configId: other.id },
                  search: {
                    view: search.view,
                    compare: search.compare,
                    device:
                      other.devices === "both" ? search.device : undefined,
                  },
                });
              }}
            >
              <CountryFlag
                locationCode={other.locationCode}
                className="o-flag shrink-0"
              />
              <span className="rt-switch-item">
                <span>{marketLabel(other)}</span>
                {subtitleParts.length > 0 ? (
                  <small>{subtitleParts.join(" · ")}</small>
                ) : null}
              </span>
              {other.id === config.id ? (
                <CheckIcon aria-hidden className="ml-auto" />
              ) : null}
            </DropdownMenuItem>
          );
        })}
        {onAddLocation && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="rt-loc-add" onClick={onAddLocation}>
              <PlusIcon aria-hidden />
              {t("rank.form.addLocation")}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
