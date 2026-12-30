import { useReadOnly } from "@/client/features/team/readOnly";
import { Tool } from "@/client/navigation/items";
import { ToolPageHead } from "@/client/navigation/ToolPageHead";
import { createFileRoute, Outlet, useMatch } from "@tanstack/react-router";
import { GateHeadProvider } from "@/client/features/projects/GateFrame";
import { AiResearchSetupGate } from "@/client/features/ai-visibility/AiResearchSetupGate";
import {
  aiResearchSetupQueryOptions,
  aiTrackerQueryOptions,
} from "@/client/features/ai-visibility/shared";
import { ProjectWebsiteGate } from "@/client/features/projects/ProjectWebsiteGate";
import { queryClient } from "@/client/tanstack-db/queryClient";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

export const Route = createFileRoute("/_app/p/$projectId/ai-visibility")({
  head: () => pageHeadKey("pageTitle.promptTracking"),
  // The setup gate below mounts only after the website gate, and each page
  // here only after setup. Start setup and the tracker every page reads
  // together on link intent and on a full load, without holding up navigation.
  loader: ({ params }) => {
    void queryClient.prefetchQuery(
      aiResearchSetupQueryOptions(params.projectId),
    );
    void queryClient.prefetchQuery(aiTrackerQueryOptions(params.projectId));
  },
  component: AiVisibilityLayout,
});

function AiVisibilityLayout() {
  const readOnly = useReadOnly();
  const { projectId } = Route.useParams();
  const research = useMatch({
    from: "/_app/p/$projectId/ai-visibility/research",
    shouldThrow: false,
    select: () => true,
  });
  const t = useT();
  // The setup screens keep the title of the page they stand in for.
  const gateHead = (
    <ToolPageHead
      tool={Tool.AiVisibility}
      description={research ? t("aiRes.description") : t("aiVis.description")}
    />
  );
  return (
    // Each page owns its scroll (Optic's PageFrame); the gates' own screens
    // get the page's gutter from the area stylesheet.
    <div className="o-area-ai-visibility" key={projectId}>
      {readOnly ? (
        <Outlet />
      ) : (
        <GateHeadProvider value={gateHead}>
          <ProjectWebsiteGate projectId={projectId}>
            <AiResearchSetupGate
              projectId={projectId}
              intro={
                research
                  ? {
                      title: t("aiRes.setupTitle"),
                      body: t("aiRes.setupBody"),
                    }
                  : undefined
              }
            >
              <Outlet />
            </AiResearchSetupGate>
          </ProjectWebsiteGate>
        </GateHeadProvider>
      )}
    </div>
  );
}
