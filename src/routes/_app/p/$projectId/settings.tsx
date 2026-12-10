import { createFileRoute, Outlet } from "@tanstack/react-router";
import { ProjectPage } from "@/client/features/projects/ProjectPage";
import { SettingsTabs } from "@/client/features/projects/SettingsTabs";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

export const Route = createFileRoute("/_app/p/$projectId/settings")({
  head: () => pageHeadKey("pageTitle.projectSettings"),
  component: ProjectSettingsLayout,
});

function ProjectSettingsLayout() {
  const t = useT();
  const { projectId } = Route.useParams();

  return (
    <ProjectPage
      projectId={projectId}
      title={t("settings.title")}
      nav={<SettingsTabs projectId={projectId} />}
    >
      <Outlet />
    </ProjectPage>
  );
}
