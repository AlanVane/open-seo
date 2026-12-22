import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { CaretRightIcon } from "@phosphor-icons/react";
import { WorkspacePage } from "@/client/features/settings/optic/layout";
import { useT } from "@/client/i18n/I18nProvider";
import { ProjectCrumb } from "./ProjectCrumb";
import { projectsQueryOptions } from "./projectQueries";
import { SettingsTabs } from "./SettingsTabs";

export function ProjectSettingsPage({
  projectId,
  dock,
  children,
}: {
  projectId: string;
  dock?: ReactNode;
  children: ReactNode;
}) {
  const t = useT();
  const projectsQuery = useQuery(projectsQueryOptions());
  const project = projectsQuery.data?.find((entry) => entry.id === projectId);

  return (
    <WorkspacePage
      title={t("settings.title")}
      nav={<SettingsTabs projectId={projectId} />}
      dock={dock}
      parent={
        <>
          <Link className="o-crumb-link" to="/projects">
            {t("projects.title")}
          </Link>
          <CaretRightIcon aria-hidden />
          {project ? (
            <ProjectCrumb project={project} />
          ) : (
            <span className="o-ghost" style={{ width: 72, height: 10 }} />
          )}
        </>
      }
    >
      {children}
    </WorkspacePage>
  );
}
