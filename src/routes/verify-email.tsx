import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Btn, Spinner } from "@/client/components/optic";
import {
  AuthPageCard,
  AuthPageShell,
  authRedirectSearchSchema,
} from "@/client/features/auth/AuthPage";
import { captureClientEvent } from "@/client/lib/posthog";
import { authClient, useSession } from "@/lib/auth-client";
import {
  isEmailVerificationBypassed,
  isHostedClientAuthMode,
} from "@/lib/auth-mode";
import { getSignInSearch, normalizeAuthRedirect } from "@/lib/auth-redirect";
import { z } from "zod";
import { wordmarkPreloadLinks } from "@/client/components/Wordmark";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

const verificationIssueSchema = z
  .enum(["invalid_token", "token_expired", "user_not_found", "unknown"])
  .catch("unknown");

const verifyEmailSearchSchema = authRedirectSearchSchema.extend({
  error: z.string().optional(),
  email: z.string().optional(),
});

export const Route = createFileRoute("/verify-email")({
  head: () => ({
    ...pageHeadKey("pageTitle.verifyEmail"),
    links: wordmarkPreloadLinks,
  }),
  validateSearch: verifyEmailSearchSchema,
  component: VerifyEmailPage,
});

function getVerificationErrorMessage(
  error: string | undefined,
  t: ReturnType<typeof useT>,
) {
  switch ((error ?? "").toLowerCase()) {
    case "invalid_token":
      return t("auth.invalidLink");
    case "token_expired":
      return t("auth.expiredLink");
    case "user_not_found":
      return t("auth.accountNotFound");
    default:
      return error ? t("auth.couldNotConfirmRetry") : null;
  }
}

function getVerifyEmailPageCopy({
  isHostedMode,
  errorMessage,
  isPending,
  isRedirecting,
  email,
  t,
}: {
  isHostedMode: boolean;
  errorMessage: string | null;
  isPending: boolean;
  isRedirecting: boolean;
  email: string | undefined;
  t: ReturnType<typeof useT>;
}) {
  if (!isHostedMode) {
    return {
      title: t("auth.verifyEmail"),
      helperText: t("auth.verifyEmailUnavailable"),
    };
  }

  // The reason sits where every auth page explains itself, like an expired
  // reset link; the card below offers the way out.
  if (errorMessage) {
    return {
      title: t("auth.couldNotConfirmEmail"),
      helperText: errorMessage,
    };
  }

  if (isRedirecting) {
    return {
      title: t("auth.emailConfirmed"),
      helperText: t("auth.emailConfirmedHelper"),
    };
  }

  if (isPending) {
    return {
      title: t("auth.verifyEmail"),
      helperText: t("auth.checkingConfirmation"),
    };
  }

  // Default: the user just signed up (or reloaded this page) and still needs to
  // click the verification link. There is never a sign-in CTA here — an
  // unverified hosted user would be bounced straight back by the verification
  // gate.
  return {
    title: t("auth.verifyYourEmail"),
    helperText: email
      ? t("auth.verifySentToEmail", { email })
      : t("auth.checkInbox"),
  };
}

function VerifyEmailPage() {
  const t = useT();
  const search = Route.useSearch();
  const redirectTo = normalizeAuthRedirect(search.redirect);
  const isHostedMode = isHostedClientAuthMode();
  const { data: session, isPending } = useSession();
  const bypassEmailVerification = isEmailVerificationBypassed();
  const errorMessage = getVerificationErrorMessage(search.error, t);
  const verificationIssueType = search.error
    ? verificationIssueSchema.parse(search.error)
    : null;
  const email = search.email ?? session?.user?.email;
  const isVerified = !!session?.user?.emailVerified;
  const [isResending, setIsResending] = useState(false);
  // Verified (or bypass) users are sent on to the app by the effect below; until
  // that lands we show the redirecting state instead of the resend prompt.
  const isRedirecting =
    isVerified || (bypassEmailVerification && Boolean(session?.user?.id));
  const isWaiting = !errorMessage && (isPending || isRedirecting);
  // A broken or expired link gets a new email the same way as the first one;
  // only an account that no longer exists can't.
  const canResend =
    Boolean(email) && verificationIssueType !== "user_not_found";
  const pageCopy = getVerifyEmailPageCopy({
    isHostedMode,
    errorMessage,
    isPending,
    isRedirecting,
    email,
    t,
  });

  useEffect(() => {
    if (
      isPending ||
      (!isVerified && !(bypassEmailVerification && session?.user?.id))
    ) {
      return;
    }

    if (isVerified) {
      captureClientEvent("auth:verification_success", {
        redirect_to: redirectTo,
      });
    }

    // Full page reload instead of client-side navigation: the auth→app
    // transition needs a clean server-side load so that all server function
    // handlers are freshly registered (client-side nav during Vite HMR can
    // hit the server before updated handlers are ready, causing
    // "action is not a function" errors).
    window.location.replace(redirectTo);
  }, [
    bypassEmailVerification,
    isPending,
    isVerified,
    redirectTo,
    session?.user?.id,
  ]);

  useEffect(() => {
    if (!verificationIssueType) {
      return;
    }

    captureClientEvent("auth:verification_issue", {
      issue_type: verificationIssueType,
    });
  }, [verificationIssueType]);

  async function handleResend() {
    if (!email) return;
    setIsResending(true);
    try {
      const callbackURL = new URL("/verify-email", window.location.origin);
      if (redirectTo !== "/")
        callbackURL.searchParams.set("redirect", redirectTo);
      const result = await authClient.sendVerificationEmail({
        email,
        callbackURL: callbackURL.toString(),
      });
      if (result.error) {
        toast.error(t("auth.resendEmailError"));
        return;
      }
      captureClientEvent("auth:verification_resend");
      toast.success(t("auth.newEmailOnWay"));
    } catch {
      toast.error(t("auth.resendEmailErrorRetry"));
    } finally {
      setIsResending(false);
    }
  }

  return (
    <AuthPageShell>
      <AuthPageCard
        title={pageCopy.title}
        helperText={pageCopy.helperText}
        footer={
          <p>
            <Link
              to="/sign-in"
              search={getSignInSearch(redirectTo)}
              className="o-auth-link o-auth-link-quiet"
            >
              {t("auth.backToSignIn")}
            </Link>
          </p>
        }
      >
        {!isHostedMode ? null : isWaiting ? (
          <div className="flex justify-center py-4">
            <Spinner label={t("auth.loading")} />
          </div>
        ) : canResend ? (
          <Btn
            size="lg"
            className="w-full"
            pending={isResending}
            onClick={() => void handleResend()}
          >
            {isResending ? t("auth.sendingEmail") : t("auth.resendEmail")}
          </Btn>
        ) : null}
      </AuthPageCard>
    </AuthPageShell>
  );
}
