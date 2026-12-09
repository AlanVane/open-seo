import { useMutation, useQueryClient } from "@tanstack/react-query";
import { WarningIcon } from "@phosphor-icons/react";
import { useAppForm } from "@/client/components/form/useAppForm";
import { GlassDialog, Spinner } from "@/client/components/optic";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { updateLocalArea } from "@/serverFunctions/local-seo";
import { AreaPicker, CenterField } from "./LocalFields";
import type { LocalCenter } from "./LocalCenterMap";
import { useT } from "@/client/i18n/I18nProvider";
import { LOCAL_AREAS, localAreaOf, type LocalArea } from "./localAreas";

export function LocalAreaDialog({
  projectId,
  tracker,
  keywordCount,
  onClose,
}: {
  projectId: string;
  tracker: {
    id: string;
    gridSize: number;
    spacingKm: number;
    latitude: number;
    longitude: number;
  };
  keywordCount: number;
  onClose: () => void;
}) {
  const t = useT();
  const queryClient = useQueryClient();
  const current = {
    area: localAreaOf(tracker),
    center: { latitude: tracker.latitude, longitude: tracker.longitude },
  };
  const save = useMutation({
    mutationFn: (value: { area: LocalArea; center: LocalCenter }) =>
      updateLocalArea({
        data: {
          projectId,
          trackerId: tracker.id,
          gridSize: LOCAL_AREAS[value.area].gridSize,
          spacingKm: LOCAL_AREAS[value.area].spacingKm,
          ...value.center,
        },
      }),
    // The error shows inside the dialog.
    meta: { errorToast: false },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["localSeo", projectId],
      });
      onClose();
    },
  });
  const form = useAppForm({
    defaultValues: current,
    onSubmit: async ({ value }) => {
      // Save is disabled until an area is picked.
      if (value.area)
        await save
          .mutateAsync({ ...value, area: value.area })
          .catch(() => undefined);
    },
  });
  return (
    <GlassDialog
      className="o-area-local-seo"
      title={t("ls.areaDialog.title")}
      description={t("ls.areaDialog.body")}
      onClose={onClose}
      busy={save.isPending}
      note={
        <form.Subscribe selector={(state) => state.values.area}>
          {(area) =>
            area && keywordCount
              ? t("ls.areaDialog.note", {
                  count: keywordCount * LOCAL_AREAS[area].gridSize ** 2,
                })
              : null
          }
        </form.Subscribe>
      }
      actions={
        <>
          <button
            type="button"
            className="o-btn o-btn-quiet"
            disabled={save.isPending}
            onClick={onClose}
          >
            {t("common.cancel")}
          </button>
          <form.Subscribe
            selector={(state) => !state.values.area || state.isDefaultValue}
          >
            {(disabled) => (
              <button
                type="submit"
                form="local-area"
                className="o-btn o-btn-primary"
                disabled={disabled || save.isPending}
              >
                {save.isPending ? <Spinner size="xs" /> : null}
                {t("ls.areaDialog.save")}
              </button>
            )}
          </form.Subscribe>
        </>
      }
    >
      <form.AppForm>
        <form.Form id="local-area" className="o-ls-form">
          <form.Field name="area">
            {(field) => (
              <AreaPicker
                value={field.state.value}
                onChange={field.handleChange}
              />
            )}
          </form.Field>
          <form.Subscribe selector={(state) => state.values.area}>
            {(area) => (
              <form.Field name="center">
                {(field) => (
                  <CenterField
                    projectId={projectId}
                    center={field.state.value}
                    // A grid saved before areas existed shows as it is until
                    // an area is picked.
                    grid={area ? LOCAL_AREAS[area] : tracker}
                    onChange={field.handleChange}
                  />
                )}
              </form.Field>
            )}
          </form.Subscribe>
        </form.Form>
      </form.AppForm>
      {save.isError ? (
        <p className="o-error-strip o-ls-strip" role="alert">
          <WarningIcon aria-hidden />
          <span>
            {getStandardErrorMessage(save.error, t("ls.areaDialog.saveError"))}
          </span>
        </p>
      ) : null}
    </GlassDialog>
  );
}
