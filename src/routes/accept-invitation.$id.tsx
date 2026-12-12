import { useQuery } from "@tanstack/react-query";
import { cn } from "cn";
import { Btn, btnClass, Spinner } from "@/client/components/optic";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { AuthPageCard, AuthPageShell } from "@/client/features/auth/AuthPage";
import { Note } from "@/client/features/settings/optic/layout";
import { clearLastProjectId } from "@/client/lib/active-project";
import { captureClientEvent } from "@/client/lib/posthog";
import { authClient, signOutAndRedirect, useSession } from "@/lib/auth-client";
import { usesBetterAuthClient } from "@/lib/auth-mode";
import { wordmarkPreloadLinks } from "@/client/components/Wordmark";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

export const Route = createFileRoute("/accept-invitation/$id")({
  head: () => ({
    ...pageHeadKey("pageTitle.acceptInvitation"),
    links: wordmarkPreloadLinks,
  }),
  beforeLoad: () => {
    if (!usesBetterAuthClient()) {
      throw notFound();
    }
  },
  component: AcceptInvitationPage,
});

function AcceptInvitationPage() {
  const t = useT();
  const { id } = Route.useParams();
  const { data: session, isPending: isSessionPending } = useSession();

  return (
    <AuthPageShell>
      {isSessionPending ? (
        <Spinner label={t("common.loading")} />
      ) : session?.user ? (
        <InvitationCard invitationId={id} userEmail={session.user.email} />
      ) : (
        <SignedOutInvitationCard invitationId={id} />
      )}
    </AuthPageShell>
  );
}

// getInvitation requires a session matching the invited email, so a
// logged-out visitor gets a generic shell — no invitation details are
// exposed pre-auth by design.
function SignedOutInvitationCard({ invitationId }: { invitationId: string }) {
  const t = useT();
  const redirect = `/accept-invitation/${invitationId}`;

  return (
    <AuthPageCard title={t("auth.invitation.invitedTitle")}>
      <p className="o-auth-text">{t("auth.invitation.signedOutBody")}</p>
      <div className="flex flex-col gap-2">
        <Link
          to="/sign-up"
          search={{ redirect }}
          className={cn(btnClass("secondary", "lg"), "w-full")}
        >
          {t("auth.createAccount")}
        </Link>
        <Link
          to="/sign-in"
          search={{ redirect }}
          className={cn(btnClass("quiet", "lg"), "w-full")}
        >
          {t("auth.signIn")}
        </Link>
      </div>
    </AuthPageCard>
  );
}

function InvitationCard({
  invitationId,
  userEmail,
}: {
  invitationId: string;
  userEmail: string;
}) {
  const t = useT();
  const [pendingAction, setPendingAction] = useState<
    "accept" | "decline" | null
  >(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [declined, setDeclined] = useState(false);

  const invitationQuery = useQuery({
    queryKey: ["invitation", invitationId],
    queryFn: async () => {
      const result = await authClient.organization.getInvitation({
        query: { id: invitationId },
      });
      if (result.error) {
        throw new Error(result.error.message || t("auth.invitation.notFound"));
      }
      return result.data;
    },
    retry: false,
  });

  async function handleAccept() {
    setActionError(null);
    setPendingAction("accept");
    try {
      const accepted = await authClient.organization.acceptInvitation({
        invitationId,
      });
      if (accepted.error) {
        setActionError(t("auth.invitation.acceptError"));
        setPendingAction(null);
        return;
      }

      // Accepting updates the session row but not the session cookie cache;
      // setActive refreshes the cookie so the app opens in the joined org
      // immediately instead of after the cache expires. The invitation is
      // already accepted here, so a failed refresh must not report otherwise.
      await authClient.organization
        .setActive({
          organizationId: accepted.data.invitation.organizationId,
        })
        .catch(() => undefined);
      captureClientEvent("team:invitation_accept");
      // Full navigation: every cached query in this tab, and the remembered
      // project, belong to the old workspace.
      clearLastProjectId();
      window.location.assign("/");
    } catch {
      setActionError(t("auth.invitation.acceptErrorRetry"));
      setPendingAction(null);
    }
  }

  async function handleDecline() {
    setActionError(null);
    setPendingAction("decline");
    try {
      const result = await authClient.organization.rejectInvitation({
        invitationId,
      });
      if (result.error) {
        setActionError(t("auth.invitation.declineError"));
        setPendingAction(null);
        return;
      }
      captureClientEvent("team:invitation_decline");
      setDeclined(true);
    } catch {
      setActionError(t("auth.invitation.declineErrorRetry"));
      setPendingAction(null);
    }
  }

  if (invitationQuery.isPending) {
    return (
      <AuthPageCard title={t("auth.invitation.checkingTitle")}>
        <div className="flex justify-center py-4">
          <Spinner label={t("common.loading")} />
        </div>
      </AuthPageCard>
    );
  }

  if (invitationQuery.isError) {
    return (
      <AuthPageCard title={t("auth.invitation.unavailableTitle")}>
        <p className="o-auth-text">
          {t("auth.invitation.unavailableBody", { email: userEmail })}
        </p>
        <p className="o-auth-text">{t("auth.invitation.unavailableHelp")}</p>
        <div className="flex flex-col gap-2">
          <Btn
            size="lg"
            className="w-full"
            onClick={() => {
              // Signs out, then lands on sign-in with a redirect back to this
              // invitation (staying signed in would bounce straight back here).
              signOutAndRedirect();
            }}
          >
            {t("auth.invitation.useDifferentAccount")}
          </Btn>
          <Link to="/" className={cn(btnClass("quiet", "lg"), "w-full")}>
            {t("auth.invitation.goDashboard")}
          </Link>
        </div>
      </AuthPageCard>
    );
  }

  if (declined) {
    return (
      <AuthPageCard title={t("auth.invitation.declinedTitle")}>
        <p className="o-auth-text">
          {t("auth.invitation.declinedBody", {
            organization: invitationQuery.data.organizationName,
          })}
        </p>
        <Link to="/" className={cn(btnClass("quiet", "lg"), "w-full")}>
          {t("auth.invitation.goDashboard")}
        </Link>
      </AuthPageCard>
    );
  }

  return (
    <AuthPageCard title={t("auth.invitation.joinTitle")}>
      <p className="o-auth-text">
        {t("auth.invitation.joinBody", {
          inviter: invitationQuery.data.inviterEmail,
          organization: invitationQuery.data.organizationName,
        })}
      </p>
      {actionError ? <Note tone="bad">{actionError}</Note> : null}
      <div className="flex flex-col gap-2">
        <Btn
          size="lg"
          className="w-full"
          pending={pendingAction === "accept"}
          disabled={pendingAction !== null}
          onClick={() => void handleAccept()}
        >
          {pendingAction === "accept"
            ? t("auth.invitation.accepting")
            : t("auth.invitation.accept")}
        </Btn>
        <Btn
          variant="quiet"
          size="lg"
          className="w-full"
          pending={pendingAction === "decline"}
          disabled={pendingAction !== null}
          onClick={() => void handleDecline()}
        >
          {pendingAction === "decline"
            ? t("auth.invitation.declining")
            : t("auth.invitation.decline")}
        </Btn>
      </div>
    </AuthPageCard>
  );
}
