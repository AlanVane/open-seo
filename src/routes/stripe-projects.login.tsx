import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { cn } from "cn";
import { Btn, btnClass } from "@/client/components/optic";
import { AuthPageCard, AuthPageShell } from "@/client/features/auth/AuthPage";
import { Note } from "@/client/features/settings/optic/layout";
import { clearLastProjectId } from "@/client/lib/active-project";
import { wordmarkPreloadLinks } from "@/client/components/Wordmark";
import { pageHeadKey } from "@/client/lib/pageHead";
import { authClient } from "@/lib/auth-client";
import { isHostedClientAuthMode } from "@/lib/auth-mode";
import { getStripeProjectsLoginAccount } from "@/serverFunctions/stripe-projects";
import { useT } from "@/client/i18n/I18nProvider";

const loginResultSchema = z.object({ path: z.string() });

/**
 * Where `stripe projects open openseo` lands. Signing in takes a click on a
 * page that names the account, so a link someone else sent can't quietly sign
 * the visitor in to that person's account.
 */
export const Route = createFileRoute("/stripe-projects/login")({
  head: () => ({
    ...pageHeadKey("pageTitle.signIn"),
    links: wordmarkPreloadLinks,
  }),
  beforeLoad: () => {
    if (!isHostedClientAuthMode()) throw notFound();
  },
  validateSearch: z.object({ token: z.string().optional() }),
  loaderDeps: ({ search }) => ({ token: search.token }),
  loader: ({ deps }) =>
    deps.token
      ? getStripeProjectsLoginAccount({ data: { token: deps.token } })
      : null,
  component: StripeProjectsLoginPage,
});

function StripeProjectsLoginPage() {
  const t = useT();
  const account = Route.useLoaderData();
  const { token } = Route.useSearch();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function signIn() {
    setPending(true);
    const result = await authClient.$fetch("/stripe-projects/login", {
      method: "POST",
      body: { token },
    });
    const login = loginResultSchema.safeParse(result.data);
    if (!login.success) {
      setFailed(true);
      setPending(false);
      return;
    }
    // Full navigation: cached queries and the remembered project may belong
    // to another account that was signed in here.
    clearLastProjectId();
    window.location.assign(login.data.path);
  }

  if (!account || failed) {
    return (
      <AuthPageShell>
        <AuthPageCard
          title={t("auth.stripeProjects.expiredTitle")}
          helperText={t("auth.stripeProjects.expiredHelper")}
        >
          <Note>
            {t("auth.stripeProjects.runBefore")}{" "}
            <code>stripe projects open openseo</code>{" "}
            {t("auth.stripeProjects.runAfter")}
          </Note>
          <Link
            to="/sign-in"
            className={cn(btnClass("secondary", "lg"), "w-full")}
          >
            {t("auth.stripeProjects.signInAnotherWay")}
          </Link>
        </AuthPageCard>
      </AuthPageShell>
    );
  }

  return (
    <AuthPageShell>
      <AuthPageCard
        title={t("auth.stripeProjects.signInTitle")}
        helperText={t("auth.stripeProjects.openedFrom", {
          email: account.email,
        })}
      >
        <Btn
          variant="primary"
          size="lg"
          className="w-full"
          disabled={pending}
          onClick={signIn}
        >
          {t("auth.stripeProjects.continueAs", { email: account.email })}
        </Btn>
        <p className="o-auth-foot">{t("auth.stripeProjects.notYourAccount")}</p>
      </AuthPageCard>
    </AuthPageShell>
  );
}
