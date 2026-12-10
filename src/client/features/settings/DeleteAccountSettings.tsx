import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  getErrorCode,
  getStandardErrorMessage,
} from "@/client/lib/error-messages";
import { signOutAndRedirect, useSession } from "@/lib/auth-client";
import {
  getAccountDeletionStatus,
  requestAccountDeletion,
} from "@/serverFunctions/account-deletion";
import { formatDeletionDate } from "@/shared/account-deletion";
import { Btn, ConfirmAction, GlassDialog } from "@/client/components/optic";
import { Note, Row, Section } from "./optic/layout";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientT } from "@/client/i18n/getClientT";

type Status = Awaited<ReturnType<typeof getAccountDeletionStatus>>;

function blockerText(blocker: Status["blockers"][number]) {
  const t = getClientT();
  return t("settings.ownerBlocker", {
    organization: blocker.organizationName,
    members: t(
      blocker.otherMemberCount === 1
        ? "settings.oneOtherMember"
        : "settings.otherMembers",
      { count: blocker.otherMemberCount },
    ),
  });
}

function billingText(charge: Status["billingToStop"][number]) {
  const t = getClientT();
  const actions = [
    charge.renewingPlan ? t("settings.cancelPlan") : null,
    charge.autoReload ? t("settings.disableAutoReload") : null,
  ]
    .filter(Boolean)
    .join(t("settings.and"));
  return t("settings.billingStop", {
    organization: charge.organizationName,
    actions,
  });
}

function deletionErrorMessage(error: unknown) {
  const t = getClientT();
  switch (getErrorCode(error)) {
    case "FORBIDDEN":
      return t("settings.deleteForbidden");
    case "VALIDATION_ERROR":
      return t("settings.deleteValidation");
    case "CONFLICT":
      return t("settings.deleteConflict");
    default:
      return getStandardErrorMessage(error);
  }
}

export function DeleteAccountSettings() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const statusQuery = useQuery({
    queryKey: ["accountDeletionStatus"],
    queryFn: () => getAccountDeletionStatus(),
    // The fresh sign-in window runs out while the page sits open.
    staleTime: 0,
  });
  const status = statusQuery.data;

  return (
    <Section title={t("settings.deleteAccount")}>
      <Row
        label={t("settings.deleteYourAccount")}
        description={t("settings.deleteAccountDescription", {
          delay: status
            ? t("settings.daysCount", {
                count: status.deletionDelayDays,
              })
            : t("settings.twoWeeks"),
        })}
      >
        <Btn
          variant="danger"
          size="sm"
          disabled={!status}
          onClick={() => setOpen(true)}
        >
          {t("settings.deleteAccount")}
        </Btn>
      </Row>

      {open && status ? (
        status.blockers.length > 0 ? (
          <BlockedDialog status={status} onClose={() => setOpen(false)} />
        ) : !status.signedInRecently ? (
          <ConfirmAction
            tone="default"
            title={t("settings.signInAgain")}
            confirmLabel={t("settings.signOut")}
            onClose={() => setOpen(false)}
            onConfirm={() => signOutAndRedirect()}
          >
            {t("settings.signInAgainBody")}
          </ConfirmAction>
        ) : (
          <DeleteAccountDialog status={status} onClose={() => setOpen(false)} />
        )
      ) : null}
    </Section>
  );
}

function BlockedDialog({
  status,
  onClose,
}: {
  status: Status;
  onClose: () => void;
}) {
  const t = useT();
  return (
    <GlassDialog
      title={t("settings.cannotDelete")}
      onClose={onClose}
      description={
        <ul>
          {status.blockers.map((blocker) => (
            <li key={blocker.organizationName}>{blockerText(blocker)}</li>
          ))}
        </ul>
      }
    >
      <div className="o-dialog-actions">
        <Btn onClick={onClose}>{t("settings.close")}</Btn>
      </div>
    </GlassDialog>
  );
}

function DeleteAccountDialog({
  status,
  onClose,
}: {
  status: Status;
  onClose: () => void;
}) {
  const t = useT();
  const queryClient = useQueryClient();
  const { data: session } = useSession();
  const email = session?.user.email ?? "";

  const mutation = useMutation({
    mutationFn: (confirmEmail: string) =>
      requestAccountDeletion({ data: { confirmEmail } }),
    onSuccess: ({ deleteAfter }) => {
      toast.success(
        t("settings.deleteScheduled", {
          date: formatDeletionDate(deleteAfter),
        }),
      );
      signOutAndRedirect();
    },
    onError: (error) => {
      toast.error(deletionErrorMessage(error));
      // A blocker or an expired sign-in found by the server: reopening the
      // dialog shows the explanation.
      void queryClient.invalidateQueries({
        queryKey: ["accountDeletionStatus"],
      });
      onClose();
    },
  });

  return (
    <ConfirmAction
      title={t("settings.deleteTitle")}
      confirmLabel={t("settings.deleteAccount")}
      pending={mutation.isPending}
      typeToConfirm={email}
      typeLabel={t("settings.typeEmail")}
      onClose={onClose}
      onConfirm={(typed) => mutation.mutate(typed)}
      extra={
        status.billingToStop.length > 0 ? (
          <Note tone="warn">
            <p>
              <b>{t("settings.deletingStopsBilling")}</b>
            </p>
            <ul className="o-ws-bullets">
              {status.billingToStop.map((charge) => (
                <li key={charge.organizationName}>{billingText(charge)}</li>
              ))}
            </ul>
            <p>{t("settings.canceledPlan")}</p>
          </Note>
        ) : null
      }
    >
      {t("settings.deleteConfirmation")}
    </ConfirmAction>
  );
}
