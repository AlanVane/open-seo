import { createFileRoute } from "@tanstack/react-router";
import { WrappedPage } from "@/client/features/wrapped/WrappedPage";
import { pageHeadKey } from "@/client/lib/pageHead";

export const Route = createFileRoute("/_app/p/$projectId/wrapped")({
  head: () => pageHeadKey("wrapped.title"),
  // Another project's deck starts on its first slide.
  remountDeps: ({ params }) => params.projectId,
  component: WrappedRoute,
});

function WrappedRoute() {
  const { projectId } = Route.useParams();
  return <WrappedPage projectId={projectId} />;
}
