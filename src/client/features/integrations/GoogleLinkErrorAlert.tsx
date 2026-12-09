import * as React from "react";
import { WarningIcon, XIcon } from "@phosphor-icons/react";
import { Btn } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { googleAuthErrorCopy } from "./googleAuthErrorCopy";
import {
  clearGoogleLinkError,
  getGoogleLinkError,
  reportGoogleLinkErrorOnce,
} from "./googleLinkError";
import type { GoogleLinkProvider } from "@/shared/google-link";

const PROVIDER_LABELS: Record<GoogleLinkProvider, string> = {
  gsc: "Search Console",
  ga4: "Google Analytics",
};

/**
 * Inline error shown on a connect surface after a failed Google link flow.
 * The OAuth callback sends failures back to the page that started the connect
 * (see googleOAuth.ts); googleLinkError.ts captures the params before the
 * router can redirect them away, and this renders the explanation next to the
 * Connect button that retries it. Persists until dismissed or the user
 * navigates.
 */
export function GoogleLinkErrorAlert({
  provider,
}: {
  provider: GoogleLinkProvider;
}) {
  const t = useT();
  const [error] = React.useState(() => getGoogleLinkError(provider));
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (error) reportGoogleLinkErrorOnce();
  }, [error]);

  if (!error || dismissed) return null;
  const copy = googleAuthErrorCopy(error.code, PROVIDER_LABELS[provider], t);

  // A bad note, written out rather than `Note` so the dismiss stays in the
  // corner on a phone instead of wrapping under the text like a note action.
  return (
    <div className="o-ws-note o-ws-note-bad" role="alert">
      <WarningIcon aria-hidden />
      <div className="o-ws-note-text">
        <p className="font-medium">{copy.title}</p>
        <p>{copy.description}</p>
      </div>
      <Btn
        variant="quiet"
        size="sm"
        className="o-icon-btn -my-1 flex-none"
        aria-label={t("common.dismiss")}
        onClick={() => {
          setDismissed(true);
          clearGoogleLinkError();
        }}
      >
        <XIcon aria-hidden />
      </Btn>
    </div>
  );
}
