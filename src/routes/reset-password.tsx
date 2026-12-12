import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { useAppForm } from "@/client/components/form/useAppForm";
import { cn } from "cn";
import { Btn, btnClass } from "@/client/components/optic";
import {
  AuthPageCard,
  AuthPageShell,
  authRedirectSearchSchema,
} from "@/client/features/auth/AuthPage";
import { Note } from "@/client/features/settings/optic/layout";
import { createPasswordSchema } from "@/client/features/auth/passwordSchema";
import { getFormError } from "@/client/lib/forms";
import { authClient } from "@/lib/auth-client";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import { getSignInSearch, normalizeAuthRedirect } from "@/lib/auth-redirect";
import { z } from "zod";
import { wordmarkPreloadLinks } from "@/client/components/Wordmark";
import { pageHeadKey } from "@/client/lib/pageHead";
import { useT } from "@/client/i18n/I18nProvider";

const resetPasswordSearchSchema = authRedirectSearchSchema.extend({
  error: z.string().optional(),
  token: z.string().optional(),
});

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    ...pageHeadKey("pageTitle.resetPassword"),
    links: wordmarkPreloadLinks,
  }),
  validateSearch: resetPasswordSearchSchema,
  component: ResetPasswordPage,
});

function getResetPasswordErrorMessage(
  error: string | undefined,
  t: ReturnType<typeof useT>,
) {
  switch ((error ?? "").toLowerCase()) {
    case "invalid_token":
      return t("auth.resetLinkInvalid");
    case "token_expired":
      return t("auth.resetLinkExpiredHelper");
    default:
      return error ? t("auth.resetLinkUnusable") : null;
  }
}

function getResetPasswordPageCopy({
  isHostedMode,
  isComplete,
  routeError,
  hasToken,
  t,
}: {
  isHostedMode: boolean;
  isComplete: boolean;
  routeError: string | null;
  hasToken: boolean;
  t: ReturnType<typeof useT>;
}) {
  if (!isHostedMode) {
    return {
      title: t("auth.resetPassword"),
      helperText: t("auth.passwordResetUnavailable"),
    };
  }

  if (isComplete) {
    return {
      title: t("auth.passwordUpdated"),
      helperText: t("auth.passwordUpdatedHelper"),
    };
  }

  if (routeError || !hasToken) {
    return {
      title: t("auth.resetLinkExpired"),
      helperText: routeError || t("auth.resetLinkInvalid"),
    };
  }

  return {
    title: t("auth.resetPassword"),
    helperText: t("auth.chooseNewPassword"),
  };
}

function ResetPasswordPage() {
  const t = useT();
  const resetPasswordSchema = useMemo(
    () =>
      z
        .object({
          password: createPasswordSchema(t),
          confirmPassword: z.string(),
        })
        .refine((value) => value.password === value.confirmPassword, {
          message: t("auth.errorPasswordMismatch"),
          path: ["confirmPassword"],
        }),
    [t],
  );
  const search = Route.useSearch();
  const redirectTo = normalizeAuthRedirect(search.redirect);
  const isHostedMode = isHostedClientAuthMode();
  const routeError = getResetPasswordErrorMessage(search.error, t);
  const token = search.token;
  const form = useAppForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: resetPasswordSchema,
    },
    // The form only renders when the URL carries a token.
    onSubmit: async ({ formApi, value }) => {
      try {
        const result = await authClient.resetPassword({
          newPassword: value.password,
          token,
        });

        if (result.error) {
          formApi.setErrorMap({
            onSubmit: {
              form:
                result.error.code === "INVALID_TOKEN"
                  ? t("auth.resetLinkUnusable")
                  : t("auth.passwordUpdateErrorRetry"),
              fields: {},
            },
          });
          return;
        }
      } catch {
        formApi.setErrorMap({
          onSubmit: {
            form: t("auth.passwordUpdateErrorRetry"),
            fields: {},
          },
        });
      }
    },
  });

  return (
    <AuthPageShell>
      <form.Subscribe
        selector={(state) => ({
          isComplete: state.isSubmitSuccessful && !state.errorMap.onSubmit,
          submitError: state.errorMap.onSubmit,
          isSubmitting: state.isSubmitting,
        })}
      >
        {({ isComplete, submitError, isSubmitting }) => {
          const errorMessage = getFormError(submitError);
          const pageCopy = getResetPasswordPageCopy({
            isHostedMode,
            isComplete,
            routeError,
            hasToken: !!token,
            t,
          });

          return (
            <AuthPageCard
              title={pageCopy.title}
              helperText={pageCopy.helperText}
              footer={
                isComplete ? undefined : (
                  <p>
                    <Link
                      to="/sign-in"
                      search={getSignInSearch(redirectTo)}
                      className="o-auth-link o-auth-link-quiet"
                    >
                      {t("auth.signIn")}
                    </Link>
                  </p>
                )
              }
            >
              {!isHostedMode ? null : isComplete ? (
                <Link
                  to="/sign-in"
                  search={getSignInSearch(redirectTo)}
                  className={cn(btnClass("secondary", "lg"), "w-full")}
                >
                  {t("auth.continueToSignIn")}
                </Link>
              ) : routeError || !token ? (
                <Link
                  to="/forgot-password"
                  search={getSignInSearch(redirectTo)}
                  className={cn(btnClass("secondary", "lg"), "w-full")}
                >
                  {t("auth.requestNewResetLink")}
                </Link>
              ) : (
                <form.AppForm>
                  <form.Form className="space-y-4">
                    <form.AppField name="password">
                      {(field) => (
                        <field.TextField
                          label={t("auth.newPassword")}
                          type="password"
                          placeholder={t("auth.newPasswordPlaceholder")}
                          autoComplete="new-password"
                          required
                        />
                      )}
                    </form.AppField>
                    <form.AppField name="confirmPassword">
                      {(field) => (
                        <field.TextField
                          label={t("auth.confirmNewPassword")}
                          type="password"
                          placeholder={t("auth.confirmNewPasswordPlaceholder")}
                          autoComplete="new-password"
                          required
                        />
                      )}
                    </form.AppField>

                    {errorMessage ? (
                      <Note tone="bad">{errorMessage}</Note>
                    ) : null}
                    <Btn
                      type="submit"
                      size="lg"
                      className="w-full"
                      pending={isSubmitting}
                    >
                      {isSubmitting
                        ? t("auth.updatingPassword")
                        : t("auth.updatePassword")}
                    </Btn>
                  </form.Form>
                </form.AppForm>
              )}
            </AuthPageCard>
          );
        }}
      </form.Subscribe>
    </AuthPageShell>
  );
}
