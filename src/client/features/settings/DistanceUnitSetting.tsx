import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Seg } from "@/client/components/optic";
import { setDistanceUnit } from "@/serverFunctions/distance-unit";
import { DistanceUnit } from "@/shared/distance-unit";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import { distanceUnitQueryOptions } from "./distanceUnitQueries";
import { Row } from "./optic/layout";

const UNIT_OPTIONS: { value: DistanceUnit; labelKey: MessageKey }[] = [
  { value: DistanceUnit.Mi, labelKey: "settings.miles" },
  { value: DistanceUnit.Km, labelKey: "settings.kilometers" },
];

export function DistanceUnitSetting() {
  const t = useT();
  const queryClient = useQueryClient();
  const query = useQuery(distanceUnitQueryOptions());
  const save = useMutation({
    mutationFn: (unit: DistanceUnit) => setDistanceUnit({ data: { unit } }),
    onSuccess: (_, unit) => {
      queryClient.setQueryData(distanceUnitQueryOptions().queryKey, unit);
      toast.success(
        t("settings.distanceSaved", {
          unit: t(
            unit === DistanceUnit.Mi ? "settings.miles" : "settings.kilometers",
          ),
        }),
      );
    },
    onError: () => toast.error(t("settings.distanceSaveError")),
  });

  return (
    <Row label={t("settings.distances")}>
      {query.data ? (
        <Seg
          label={t("settings.distanceUnit")}
          options={UNIT_OPTIONS.map((option) => ({
            value: option.value,
            label: t(option.labelKey),
            disabled: save.isPending,
          }))}
          value={save.isPending ? save.variables : query.data}
          onChange={(unit) => {
            if (unit !== query.data) save.mutate(unit);
          }}
        />
      ) : (
        // Keeps the row's height while the saved unit loads.
        <span className="o-ghost" style={{ width: 160, height: 32 }} />
      )}
    </Row>
  );
}
