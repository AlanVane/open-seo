import { createFileRoute } from "@tanstack/react-router";
import { pageHeadKey } from "@/client/lib/pageHead";

export const Route = createFileRoute("/_app/p/$projectId/settings")({
  head: () => pageHeadKey("pageTitle.projectSettings"),
});
