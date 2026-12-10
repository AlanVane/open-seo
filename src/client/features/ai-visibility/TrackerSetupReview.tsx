import { Btn } from "@/client/components/optic";
import { aiMarketLabel, type AiCostEstimate } from "@/shared/ai-visibility";
import { EngineLabel } from "./EngineLabel";
import type { AiTrackerPatch } from "@/types/schemas/ai-visibility";
import { AiQueryError, aiMoney } from "./shared";
import { useT } from "@/client/i18n/I18nProvider";
import { scheduleText } from "./TrackingParts";

export type TrackerSetupReviewData = {
  patch: AiTrackerPatch;
  estimate: AiCostEstimate;
};

export function TrackerSetupReview({
  review,
  enabled,
  creating,
  pending,
  error,
  canSchedule,
  scheduling,
  onBack,
  onSave,
  onSaveAndSchedule,
}: {
  review: TrackerSetupReviewData;
  enabled: boolean;
  /** No tracker yet; saving creates one on the weekly schedule. */
  creating: boolean;
  pending: boolean;
  error: unknown;
  canSchedule: boolean;
  scheduling: boolean;
  onBack: () => void;
  onSave: () => void;
  onSaveAndSchedule: () => void;
}) {
  const t = useT();
  const paused = !enabled && !creating;
  return (
    <div className="flex flex-col gap-4">
      <p className="text-(--o-ink-2)">
        {t("aiVis.reviewIntro")}{" "}
        {enabled
          ? t("aiVis.appliesEnabled")
          : creating
            ? t("aiVis.weeklyFirst")
            : t("aiVis.weeklyBody")}
      </p>
      <dl className="av-review-box grid grid-cols-2 gap-4">
        {review.patch.engines && (
          <div>
            <dt className="text-(--o-ink-2)">{t("aiVis.engines")}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
              {review.patch.engines?.map((engine) => (
                <EngineLabel key={engine} engine={engine} />
              ))}
            </dd>
          </div>
        )}
        {review.patch.prompts !== undefined && (
          <div>
            <dt className="text-(--o-ink-2)">{t("aiVis.newPrompts")}</dt>
            <dd className="mt-1">{review.patch.prompts?.length ?? 0}</dd>
          </div>
        )}
        {review.patch.prompts?.[0]?.topic && (
          <div>
            <dt className="text-(--o-ink-2)">{t("aiVis.topic")}</dt>
            <dd className="mt-1">{review.patch.prompts[0].topic}</dd>
          </div>
        )}
        {review.patch.locationCode && review.patch.languageCode && (
          <div>
            <dt className="text-(--o-ink-2)">{t("aiVis.market")}</dt>
            <dd className="mt-1">
              {aiMarketLabel({
                locationCode: review.patch.locationCode,
                languageCode: review.patch.languageCode,
              })}
            </dd>
          </div>
        )}
      </dl>
      {!!review.patch.prompts?.length && (
        <div
          className="av-review-box max-h-56 space-y-2 overflow-y-auto"
          data-ph-mask
        >
          <h3 className="font-semibold">{t("aiVis.promptsToAdd")}</h3>
          {review.patch.prompts.map((prompt) => (
            <p key={prompt.text} className="whitespace-pre-wrap">
              {prompt.text}
            </p>
          ))}
        </div>
      )}
      <div className="av-review-box space-y-1">
        <p>
          {t("aiVis.eachRun", {
            answers: t("aiVis.answerCountOnly", {
              count: review.estimate.observations,
            }),
            cost: aiMoney(review.estimate.costUsd),
          })}
        </p>
        <p>
          {t("aiVis.monthlyIf", {
            cost: aiMoney(review.estimate.monthlyCostUsd),
            schedule: scheduleText(review.estimate.scheduleInterval, t),
          })}
        </p>
      </div>
      {!!error && <AiQueryError error={error} />}
      <div className="o-dialog-actions flex-wrap">
        <Btn variant="quiet" disabled={pending} onClick={onBack}>
          {t("aiVis.backToEditing")}
        </Btn>
        <Btn
          variant={paused ? "secondary" : "primary"}
          disabled={pending}
          pending={pending && !scheduling}
          onClick={onSave}
        >
          {enabled
            ? t("aiVis.saveReviewed")
            : creating
              ? t("aiVis.saveAndTrack")
              : t("aiVis.savePaused")}
        </Btn>
        {paused && (
          <Btn
            variant="primary"
            disabled={
              pending || !canSchedule || review.estimate.observations === 0
            }
            pending={pending && scheduling}
            onClick={onSaveAndSchedule}
          >
            {t("aiVis.saveAndTrack")}
          </Btn>
        )}
      </div>
    </div>
  );
}
