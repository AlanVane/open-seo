import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SparkleIcon } from "@phosphor-icons/react";
import { Panel, Spinner } from "@/client/components/optic";
import { Input } from "@/client/components/ui/input";
import { Field, FieldLabel } from "@/client/components/ui/field";
import { Note } from "@/client/features/settings/optic/layout";
import { InsufficientCreditsError } from "@/client/features/billing/InsufficientCreditsError";
import { getErrorCode } from "@/client/lib/error-messages";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { projectsQueryOptions } from "@/client/features/projects/projectQueries";
import { aiResearchSetupQueryOptions } from "@/client/features/ai-visibility/shared";
import { startAiResearchSetup } from "@/serverFunctions/ai-visibility";
import { useT } from "@/client/i18n/I18nProvider";

/**
 * Names the project's website and starts AI visibility setup on the server.
 * The project then has a website, so the setup gate takes over: it shows the
 * research, and its review, again after a reload.
 */
export function ProjectWebsiteSetup({ projectId }: { projectId: string }) {
  const t = useT();
  const queryClient = useQueryClient();
  const [website, setWebsite] = useState("");
  const start = useMutation({
    mutationFn: () => startAiResearchSetup({ data: { projectId, website } }),
    onSuccess: async (setup) => {
      queryClient.setQueryData(
        aiResearchSetupQueryOptions(projectId).queryKey,
        setup,
      );
      await queryClient.invalidateQueries({
        queryKey: projectsQueryOptions().queryKey,
      });
    },
  });
  return (
    <Panel labelledBy="website-setup-title">
      <form
        className="o-msg o-msg-page"
        onSubmit={(event) => {
          event.preventDefault();
          start.mutate();
        }}
      >
        <span className="o-ic">
          <SparkleIcon aria-hidden />
        </span>
        <h3 id="website-setup-title">{t("proj.setupTitle")}</h3>
        <p>{t("proj.setupLede")}</p>
        <Field className="mt-4 max-w-[400px]">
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
            // Spaces alone pass `required`; the browser stops those too.
            pattern=".*\S.*"
            title="Enter your website, like example.com"
          />
        </Field>
        {getErrorCode(start.error) === "INSUFFICIENT_CREDITS" ? (
          <div className="mt-4">
            <InsufficientCreditsError title={t("proj.researchFailedTitle")} />
          </div>
        ) : (
          start.isError && (
            <div className="mt-4">
              <Note tone="bad">{t("projects.websiteSetupStartError")}</Note>
            </div>
          )
        )}
        <div className="o-actions">
          {/* Enabled while empty: the required field says what's missing. */}
          <button
            type="submit"
            className="o-btn o-btn-primary"
            disabled={start.isPending}
          >
            {start.isPending ? <Spinner size="xs" /> : null}
            {t("proj.startResearch")}
          </button>
          <span className="o-setup-note">
            {t(
              isEveryAppClientAuthMode()
                ? "aiVis.setupCostEveryApp"
                : "aiVis.setupCostCredits",
            )}
          </span>
        </div>
      </form>
    </Panel>
  );
}
