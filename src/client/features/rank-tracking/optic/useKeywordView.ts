import { getClientT } from "@/client/i18n/getClientT";
import { keywordLimitText } from "../keywordLimitText";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { captureClientEvent } from "@/client/lib/posthog";
import { removeTrackingKeywords } from "@/serverFunctions/rank-tracking";
import type { AddKeywordsResult } from "./AddKeywordsDialog";
export function useRemoveKeywords(
  projectId: string,
  configId: string,
  onDone: () => void,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (keywordIds: string[]) =>
      removeTrackingKeywords({ data: { projectId, configId, keywordIds } }),
    onSuccess: (result) => {
      onDone();
      void queryClient.invalidateQueries({
        queryKey: ["rankTrackingResults", projectId, configId],
      });
      void queryClient.invalidateQueries({
        queryKey: ["rankTrackingCostEstimate", projectId, configId],
      });
      toast.success(
        `${result.removed} keyword${result.removed !== 1 ? "s" : ""} removed`,
      );
    },
  });
}

/** After keywords are added: refresh, then say what happens next. */
export function useKeywordsAdded(
  projectId: string,
  configId: string,
  paid: boolean,
  onDone: () => void,
) {
  const queryClient = useQueryClient();
  return (result: AddKeywordsResult) => {
    for (const key of [
      "rankTrackingCostEstimate",
      "rankTrackingResults",
      "rankTrackingLatestRun",
    ]) {
      void queryClient.invalidateQueries({
        queryKey: [key, projectId, configId],
      });
    }
    onDone();
    captureClientEvent("rank_tracking:keywords_add");
    if (result.added > 0 || !result.overLimit) {
      toast.success(
        getClientT()(
          result.added === 1 ? "ui.keywordAdded" : "ui.keywordsAdded",
          { count: result.added },
        ),
      );
    }
    if (result.overLimit) {
      const { notAdded, limit } = result.overLimit;
      toast.warning(
        `${getClientT()("ui.keywordsNotAdded", {
          count: notAdded,
        })} ${keywordLimitText(limit)}`,
      );
    }
    if (result.checkScheduledSoon) {
      toast.info(getClientT()("ui.scheduledCheckCovers"));
    } else if (!result.checkTriggered && result.added > 0 && paid) {
      toast.info(getClientT()("ui.useCheckNow"));
    }
  };
}
