import { createFileRoute } from "@tanstack/react-router";
import { ReportsListPage } from "@/client/features/reports/ReportsListPage";
import { pageHeadKey } from "@/client/lib/pageHead";

export const Route = createFileRoute("/_app/p/$projectId/reports/")({
  head: () => pageHeadKey("pageTitle.reports"),
  component: ReportsRoute,
});

function ReportsRoute() {
  const { projectId } = Route.useParams();
  return <ReportsListPage key={projectId} projectId={projectId} />;
}
