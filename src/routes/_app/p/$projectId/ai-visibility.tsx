import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import { PageHead } from "@/client/components/optic";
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
  const { projectId } = Route.useParams();
  const research = useLocation({
    select: (location) => location.pathname.endsWith("/research"),
  });
  const t = useT();
  // The setup screens keep the title of the page they stand in for.
  const gateHead = research ? (
    <PageHead
      title={t("aiRes.title")}
      description={t("aiRes.description")}
    />
  ) : (
    <PageHead title={t("aiVis.title")} description={t("aiVis.description")} />
  );
  return (
    // Each page owns its scroll (Optic's PageFrame); the gates' own screens
    // get the page's gutter from the area stylesheet.
    <div className="o-area-ai-visibility" key={projectId}>
      <GateHeadProvider value={gateHead}>
        <ProjectWebsiteGate projectId={projectId}>
          <AiResearchSetupGate
            projectId={projectId}
            intro={
              research
                ? {
                    title: "Find the prompts worth tracking",
                    body: "We’ll research your brand, then suggest the questions people ask AI about your market and the sites the answers cite.",
                  }
                : undefined
            }
          >
            <Outlet />
          </AiResearchSetupGate>
        </ProjectWebsiteGate>
      </GateHeadProvider>
    </div>
  );
}
