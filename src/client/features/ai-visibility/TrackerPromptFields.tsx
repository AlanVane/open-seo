import { useId } from "react";
import { useMutation } from "@tanstack/react-query";
import Papa from "papaparse";
import { PlusIcon, SparkleIcon } from "@phosphor-icons/react";
import { generateAiVisibilityPrompts } from "@/serverFunctions/ai-visibility";
import { AiQueryError } from "./shared";
import { toast } from "sonner";
import { Btn, Switch } from "@/client/components/optic";
import { Field, FieldLabel } from "@/client/components/ui/field";
import { Input } from "@/client/components/ui/input";
import type { AiTrackerState } from "@/shared/ai-visibility";
import {
  MAX_PROMPTS_PER_ADDITION,
  type TrackerDraft,
} from "./TrackerTrackingFields";
import { TopicField } from "./TopicField";
import { useT } from "@/client/i18n/I18nProvider";

export function ExcludeFromMetrics({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <FieldLabel htmlFor={id}>Exclude from metrics</FieldLabel>
        <p className="mt-1 text-xs text-(--o-ink-2)" id={id + "-hint"}>
          When enabled, answers won’t affect visibility scores or rankings.
        </p>
      </div>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        aria-describedby={id + "-hint"}
      />
    </div>
  );
}

export function TrackerPromptFields({
  projectId,
  state,
  value,
  onChange,
  onGeneratingChange,
}: {
  projectId: string;
  state: AiTrackerState;
  value: TrackerDraft;
  onChange: (value: TrackerDraft) => void;
  onGeneratingChange: (pending: boolean) => void;
}) {
  const t = useT();
  const promptsId = useId();
  const group = value.topic;
  const topicPrompts = state.prompts.filter(
    (prompt) => !prompt.archived && prompt.topic === group.name,
  );
  const generate = useMutation({
    mutationFn: () =>
      generateAiVisibilityPrompts({
        data: {
          projectId,
          topic: group.name.trim() || undefined,
          excludePrompts: group.prompts,
          locationCode: value.locationCode,
          languageCode: value.languageCode,
        },
      }),
    onMutate: () => onGeneratingChange(true),
    onSettled: () => onGeneratingChange(false),
    onSuccess: (suggestions) => {
      const entered = group.prompts.filter((text) => text.trim());
      const accepted = suggestions.prompts.slice(
        0,
        MAX_PROMPTS_PER_ADDITION - entered.length,
      );
      onChange({
        ...value,
        topic: { name: suggestions.topic, prompts: [...entered, ...accepted] },
      });
    },
  });
  const update = (change: Partial<typeof group>) =>
    onChange({ ...value, topic: { ...group, ...change } });
  const insertPrompts = (index: number, prompts: string[]) => {
    const after = group.prompts.slice(index + 1).filter((text) => text.trim());
    const accepted = prompts.slice(
      0,
      MAX_PROMPTS_PER_ADDITION - index - after.length,
    );
    const next = [...group.prompts.slice(0, index), ...accepted, ...after];
    while (next.length < 3) next.push("");
    update({ prompts: next });
    if (accepted.length < prompts.length)
      toast.info(t("aiVis.addedPrompts", { count: accepted.length }));
  };
  return (
    <section className="space-y-4">
      <TopicField
        topics={state.topics}
        value={group.name}
        onChange={(name) => update({ name })}
      />
      {topicPrompts.length > 0 &&
        topicPrompts.every((prompt) => prompt.paused) && (
          <p className="text-xs text-(--o-ink-2)">{t("aiVis.pausedTopic")}</p>
        )}
      <Field aria-label={t("aiVis.promptsToTrack")}>
        <div className="flex items-center justify-between gap-3 pb-2">
          <FieldLabel className="mb-0!" htmlFor={`${promptsId}-0`}>
            {t("aiVis.promptsToTrack")}
          </FieldLabel>
          <Btn
            variant="secondary"
            size="sm"
            disabled={
              group.prompts.filter((text) => text.trim()).length >=
              MAX_PROMPTS_PER_ADDITION
            }
            pending={generate.isPending}
            icon={<SparkleIcon aria-hidden />}
            onClick={() => generate.mutate()}
          >
            {t(generate.isPending ? "aiVis.generating" : "aiVis.generate")}
          </Btn>
        </div>
        <div className="space-y-2">
          {group.prompts.map((text, index) => (
            <Input
              key={index}
              id={`${promptsId}-${index}`}
              aria-label={t("aiVis.promptN", { n: index + 1 })}
              placeholder={t("aiVis.promptN", { n: index + 1 })}
              value={text}
              onChange={(event) =>
                update({
                  prompts: group.prompts.map((prompt, position) =>
                    position === index ? event.target.value : prompt,
                  ),
                })
              }
              onPaste={(event) => {
                const pasted = event.clipboardData.getData("text/plain");
                if (!/[\r\n\t]/.test(pasted)) return;
                event.preventDefault();
                const cells = pasted.includes("\t")
                  ? Papa.parse<string[]>(pasted, {
                      delimiter: "\t",
                      skipEmptyLines: true,
                    }).data.flat()
                  : pasted.split(/\r\n|\n|\r/);
                const prompts = cells
                  .map((prompt) => prompt.trim())
                  .filter(Boolean);
                if (prompts.length) insertPrompts(index, prompts);
              }}
              data-ph-mask
            />
          ))}
        </div>
        <Btn
          variant="quiet"
          size="sm"
          className="self-end w-auto!"
          disabled={group.prompts.length >= MAX_PROMPTS_PER_ADDITION}
          icon={<PlusIcon aria-hidden />}
          onClick={() => update({ prompts: [...group.prompts, ""] })}
        >
          {t("aiVis.addPrompt")}
        </Btn>
      </Field>
      <ExcludeFromMetrics
        checked={value.excludeFromMetrics}
        onChange={(excludeFromMetrics) =>
          onChange({ ...value, excludeFromMetrics })
        }
      />
      {generate.isError && <AiQueryError error={generate.error} />}
    </section>
  );
}
