import { useId } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { revalidateLogic } from "@tanstack/react-form";
import { toast } from "sonner";
import { z } from "zod";
import { Btn } from "@/client/components/optic";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Row, Section } from "@/client/features/settings/optic/layout";
import { organizationContextQueryOptions } from "@/client/features/team/organizationQueries";
import { useT } from "@/client/i18n/I18nProvider";
import { getFieldError } from "@/client/lib/forms";
import { authClient } from "@/lib/auth-client";
import { hasOrgPermission } from "@/lib/org-permissions";

/** The active organization's name, for owners and admins to change. */
export function OrganizationNameSection() {
  const { data } = useQuery(organizationContextQueryOptions());
  if (!data || !hasOrgPermission(data.role, { organization: ["update"] })) {
    return null;
  }
  return (
    // key resets the form when switching organizations
    <NameForm
      key={data.organizationId}
      organizationId={data.organizationId}
      name={data.organizationName}
    />
  );
}

function NameForm({
  organizationId,
  name,
}: {
  organizationId: string;
  name: string;
}) {
  const t = useT();
  const queryClient = useQueryClient();
  const nameId = useId();
  const nameSchema = z.object({
    name: z.string().trim().min(1, t("settings.organizationNameRequired")),
  });

  const renameMutation = useMutation({
    mutationFn: async (newName: string) => {
      const result = await authClient.organization.update({
        organizationId,
        data: { name: newName },
      });
      if (result.error) {
        throw new Error(
          result.error.message || t("settings.organizationRenameFailed"),
        );
      }
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: organizationContextQueryOptions().queryKey,
      });
      toast.success(t("settings.organizationRenamed"));
    },
  });

  const form = useAppForm({
    defaultValues: { name },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: nameSchema },
    onSubmit: async ({ value, formApi }) => {
      const trimmed = value.name.trim();
      await renameMutation.mutateAsync(trimmed);
      // The saved name is the new baseline, so Save disables again. An edit
      // made while the save ran replaces the values object and is kept.
      if (formApi.state.values === value) formApi.reset({ name: trimmed });
    },
  });

  return (
    <form.AppForm>
      <form.Form>
        <Section
          title={t("settings.organization")}
          footer={
            <form.Subscribe
              selector={(state) => [state.isDefaultValue, state.isSubmitting]}
            >
              {([isDefaultValue, isSubmitting]) => (
                <Btn
                  type="submit"
                  variant="primary"
                  disabled={isDefaultValue}
                  pending={isSubmitting}
                >
                  {t("settings.saveChanges")}
                </Btn>
              )}
            </form.Subscribe>
          }
        >
          <form.Field name="name">
            {(field) => {
              const error = getFieldError(field.state.meta.errors);
              return (
                <Row
                  field
                  label={t("settings.name")}
                  htmlFor={nameId}
                  error={error}
                  hintId={`${nameId}-hint`}
                >
                  <input
                    id={nameId}
                    className="o-input"
                    name={field.name}
                    value={field.state.value}
                    onChange={(event) => field.handleChange(event.target.value)}
                    onBlur={field.handleBlur}
                    maxLength={120}
                    required
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${nameId}-hint` : undefined}
                  />
                </Row>
              );
            }}
          </form.Field>
        </Section>
      </form.Form>
    </form.AppForm>
  );
}
