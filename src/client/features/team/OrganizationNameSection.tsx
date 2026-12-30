import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { z } from "zod";
import { NameSection } from "@/client/features/settings/NameSection";
import { organizationContextQueryOptions } from "@/client/features/team/organizationQueries";
import { useT } from "@/client/i18n/I18nProvider";
import { authClient } from "@/lib/auth-client";
import { hasOrgPermission } from "@/lib/org-permissions";

/** The active organization's name, for owners and admins to change. */
export function OrganizationNameSection() {
  const t = useT();
  const queryClient = useQueryClient();
  const { data } = useQuery(organizationContextQueryOptions());
  if (!data || !hasOrgPermission(data.role, { organization: ["update"] })) {
    return null;
  }
  const { organizationId } = data;
  const nameSchema = z
    .string()
    .trim()
    .min(1, t("settings.organizationNameRequired"));
  return (
    <NameSection
      // key resets the form when switching organizations
      key={organizationId}
      title={t("settings.organization")}
      name={data.organizationName}
      schema={nameSchema}
      onSave={async (name) => {
        const result = await authClient.organization.update({
          organizationId,
          data: { name },
        });
        if (result.error) {
          throw new Error(
            result.error.message || t("settings.organizationRenameFailed"),
          );
        }
        await queryClient.invalidateQueries({
          queryKey: organizationContextQueryOptions().queryKey,
        });
        toast.success(t("settings.organizationRenamed"));
      }}
    />
  );
}
