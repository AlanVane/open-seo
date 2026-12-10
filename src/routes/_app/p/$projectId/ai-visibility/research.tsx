import { createFileRoute } from "@tanstack/react-router";
import { LinkIcon, ListPlusIcon, ChatsIcon } from "@phosphor-icons/react";
import { z } from "zod";
import { PromptResearchPage } from "@/client/features/ai-visibility/PromptResearchPage";
import { PlanGate } from "@/client/features/billing/PlanGate";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

export const Route = createFileRoute(
  "/_app/p/$projectId/ai-visibility/research",
)({
  head: () => pageHeadKey("pageTitle.promptResearch"),
  validateSearch: z.object({ q: z.string().trim().max(100).optional() }),
  component: AiResearchRoute,
});

const PROMPT_RESEARCH_FEATURES: {
  icon: typeof ChatsIcon;
  title: MessageKey;
  body: MessageKey;
}[] = [
  {
    icon: ChatsIcon,
    title: "aiRes.plan.questionsTitle",
    body: "aiRes.plan.questionsBody",
  },
  {
    icon: LinkIcon,
    title: "aiRes.plan.citedTitle",
    body: "aiRes.plan.citedBody",
  },
  {
    icon: ListPlusIcon,
    title: "aiRes.plan.trackTitle",
    body: "aiRes.plan.trackBody",
  },
];

function AiResearchRoute() {
  const t = useT();
  const { projectId } = Route.useParams();
  const { q } = Route.useSearch();
  return (
    <PlanGate
      projectId={projectId}
      feature={t("aiRes.plan.feature")}
      description={t("aiRes.plan.description")}
      features={PROMPT_RESEARCH_FEATURES.map((feature) => ({
        ...feature,
        title: t(feature.title),
        body: t(feature.body),
      }))}
    >
      <PromptResearchPage key={projectId} projectId={projectId} keyword={q} />
    </PlanGate>
  );
}
