import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SparkleIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { Panel } from "@/client/components/optic";
import { WebsiteResearchProgress } from "./WebsiteResearchProgress";
import { Input } from "@/client/components/ui/input";
import { Field, FieldLabel } from "@/client/components/ui/field";
import { Note } from "@/client/features/settings/optic/layout";
import { InsufficientCreditsError } from "@/client/features/billing/InsufficientCreditsError";
import { getErrorCode } from "@/client/lib/error-messages";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { projectsQueryOptions } from "@/client/features/projects/projectQueries";
import { projectContextQueryKey } from "@/client/features/projects/project-context/shared";
import { getProjectContext } from "@/serverFunctions/projectContext";
import { WebsiteSetupReview } from "@/client/features/projects/WebsiteSetupReview";
import {
  researchProjectWebsite,
  saveProjectWebsiteSetup,
} from "@/serverFunctions/projectWebsite";
import type {
  WebsiteResearch,
  SaveProjectWebsiteSetup,
} from "@/types/schemas/projectWebsite";
import { useT } from "@/client/i18n/I18nProvider";

export function ProjectWebsiteSetup({ projectId }: { projectId: string }) {
  const t = useT();
  const queryClient = useQueryClient();
  const [website, setWebsite] = useState("");
  const [research, setResearch] = useState<WebsiteResearch | null>(null);
  // Saved context decides which research steps run.
  const context = useQuery({
    queryKey: projectContextQueryKey(projectId),
    queryFn: () => getProjectContext({ data: { projectId } }),
  });
  const researchMutation = useMutation({
    mutationFn: () => researchProjectWebsite({ data: { projectId, website } }),
    onSuccess: setResearch,
  });
  const saveMutation = useMutation({
    mutationFn: (accepted: Omit<SaveProjectWebsiteSetup, "projectId">) =>
      saveProjectWebsiteSetup({ data: { ...accepted, projectId } }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: projectsQueryOptions().queryKey,
        }),
        queryClient.invalidateQueries({
          queryKey: ["projectAccess", projectId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["projectContext", projectId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["aiVisibility", projectId],
        }),
      ]);
      toast.success(t("proj.projectContextSaved"));
    },
  });
  if (research)
    return (
      <WebsiteSetupReview
        projectId={projectId}
        research={research}
        saving={saveMutation.isPending}
        error={saveMutation.isError}
        onSave={(accepted) => saveMutation.mutate(accepted)}
        onBack={() => {
          setResearch(null);
          saveMutation.reset();
        }}
      />
    );
  if (researchMutation.isPending)
    return (
      <WebsiteResearchProgress
        missingOverview={
          !context.data?.sections.some(
            (section) => section.key === "business_overview",
          )
        }
        missingCompetitors={!context.data?.competitors.length}
      />
    );
  return (
    <Panel as="div" className="o-setup">
      <form
        className="space-y-6"
        onSubmit={(event) => {
          event.preventDefault();
          researchMutation.mutate();
        }}
      >
        <div>
          <span className="o-setup-ic">
            <SparkleIcon aria-hidden />
          </span>
          <h1 className="o-setup-title">{t("proj.setupTitle")}</h1>
          <p className="o-setup-lede">{t("proj.setupLede")}</p>
        </div>
        <Field>
          <FieldLabel htmlFor="project-website">
            {t("proj.websiteUrl")}
          </FieldLabel>
          <Input
            id="project-website"
            inputMode="url"
            autoComplete="url"
            placeholder={t("proj.websitePlaceholder")}
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            required
          />
        </Field>
        {getErrorCode(researchMutation.error) === "INSUFFICIENT_CREDITS" ? (
          <InsufficientCreditsError title={t("proj.researchFailedTitle")} />
        ) : (
          researchMutation.isError && (
            <Note tone="bad">{t("proj.researchFailedBody")}</Note>
          )
        )}
        <div className="space-y-3">
          <button
            type="submit"
            disabled={!website.trim()}
            className="o-btn o-btn-primary o-lg w-full"
          >
            {t("proj.startResearch")}
          </button>
          <p className="o-setup-hint">
            {t(
              isEveryAppClientAuthMode()
                ? "aiVis.setupCostEveryApp"
                : "aiVis.setupCostCredits",
            )}
          </p>
        </div>
      </form>
    </Panel>
  );
}
