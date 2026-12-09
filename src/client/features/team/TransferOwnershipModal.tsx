import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { ConfirmAction } from "@/client/components/optic";
import { getErrorCode } from "@/client/lib/error-messages";
import { captureClientEvent } from "@/client/lib/posthog";
import { transferOwnership } from "@/serverFunctions/organization";
import { useT } from "@/client/i18n/I18nProvider";

// NOT_FOUND: the member left. FORBIDDEN: the caller is no longer the owner
// (another tab). CONFLICT: a row changed mid-transfer.
function isTeamChangedError(error: Error) {
  const code = getErrorCode(error);
  return code === "CONFLICT" || code === "NOT_FOUND" || code === "FORBIDDEN";
}

export function TransferOwnershipModal({
  member,
  onClose,
  onTransferred,
}: {
  member: { id: string; user: { name?: string | null; email: string } };
  onClose: () => void;
  onTransferred: () => void;
}) {
  const t = useT();
  const displayName = member.user.name || member.user.email;

  const transferMutation = useMutation({
    mutationFn: () => transferOwnership({ data: { memberId: member.id } }),
    onSuccess: () => {
      captureClientEvent("team:ownership_transfer");
      toast.success(t("team.nowOwner", { name: displayName }));
      onTransferred();
      onClose();
    },
    onError: (error: Error) => {
      const teamChanged = isTeamChangedError(error);
      toast.error(
        teamChanged ? t("team.teamChangedError") : t("team.transferFailed"),
      );
      // Refresh either way so the list and the caller's role are current.
      onTransferred();
      // The confirmation is stale once the team changed: close it so the
      // refreshed list shows who is still there. Other errors keep it open
      // for a retry.
      if (teamChanged) onClose();
    },
  });

  return (
    <ConfirmAction
      tone="default"
      title={t("team.transferTitle")}
      confirmLabel={t("team.transferConfirm")}
      pending={transferMutation.isPending}
      onClose={onClose}
      onConfirm={() => transferMutation.mutate()}
    >
      <p>
        <b data-ph-mask>{displayName}</b> {t("team.transferBody1")}
      </p>
      <p>{t("team.transferBody2")}</p>
    </ConfirmAction>
  );
}
