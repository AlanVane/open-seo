/* eslint-disable max-lines-per-function -- the sign-up form keeps its social auth, email form and redirect state colocated */
import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { PageLoading } from "@/client/components/Spinner";
import { useAppForm } from "@/client/components/form/useAppForm";
import { Btn } from "@/client/components/optic";
import {
  AuthPageCard,
  AuthMethodChooser,
  TermsAgreementNotice,
  signUpPlanSearchSchema,
  useAuthPageState,
} from "@/client/features/auth/AuthPage";
import {
  TURNSTILE_SITE_KEY,
  TurnstileWidget,
  useTurnstileCaptcha,
} from "@/client/features/auth/TurnstileWidget";
import { createPasswordSchema } from "@/client/features/auth/passwordSchema";
import { signUpStatusQueryOptions } from "@/client/features/auth/signUpStatus";
import { useSocialAuth } from "@/client/features/auth/useSocialAuth";
import { getFormError } from "@/client/lib/forms";
import { captureClientEvent } from "@/client/lib/posthog";
import { authClient } from "@/lib/auth-client";
import {
  getExistingAccountRedirect,
  getSignInSearch,
  getVerifyEmailSearch,
  toAuthCallbackURL,
} from "@/lib/auth-redirect";
import { z } from "zod";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
] as const;

export const Route = createFileRoute("/_auth/sign-up")({
  head: () => pageHeadKey("pageTitle.signUp"),
  validateSearch: signUpPlanSearchSchema.extend({
    // A site checked with the marketing site's free tool; onboarding
    // prefills it, and the website step validates it on save.
    domain: z.string().optional().catch(undefined),
    // An ad's campaign tags, which the marketing site's landing pages carry
    // onto the sign-up link. Passed on through the post-signup redirect so the
    // server can save the campaign on the new account.
    utm_source: z.string().optional().catch(undefined),
    utm_medium: z.string().optional().catch(undefined),
    utm_campaign: z.string().optional().catch(undefined),
    utm_content: z.string().optional().catch(undefined),
    // The method a visitor already picked on the marketing site's ad landing
    // page, so they don't have to pick it again here.
    method: z.enum(["google", "email"]).optional().catch(undefined),
  }),
  component: SignUpPage,
});

function buildSignUpSchema(t: ReturnType<typeof useT>) {
  const passwordSchema = createPasswordSchema(t);
  return z
    .object({
      email: z.string().trim().email(t("auth.errorEmail")),
      password: passwordSchema,
      confirmPassword: z.string(),
    })
    .refine((value) => value.password === value.confirmPassword, {
      message: t("auth.errorPasswordMismatch"),
      path: ["confirmPassword"],
    });
}

function SignUpPage() {
  const t = useT();
  const signUpSchema = useMemo(() => buildSignUpSchema(t), [t]);
  const search = Route.useSearch();
  const navigate = useNavigate();
  const { redirectTo, isHostedMode, isBetterAuthMode, chatGptEnabled } =
    useAuthPageState(search.redirect);
  // Google or ChatGPT signing in to an account that already exists goes here;
  // a new account goes to postSignupRedirect.
  const existingAccountRedirect = getExistingAccountRedirect(
    redirectTo,
    search.plan,
  );
  const onboardingSearch = new URLSearchParams();
  if (search.domain) onboardingSearch.set("domain", search.domain);
  for (const name of UTM_PARAMS) {
    const value = search[name];
    if (value) onboardingSearch.set(name, value);
  }
  const postSignupRedirect =
    redirectTo !== "/"
      ? redirectTo
      : onboardingSearch.size > 0
        ? `/onboarding?${onboardingSearch.toString()}`
        : "/onboarding";
  const [showEmailForm, setShowEmailForm] = useState(search.method === "email");
  const google = useSocialAuth("google", {
    redirectTo: existingAccountRedirect,
    postSignupRedirect,
  });
  const chatGpt = useSocialAuth("chatgpt", {
    redirectTo: existingAccountRedirect,
    postSignupRedirect,
  });

  // Sent from a "Continue with Google" button: go straight to Google. `method`
  // leaves the URL first, so Back from Google's page shows the buttons here
  // instead of opening Google again.
  const startedGoogle = useRef(false);
  useEffect(() => {
    if (search.method !== "google" || !isHostedMode || startedGoogle.current) {
      return;
    }
    startedGoogle.current = true;
    void navigate({
      to: "/sign-up",
      search: { ...search, method: undefined },
      replace: true,
    });
    void google.start();
  }, [google, isHostedMode, navigate, search]);
  // The standalone Docker edition: no Google, no email verification, and the
  // server accepts a sign-up only for the first account or an invited address
  // (src/server/standalone/sign-up.ts).
  const standalone = isBetterAuthMode && !isHostedMode;
  const invited = redirectTo.startsWith("/accept-invitation/");
  const signUpStatus = useQuery({
    ...signUpStatusQueryOptions(),
    enabled: standalone,
  });
  const firstAccount = signUpStatus.data?.firstAccount === true;
  const emailFormVisible = showEmailForm || standalone;

  // Turnstile is active only in hosted mode with a configured site key.
  const isTurnstileEnabled = isHostedMode && Boolean(TURNSTILE_SITE_KEY);
  const captcha = useTurnstileCaptcha();

  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: signUpSchema,
    },
    onSubmit: async ({ formApi, value }) => {
      const captchaToken = captcha.tokenRef.current;
      try {
        const email = value.email.trim();
        captureClientEvent("auth:sign_up_submit", {
          redirect_to: redirectTo,
        });
        const verificationCallbackURL = new URL(
          "/verify-email",
          window.location.origin,
        );
        const verificationSearch = getVerifyEmailSearch(
          undefined,
          postSignupRedirect,
        );
        if (verificationSearch.redirect) {
          verificationCallbackURL.searchParams.set(
            "redirect",
            verificationSearch.redirect,
          );
        }
        const result = await authClient.signUp.email({
          name: email.split("@")[0] || "OpenSEO User",
          email,
          password: value.password,
          callbackURL: verificationCallbackURL.toString(),
          ...(isTurnstileEnabled && captchaToken
            ? {
                fetchOptions: {
                  headers: { "x-captcha-response": captchaToken },
                },
              }
            : {}),
        });

        if (result.error) {
          // Turnstile tokens are single-use; re-challenge so a retry can succeed.
          if (isTurnstileEnabled) captcha.reset();
          formApi.setErrorMap({
            onSubmit: {
              form: t("auth.unableToCreateAccount"),
              fields: {},
            },
          });
          return;
        }

        captureClientEvent("auth:sign_up_success", {
          redirect_to: redirectTo,
        });
        if (standalone) {
          // Nothing to verify here, and autoSignIn is off so the operator's
          // create-user never mints a session: sign in explicitly, and the
          // layout sends the new session to redirectTo.
          const signedIn = await authClient.signIn.email({
            email,
            password: value.password,
            callbackURL: toAuthCallbackURL(redirectTo),
          });
          if (signedIn.error) {
            formApi.setErrorMap({
              onSubmit: {
                form: t("auth.accountCreatedSignIn"),
                fields: {},
              },
            });
          }
          return;
        }
        void navigate({
          to: "/verify-email",
          search: getVerifyEmailSearch(email, postSignupRedirect),
          replace: true,
        });
      } catch {
        if (isTurnstileEnabled) captcha.reset();
        formApi.setErrorMap({
          onSubmit: {
            form: t("auth.unableToCreateAccountRetry"),
            fields: {},
          },
        });
      }
    },
  });

  if (standalone && !firstAccount && !invited) {
    if (signUpStatus.isPending) return <PageLoading />;
    return (
      <AuthPageCard
        title={t("auth.registrationClosed")}
        helperText={t("auth.registrationClosedHelper")}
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
        {null}
      </AuthPageCard>
    );
  }

  return (
    <AuthPageCard
      title={
        firstAccount
          ? t("auth.createAdminAccount")
          : t("auth.createYourAccount")
      }
      helperText={
        firstAccount
          ? t("auth.createAdminHelper")
          : invited
            ? t("auth.invitedHelper")
            : isHostedMode
              ? "Keyword research, rank tracking, site audits and AI visibility, all in one tool."
              : undefined
      }
      footer={
        standalone ? (
          firstAccount ? null : (
            <p>
              {t("auth.alreadyHaveAccount")}{" "}
              <Link
                to="/sign-in"
                search={getSignInSearch(redirectTo)}
                className="o-auth-link"
              >
                {t("auth.signIn")}
              </Link>
            </p>
          )
        ) : isHostedMode ? (
          showEmailForm ? (
            <button
              type="button"
              className="o-auth-link"
              onClick={() => {
                setShowEmailForm(false);
                google.clearError();
              }}
            >
              {t("auth.backToSignUp")}
            </button>
          ) : (
            <p>
              {t("auth.alreadyHaveAccount")}{" "}
              <Link
                to="/sign-in"
                search={getSignInSearch(redirectTo)}
                className="o-auth-link"
              >
                {t("auth.signIn")}
              </Link>
            </p>
          )
        ) : null
      }
    >
      {!emailFormVisible ? (
        <>
          <AuthMethodChooser
            googleLabel={t("auth.continueWithGoogle")}
            disabled={!isHostedMode}
            google={google}
            chatGpt={chatGptEnabled ? chatGpt : undefined}
            onContinueWithEmail={() => {
              setShowEmailForm(true);
              google.clearError();
              chatGpt.clearError();
            }}
          />
          {isHostedMode ? (
            <TermsAgreementNotice action={t("auth.byContinuing")} />
          ) : null}
          {(google.error ?? chatGpt.error) ? (
            <p className="o-auth-error">{google.error ?? chatGpt.error}</p>
          ) : null}
        </>
      ) : (
        <form.AppForm>
          <form.Form className="space-y-4">
            <form.AppField name="email">
              {(field) => (
                <field.TextField
                  label={t("auth.emailAddress")}
                  hideLabel
                  type="email"
                  placeholder={t("auth.emailPlaceholder")}
                  autoComplete="email"
                  required
                />
              )}
            </form.AppField>
            <form.AppField name="password">
              {(field) => (
                <field.TextField
                  label={t("auth.password")}
                  hideLabel
                  type="password"
                  placeholder={t("auth.passwordPlaceholder")}
                  autoComplete="new-password"
                  required
                />
              )}
            </form.AppField>
            <form.AppField name="confirmPassword">
              {(field) => (
                <field.TextField
                  label={t("auth.confirmPassword")}
                  hideLabel
                  type="password"
                  placeholder={t("auth.confirmPasswordPlaceholder")}
                  autoComplete="new-password"
                  required
                />
              )}
            </form.AppField>

            {isTurnstileEnabled ? (
              <TurnstileWidget
                onToken={captcha.onToken}
                resetNonce={captcha.resetNonce}
              />
            ) : null}

            <form.Subscribe
              selector={(state) => ({
                submitError: state.errorMap.onSubmit,
                isSubmitting: state.isSubmitting,
              })}
            >
              {({ submitError, isSubmitting }) => {
                const errorMessage = getFormError(submitError);
                return (
                  <>
                    {errorMessage ? (
                      <p className="o-auth-error">{errorMessage}</p>
                    ) : null}
                    <Btn
                      type="submit"
                      size="lg"
                      className="w-full"
                      pending={isSubmitting}
                      disabled={isTurnstileEnabled && !captcha.hasToken}
                    >
                      {isSubmitting
                        ? t("auth.creatingAccount")
                        : t("auth.createAccount")}
                    </Btn>
                    {isHostedMode ? (
                      <TermsAgreementNotice
                        action={t("auth.byCreatingAccount")}
                      />
                    ) : null}
                  </>
                );
              }}
            </form.Subscribe>
          </form.Form>
        </form.AppForm>
      )}
    </AuthPageCard>
  );
}
