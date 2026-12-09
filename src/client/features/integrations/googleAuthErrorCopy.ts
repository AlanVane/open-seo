import { ACCOUNT_DELETION_SCHEDULED_ERROR } from "@/shared/account-deletion";
import { CHATGPT_EMAIL_NOT_VERIFIED_CODE } from "@/shared/chatgpt-sign-in";
import { SIGN_UP_EMAIL_REFUSED_CODE } from "@/shared/sign-up-email";
import { DEFAULT_LOCALE } from "@/shared/i18n";
import { translate, type MessageKey } from "@/shared/i18n/messages";

type Translate = (
  key: MessageKey,
  params?: Record<string, string | number>,
) => string;

const englishT: Translate = (key, params) =>
  translate(DEFAULT_LOCALE, key, params);

/**
 * Plain-language copy for OAuth failures, shared by the connect-surface
 * inline alert (GoogleLinkErrorAlert) and the /auth-error fallback page.
 * `code` is the `error` query param on the redirect: the provider's own error
 * code (access_denied), or one set by googleOAuth.ts / Better Auth.
 *
 * `providerLabel` ("Search Console" / "Google Analytics") is set when the
 * failure came from a connect flow; without it the copy reads as a sign-in
 * failure. The error page can't tell a Google sign-in from a ChatGPT one, so
 * that copy names neither.
 */
export function googleAuthErrorCopy(
  code: string,
  providerLabel?: string,
  t: Translate = englishT,
): { title: string; description: string } {
  const what = providerLabel
    ? t("auth.error.connection", { provider: providerLabel })
    : t("auth.error.signIn");
  const provider = providerLabel ?? t("auth.error.theProvider");

  switch (code) {
    case ACCOUNT_DELETION_SCHEDULED_ERROR:
      return {
        title: t("auth.error.accountDeletionScheduled.title"),
        description: t("auth.error.accountDeletionScheduled.description"),
      };
    // Sign-in with Google or ChatGPT reached an existing account it may not
    // be attached to: the provider hasn't verified the email, or the account
    // never confirmed its own.
    case "account_not_linked":
      return {
        title: t("auth.error.accountNotLinked.title"),
        description: t("auth.error.accountNotLinked.description"),
      };
    case CHATGPT_EMAIL_NOT_VERIFIED_CODE:
      return {
        title: t("auth.error.chatGptEmailNotVerified.title"),
        description: t("auth.error.chatGptEmailNotVerified.description"),
      };
    case SIGN_UP_EMAIL_REFUSED_CODE:
      return {
        title: t("auth.error.signUpEmailRefused.title"),
        description: t("auth.error.signUpEmailRefused.description"),
      };
    case "state_mismatch":
      return {
        title: t("auth.error.stateMismatch.title", { what }),
        description: t("auth.error.stateMismatch.description"),
      };
    case "access_denied":
      return {
        title: t("auth.error.accessDenied.title", { what }),
        description: t("auth.error.accessDenied.description"),
      };
    case "scope_not_granted":
      return {
        title: t("auth.error.scopeNotGranted.title", { what }),
        description: t("auth.error.scopeNotGranted.description", {
          provider: providerLabel ?? "Google",
        }),
      };
    case "connection_save_failed":
      return {
        title: t("auth.error.connectionSaveFailed.title", { what }),
        description: t("auth.error.connectionSaveFailed.description"),
      };
    default:
      return {
        title: t("auth.error.generic.title", { what }),
        description: t("auth.error.generic.description", { provider }),
      };
  }
}
