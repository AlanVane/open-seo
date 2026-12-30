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
import { DeleteAccountAlert } from "./DeleteAccountAlert";
import { Note, Row, Section } from "./optic/layout";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientT } from "@/client/i18n/getClientT";

const DAY_MS = 24 * 60 * 60 * 1000;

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
    ...(charge.pastDue
      ? ["end its unpaid plan now", "stop retrying the payment"]
      : charge.renews
        ? [t("settings.cancelPlan")]
        : []),
    ...(charge.autoReload ? [t("settings.disableAutoReload")] : []),
  ];
  return t("settings.billingStop", {
    organization: charge.organizationName,
    actions: actions.join(t("settings.and")),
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
  const [step, setStep] = useState<"alert" | "confirm" | null>(null);
  const { data: session } = useSession();
  const email = session?.user.email ?? "";
  const close = () => setStep(null);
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
          onClick={() => setStep("alert")}
        >
          {t("settings.deleteAccount")}
        </Btn>
      </Row>

      {step && status ? (
        status.blockers.length > 0 ? (
          <BlockedDialog status={status} onClose={close} />
        ) : step === "alert" ? (
          <DeleteAccountAlert
            email={email}
            projects={status.projects}
            deletionDate={formatDeletionDate(
              new Date(
                Date.now() + status.deletionDelayDays * DAY_MS,
              ).toISOString(),
            )}
            onClose={close}
            onContinue={() => setStep("confirm")}
          />
        ) : !status.signedInRecently ? (
          <ConfirmAction
            title="Sign in again to delete your account"
            confirmLabel={t("settings.signOut")}
            onClose={close}
            onConfirm={() => signOutAndRedirect()}
          >
            <p>
              We need to check it&apos;s really you before we delete your entire
              account and all its projects.
            </p>
            <p>
              Sign out, sign back in, then click Delete account on this page
              again within 15 minutes.
            </p>
          </ConfirmAction>
        ) : (
          <DeleteAccountDialog status={status} email={email} onClose={close} />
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
  email,
  onClose,
}: {
  status: Status;
  email: string;
  onClose: () => void;
}) {
  const t = useT();
  const queryClient = useQueryClient();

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
      {status.canKeepAccount
        ? " To undo this before the deletion date, sign in and click Keep my account."
        : null}
    </ConfirmAction>
  );
}
