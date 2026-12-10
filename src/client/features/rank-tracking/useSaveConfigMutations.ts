import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import {
  createRankTrackingConfig,
  updateRankTrackingConfig,
} from "@/serverFunctions/rank-tracking";
import { captureClientEvent } from "@/client/lib/posthog";
import { keywordLimitText } from "./keywordLimitText";
import type {
  RankCheckScheduleTime,
  RankTrackingConfig,
} from "@/types/schemas/rank-tracking";
import { getClientT } from "@/client/i18n/getClientT";

export type SaveConfigInput = {
  domain: string;
  devices: "both" | "desktop" | "mobile";
  serpDepth: number;
  locationCode: number;
  languageCode: string;
  targetingMode: "national" | "local";
  locationName: string | undefined;
  schedule: RankTrackingConfig["scheduleInterval"];
  scheduleTime: RankCheckScheduleTime | undefined;
  copyKeywordsFromConfigId?: string;
};

function commonFields(input: SaveConfigInput) {
  return {
    domain: input.domain,
    devices: input.devices,
    serpDepth: input.serpDepth,
    locationCode: input.locationCode,
    languageCode: input.languageCode,
    scheduleInterval: input.schedule,
    scheduleTime: input.scheduleTime,
  };
}

export function useSaveConfigMutations(input: {
  projectId: string;
  existingConfig?: RankTrackingConfig | null;
  isAddLocation?: boolean;
  onCreated: (configId: string, meta: { copiedFromSource: boolean }) => void;
  onUpdated: () => void;
}) {
  const { projectId, existingConfig, isAddLocation, onCreated, onUpdated } =
    input;

  const createMutation = useMutation({
    mutationFn: (fields: SaveConfigInput) =>
      createRankTrackingConfig({
        data: {
          projectId,
          ...commonFields(fields),
          locationName:
            fields.targetingMode === "local" ? fields.locationName : undefined,
          copyKeywordsFromConfigId: fields.copyKeywordsFromConfigId,
        },
      }),
    onSuccess: (result, fields) => {
      captureClientEvent("rank_tracking:config_create");
      const copiedFromSource = Boolean(fields.copyKeywordsFromConfigId);
      if (copiedFromSource && result.copiedKeywords > 0) {
        toast.success(
          `Location added with ${result.copiedKeywords} keyword${result.copiedKeywords === 1 ? "" : "s"}`,
        );
      } else if (isAddLocation) {
        toast.success(getClientT()("ui.locationAdded"));
      } else {
        toast.success(getClientT()("ui.domainAdded"));
      }
      if (result.overLimit) {
        const { notAdded, limit } = result.overLimit;
        toast.warning(
          `${getClientT()("ui.keywordsNotCopied", {
            count: notAdded,
          })} ${keywordLimitText(limit)}`,
        );
      }
      if (result.checkScheduledSoon) {
        toast.info(getClientT()("ui.scheduledCheckCovers"));
      }
      onCreated(result.id, { copiedFromSource });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (fields: SaveConfigInput) =>
      updateRankTrackingConfig({
        data: {
          projectId,
          configId: existingConfig!.id,
          domain: fields.domain,
          devices: fields.devices,
          serpDepth: fields.serpDepth,
          scheduleInterval: fields.schedule,
          scheduleTime: fields.scheduleTime,
        },
      }),
    onSuccess: () => {
      captureClientEvent("rank_tracking:config_update");
      toast.success(getClientT()("ui.configUpdated"));
      onUpdated();
    },
  });

  return { createMutation, updateMutation };
}
