import { useState } from "react";
import { useT } from "@/client/i18n/I18nProvider";
import { captureClientEvent } from "@/client/lib/posthog";
import { authClient } from "@/lib/auth-client";
import { toAuthCallbackURL } from "@/lib/auth-redirect";
import type { SignupSource } from "@/shared/signup-source";

const PROVIDER_LABELS = { google: "Google", chatgpt: "ChatGPT" };

/** Starts Google or ChatGPT sign-in: a full-page redirect to the provider. */
export function useSocialAuth(
  provider: keyof typeof PROVIDER_LABELS,
  {
    redirectTo,
    postSignupRedirect,
    signupSource,
  }: {
    redirectTo: string;
    postSignupRedirect?: string;
    signupSource?: SignupSource;
  },
) {
  const t = useT();
  const [isStarting, setIsStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isSignUp = postSignupRedirect !== undefined;

  async function start() {
    setError(null);
    setIsStarting(true);
    try {
      captureClientEvent(
        isSignUp
          ? `auth:sign_up_${provider}_start`
          : `auth:sign_in_${provider}_start`,
        { redirect_to: redirectTo },
      );
      const destination = {
        ...(signupSource && Object.keys(signupSource).length
          ? { additionalData: { signupSource } }
          : {}),
        callbackURL: toAuthCallbackURL(redirectTo),
        ...(isSignUp
          ? {
              newUserCallbackURL: toAuthCallbackURL(postSignupRedirect),
              requestSignUp: true,
            }
          : {}),
      };
      const result = await authClient.signIn.social({
        provider,
        ...destination,
      });
      if (!result.error) return;
      setError(result.error.message || fallbackMessage);
    } catch {
      setError(fallbackMessage);
    }
    setIsStarting(false);
  }

  const fallbackMessage = t(
    isSignUp ? "auth.socialSignUpUnavailable" : "auth.socialSignInUnavailable",
    { provider: PROVIDER_LABELS[provider] },
  );

  return { isStarting, error, start, clearError: () => setError(null) };
}
