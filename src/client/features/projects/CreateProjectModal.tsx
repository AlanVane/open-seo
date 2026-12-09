import { projectsQueryOptions } from "@/client/features/projects/projectQueries";
import { useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { revalidateLogic } from "@tanstack/react-form";
import { toast } from "sonner";
import { z } from "zod";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Btn, GlassDialog } from "@/client/components/optic";
import {
  getLastProjectId,
  setLastProjectId,
} from "@/client/lib/active-project";
import {
  getErrorCode,
  getStandardErrorMessage,
} from "@/client/lib/error-messages";
import {
  DEFAULT_LOCATION_CODE,
  getLanguageCode,
} from "@/client/features/keywords/locations";
import { ProjectMarketFields } from "@/client/features/projects/ProjectMarketFields";
import { toastInitialAudit } from "@/client/features/projects/initialAuditToast";
import { createProject } from "@/serverFunctions/projects";
import { isEveryAppClientAuthMode } from "@/lib/auth-mode";
import { useT } from "@/client/i18n/I18nProvider";

export function CreateProjectModal({ onClose }: { onClose: () => void }) {
  const t = useT();
  const createProjectSchema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, t("projects.nameRequired")),
        domain: z.string(),
        market: z.object({
          locationCode: z.number(),
          languageCode: z.string(),
        }),
      }),
    [t],
  );
  // The server sends only the error code, so the field messages live here.
  const serverFieldErrors: Record<string, Record<string, string>> = {
    VALIDATION_ERROR: { domain: t("projects.invalidDomain") },
    CONFLICT: { name: t("projects.conflictDefault") },
  };
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // A new project starts in the market of the project the user is working in.
  const projects = useQuery(projectsQueryOptions());
  const currentProject = projects.data?.find(
    (project) => project.id === getLastProjectId(),
  );

  const createMutation = useMutation({
    mutationFn: (values: z.infer<typeof createProjectSchema>) =>
      createProject({
        data: {
          name: values.name.trim(),
          domain: values.domain.trim() || undefined,
          ...values.market,
        },
      }),
    // The form shows field errors inline and toasts the rest itself.
    meta: { errorToast: false },
    onSuccess: async (created) => {
      setLastProjectId(created.id);
      await queryClient.invalidateQueries({
        queryKey: projectsQueryOptions().queryKey,
      });
      await queryClient.invalidateQueries({
        queryKey: ["dashboardActivation"],
      });
      onClose();
      toast.success(t("projects.created"));
      toastInitialAudit(created.initialAudit);
      // Continue setup through the new project’s dashboard.
      void navigate({
        to: "/p/$projectId",
        params: { projectId: created.id },
      });
    },
  });

  const form = useAppForm({
    defaultValues: {
      name: "",
      domain: "",
      market: {
        locationCode: currentProject?.locationCode ?? DEFAULT_LOCATION_CODE,
        languageCode:
          currentProject?.languageCode ??
          getLanguageCode(DEFAULT_LOCATION_CODE),
      },
    },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: createProjectSchema },
    onSubmit: async ({ value, formApi }) => {
      try {
        await createMutation.mutateAsync(value);
      } catch (error) {
        const fields = serverFieldErrors[getErrorCode(error) ?? ""];
        if (fields) {
          formApi.setErrorMap({ onSubmit: { fields } });
        } else {
          toast.error(getStandardErrorMessage(error));
        }
      }
    },
  });

  return (
    <GlassDialog
      title={t("projects.new")}
      busy={createMutation.isPending}
      onClose={onClose}
    >
      <form.AppForm>
        <form.Form>
          <div className="o-ws-fields">
            <form.AppField name="name">
              {(field) => (
                <field.TextField
                  label={t("projects.name")}
                  placeholder={t("projects.namePlaceholder")}
                  maxLength={120}
                  required
                  autoFocus
                />
              )}
            </form.AppField>

            <form.AppField name="domain">
              {(field) => (
                <field.TextField
                  label={
                    <>
                      {t("projects.website")}
                      <span className="o-ws-opt">{t("projects.optional")}</span>
                    </>
                  }
                  description={
                    isEveryAppClientAuthMode()
                      ? t("projects.websiteHelpEveryApp")
                      : t("projects.websiteHelpHosted")
                  }
                  placeholder="example.com"
                  maxLength={255}
                />
              )}
            </form.AppField>

            <div className="o-ws-market-field">
              <form.Field name="market">
                {(field) => (
                  <ProjectMarketFields
                    value={field.state.value}
                    onChange={field.handleChange}
                  />
                )}
              </form.Field>
              <p className="o-ws-hint">{t("projects.marketHint")}</p>
            </div>
          </div>

          <div className="o-dialog-actions">
            <Btn
              variant="quiet"
              onClick={onClose}
              disabled={createMutation.isPending}
            >
              {t("common.cancel")}
            </Btn>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(isSubmitting) => (
                <Btn type="submit" variant="primary" pending={isSubmitting}>
                  {t("projects.create")}
                </Btn>
              )}
            </form.Subscribe>
          </div>
        </form.Form>
      </form.AppForm>
    </GlassDialog>
  );
}
