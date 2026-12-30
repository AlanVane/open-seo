import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Btn, GlassDialog } from "@/client/components/optic";
import { Note } from "@/client/features/settings/optic/layout";
import { estimateAiVisibilityCost } from "@/serverFunctions/ai-visibility";
import { useTrackerSetupSave } from "./useTrackerSetupSave";
import {
  aiTrackerPatchSchema,
  type AiTrackerPatch,
} from "@/types/schemas/ai-visibility";
import {
  aiEnginesWithoutLocation,
  type AiTrackerState,
  type AiRun,
} from "@/shared/ai-visibility";
import { DEFAULT_LOCATION_CODE } from "@/shared/keyword-locations";
import {
  TrackerTrackingFields,
  type TrackerDraft,
} from "./TrackerTrackingFields";
import { TrackerPromptFields } from "./TrackerPromptFields";
import {
  TrackerSetupReview,
  type TrackerSetupReviewData,
} from "./TrackerSetupReview";
import { AiQueryError } from "./shared";
import type { ProjectMarket } from "@/client/features/projects/types";
import { useT } from "@/client/i18n/I18nProvider";

export enum TrackerEditorMode {
  Prompts = "prompts",
  Settings = "settings",
}

export function TrackerEditor({
  projectId,
  state,
  defaultMarket,
  mode,
  open = true,
  schedule,
  onManageTracking,
  onClose,
  onSaved,
}: {
  projectId: string;
  state: AiTrackerState;
  defaultMarket: ProjectMarket;
  mode: TrackerEditorMode;
  open?: boolean;
  /** Settings mode shows the tracking schedule above engines and country. */
  schedule?: ReactNode;
  onManageTracking?: () => void;
  onClose: () => void;
  onSaved: (state: AiTrackerState, run?: AiRun) => void;
}) {
  const t = useT();
  const adding = mode === TrackerEditorMode.Prompts;
  const [generating, setGenerating] = useState(false);
  const [review, setReview] = useState<TrackerSetupReviewData | null>(null);
  const [validationError, setValidationError] = useState<Error | null>(null);
  const topic =
    state.topics.find((name) =>
      state.prompts.some(
        (prompt) => !prompt.archived && !prompt.paused && prompt.topic === name,
      ),
    ) ??
    state.topics[0] ??
    "";
  const engines = state.engines.length
    ? state.engines
    : state.capabilities.slice(0, 1).map((capability) => capability.engine);
  // A new tracker starts in the project's market when its engines support it.
  const newMarket = aiEnginesWithoutLocation(
    engines,
    defaultMarket.locationCode,
  ).length
    ? { locationCode: DEFAULT_LOCATION_CODE, languageCode: "en" }
    : defaultMarket;
  const defaultDraft: TrackerDraft = {
    engines,
    ...(state.tracker
      ? {
          locationCode: state.tracker.locationCode,
          languageCode: state.tracker.languageCode,
        }
      : newMarket),
    excludeFromMetrics: false,
    topic: { name: topic, prompts: ["", "", ""] },
  };
  const prepare = useMutation({
    mutationFn: async (patch: AiTrackerPatch) => ({
      patch,
      estimate: await estimateAiVisibilityCost({
        // An unscheduled tracker is offered weekly tracking.
        data: {
          projectId,
          patch,
          scheduleInterval: state.tracker?.enabled ? undefined : "weekly",
        },
      }),
    }),
    onSuccess: setReview,
  });
  const save = useTrackerSetupSave({ projectId, onSaved });
  const form = useForm({
    defaultValues: { draft: defaultDraft },
    onSubmit: ({ value: { draft } }) => {
      setValidationError(null);
      const parsed = aiTrackerPatchSchema.safeParse({
        ...(adding && state.tracker
          ? {}
          : {
              engines: draft.engines,
              locationCode: draft.locationCode,
              languageCode: draft.languageCode,
            }),
        prompts: adding
          ? draft.topic.prompts
              .map((text) => text.trim())
              .filter(Boolean)
              .map((text) => ({
                text,
                topic: draft.topic.name,
                excludeFromMetrics: draft.excludeFromMetrics,
              }))
          : undefined,
      });
      if (!parsed.success) {
        setValidationError(
          new Error(
            parsed.error.issues.map((issue) => issue.message).join(". "),
          ),
        );
        return;
      }
      if (adding && !parsed.data.prompts?.length) {
        setValidationError(new Error(t("aiVis.addAtLeastOne")));
        return;
      }
      prepare.mutate(parsed.data);
    },
  });
  return (
    <GlassDialog
      title={t(adding ? "aiVis.addPrompts" : "aiVis.trackingSettings")}
      open={open}
      busy={save.isPending || generating}
      closeButton
      size="lg"
      onClose={onClose}
    >
      {!adding && !review && (
        <p className="text-(--o-ink-2)">
          {t("aiVis.brandDetailsPrefix")}{" "}
          <Link
            to="/p/$projectId/settings/context"
            params={{ projectId }}
            className="o-ws-link"
          >
            {t("aiVis.projectContext")}
          </Link>
          {t("aiVis.brandDetailsSuffix")}
        </p>
      )}
      {!adding && !review && schedule}
      {!state.providerConfigured && (
        <Note tone="warn">{t("aiVis.providerWarning")}</Note>
      )}
      {review ? (
        <TrackerSetupReview
          review={review}
          enabled={Boolean(state.tracker?.enabled)}
          creating={!state.tracker}
          pending={save.isPending}
          error={save.error}
          canSchedule={state.providerConfigured}
          scheduling={save.variables?.scheduleWeekly ?? false}
          onBack={() => {
            setReview(null);
            save.reset();
          }}
          onSave={() =>
            save.mutate({ accepted: review, scheduleWeekly: false })
          }
          onSaveAndSchedule={() =>
            save.mutate({ accepted: review, scheduleWeekly: true })
          }
        />
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            void form.handleSubmit();
          }}
        >
          <fieldset
            disabled={prepare.isPending || generating}
            inert={prepare.isPending || generating}
          >
            <form.Field name="draft">
              {(field) => (
                <div className="space-y-6">
                  {adding && (
                    <>
                      <TrackerPromptFields
                        projectId={projectId}
                        state={state}
                        value={{
                          ...field.state.value,
                          engines: defaultDraft.engines,
                          locationCode: defaultDraft.locationCode,
                          languageCode: defaultDraft.languageCode,
                        }}
                        onChange={field.handleChange}
                        onGeneratingChange={setGenerating}
                      />
                      <p className="text-xs text-(--o-ink-2)">
                        {t("aiVis.manageEnginesPrefix")}{" "}
                        <button
                          type="button"
                          className="o-ws-link"
                          onClick={onManageTracking}
                        >
                          {t("aiVis.trackingSettings")}
                        </button>
                        {t("aiVis.manageEnginesSuffix")}
                      </p>
                    </>
                  )}
                  {!adding && (
                    <TrackerTrackingFields
                      state={state}
                      value={field.state.value}
                      onChange={field.handleChange}
                    />
                  )}
                </div>
              )}
            </form.Field>
          </fieldset>
          {(validationError || prepare.error) && (
            <AiQueryError error={validationError || prepare.error} />
          )}
          <div className="o-dialog-actions">
            <Btn
              type="submit"
              variant="primary"
              disabled={generating}
              pending={prepare.isPending}
            >
              {t(adding ? "aiVis.reviewPrompts" : "aiVis.reviewChanges")}
            </Btn>
          </div>
        </form>
      )}
    </GlassDialog>
  );
}
