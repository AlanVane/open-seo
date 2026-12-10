import { Link } from "@tanstack/react-router";
import { NavSeg, navLinkActive } from "@/client/features/settings/optic/layout";
import { useT } from "@/client/i18n/I18nProvider";

export function SettingsTabs({ projectId }: { projectId: string }) {
  const t = useT();
  return (
    <NavSeg label={t("proj.settingsSections")}>
      <Link
        to="/p/$projectId/settings"
        params={{ projectId }}
        activeOptions={{ exact: true }}
        activeProps={navLinkActive}
      >
        General
      </Link>
      <Link
        to="/p/$projectId/settings/integrations"
        params={{ projectId }}
        activeProps={navLinkActive}
      >
        Integrations
      </Link>
    </NavSeg>
  );
}
