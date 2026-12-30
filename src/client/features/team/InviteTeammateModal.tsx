import { MemberScope, projectAccessSchema } from "@/types/schemas/team";
import { useMutation } from "@tanstack/react-query";
import { revalidateLogic } from "@tanstack/react-form";
import { toast } from "sonner";
import { z } from "zod";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Btn, GlassDialog } from "@/client/components/optic";
import { ProjectAccessPicker } from "@/client/features/team/ProjectAccessPicker";
import { getErrorCode } from "@/client/lib/error-messages";
import { captureClientEvent } from "@/client/lib/posthog";
import { isHostedClientAuthMode, usesBetterAuthClient } from "@/lib/auth-mode";
import { sendTeamInvitation } from "@/serverFunctions/organization";
import { copyText } from "@/client/lib/clipboard";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientT } from "@/client/i18n/getClientT";

function inviteSchema(t: ReturnType<typeof useT>) {
  return z.object({
    email: z.string().trim().email(t("team.invalidEmail")),
    access: projectAccessSchema,
  });
}

export function inviteErrorMessage(error: Error) {
  const t = getClientT();
  const code = getErrorCode(error);
  if (code === "RATE_LIMITED") return t("team.rateLimited");
  if (code === "UPSTREAM_UNAVAILABLE") {
    return t("team.upstreamUnavailable");
  }
  return t("team.sendFailed");
}

// Without an email transport (the standalone Docker edition) the server hands
// back the invitation link for the inviter to pass on; with one, it was sent.
export function announceInvitation(
  result: { invitationId: string; inviteUrl?: string },
  sentMessage: string,
) {
  if (!result.inviteUrl) {
    toast.success(sentMessage);
    return;
  }
  const t = getClientT();
  const inviteUrl = result.inviteUrl;
  void copyText(inviteUrl).then(
    () => toast.success(t("team.invitationLinkCopied")),
    () =>
      toast.success(t("team.invitationLink"), {
        description: inviteUrl,
        duration: 20000,
      }),
  );
}

export function InviteTeammateModal({
  onClose,
  onInvited,
}: {
  onClose: () => void;
  onInvited: () => void;
}) {
  const t = useT();
  // Server function (not authClient.inviteMember): it enforces the daily send
  // limits and fails visibly when the invite email doesn't send.
  const inviteMutation = useMutation({
    mutationFn: (data: z.infer<ReturnType<typeof inviteSchema>>) =>
      sendTeamInvitation({ data }),
    onSuccess: (result) => {
      captureClientEvent("team:invitation_send");
      announceInvitation(result, t("team.invitationSent"));
      onInvited();
      onClose();
    },
    onError: (error: Error) => {
      if (getErrorCode(error) === "CONFLICT") {
        form.setErrorMap({
          onSubmit: {
            fields: { email: t("team.alreadyMember") },
          },
        });
      } else {
        toast.error(inviteErrorMessage(error));
      }
      // An email-send failure still creates the pending row — show it.
      onInvited();
    },
  });

  const sharesLink = usesBetterAuthClient() && !isHostedClientAuthMode();

  const defaultValues: z.infer<ReturnType<typeof inviteSchema>> = {
    email: "",
    access: { projectIds: null, scope: MemberScope.Full },
  };
  const form = useAppForm({
    defaultValues,
    validationLogic: revalidateLogic(),
    validators: { onDynamic: inviteSchema(t) },
    onSubmit: ({ value }) =>
      inviteMutation.mutateAsync({
        email: value.email.trim(),
        access: value.access,
      }),
  });

  return (
    <GlassDialog
      title={t("team.inviteTitle")}
      description={sharesLink ? t("team.inviteShare") : undefined}
      busy={inviteMutation.isPending}
      onClose={onClose}
    >
      <form.AppForm>
        <form.Form>
          <div className="o-ws-fields">
            <form.AppField name="email">
              {(field) => (
                <field.TextField
                  label={t("team.email")}
                  type="email"
                  placeholder="teammate@company.com"
                  required
                  autoFocus
                />
              )}
            </form.AppField>
            <form.Field name="access">
              {(field) => (
                <ProjectAccessPicker
                  value={field.state.value}
                  onChange={field.handleChange}
                />
              )}
            </form.Field>
          </div>
          <div className="o-dialog-actions">
            <Btn
              variant="quiet"
              onClick={onClose}
              disabled={inviteMutation.isPending}
            >
              {t("common.cancel")}
            </Btn>
            <form.Subscribe
              selector={(state) => [
                state.values.access.projectIds?.length === 0,
                state.isSubmitting,
              ]}
            >
              {([noProjectsPicked, isSubmitting]) => (
                <Btn
                  type="submit"
                  variant="primary"
                  disabled={noProjectsPicked}
                  pending={isSubmitting}
                >
                  {t("team.sendInvite")}
                </Btn>
              )}
            </form.Subscribe>
          </div>
        </form.Form>
      </form.AppForm>
    </GlassDialog>
  );
}
