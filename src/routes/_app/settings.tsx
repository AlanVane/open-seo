import { useReadOnly } from "@/client/features/team/readOnly";
import { CaretRightIcon } from "@phosphor-icons/react";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { usesBetterAuthClient } from "@/lib/auth-mode";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";
import {
  NavSeg,
  navLinkActive,
  WorkspacePage,
} from "@/client/features/settings/optic/layout";

export const Route = createFileRoute("/_app/settings")({
  head: () => pageHeadKey("pageTitle.settings"),
  component: SettingsLayout,
});

// Account-level settings, tabbed like project settings. Personal = the
// signed-in user (theme, API keys, analytics); Organization = the active org
// (team). Billing keeps its own page — it's linked from paywalls all over.
function SettingsLayout() {
  const t = useT();
  // Access / no-auth self-host has no memberships — the organization tab
  // would 404.
  const readOnly = useReadOnly();
  const hasOrganization = usesBetterAuthClient();

  return (
    <WorkspacePage
      title={t("settings.title")}
      actions={
        !readOnly && (
          <Link className="o-ws-link" to="/ai">
            {t("nav.agentSetup")}
            <CaretRightIcon aria-hidden />
          </Link>
        )
      }
      nav={
        hasOrganization && !readOnly ? (
          <NavSeg label={t("settings.sections")}>
            <Link
              to="/settings"
              activeOptions={{ exact: true }}
              activeProps={navLinkActive}
            >
              {t("settings.personal")}
            </Link>
            <Link to="/settings/organization" activeProps={navLinkActive}>
              {t("settings.organization")}
            </Link>
          </NavSeg>
        ) : null
      }
    >
      <Outlet />
    </WorkspacePage>
  );
}
