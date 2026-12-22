import {
  createContext,
  useContext,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  DEFAULT_COUNTRY_CODE,
  TOOL_COUNTRIES,
} from "@/lib/free-tools/countries";
import { toolFormCopy } from "@/lib/free-tools/copy";
import { useTurnstile } from "@/lib/free-tools/turnstile";
import { localizedCountryLabel } from "../../../../src/shared/keyword-locations";
import type { SiteLocale } from "@/lib/site-i18n";

const SITE_KEY =
  import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ||
  (import.meta.env.DEV ? "1x00000000000000000000AA" : "");
type VerificationStatus = "loading" | "ready" | "error";
const VerificationContext = createContext<VerificationStatus>("loading");

export type ToolStatus = "idle" | "loading" | "done" | "error";

export const FIELD_CLASS =
  "h-11 w-full min-w-0 rounded-lg border border-[var(--color-border-subtle)] bg-white px-3.5 text-base text-neutral-900 placeholder:text-neutral-500 transition focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900";

export function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-medium text-[var(--color-brand-muted)]"
    >
      {children}
    </label>
  );
}

export function CountrySelect({
  id,
  value,
  onChange,
  disabled,
  locale = "en",
}: {
  id: string;
  value?: number;
  onChange?: (code: number) => void;
  disabled?: boolean;
  locale?: SiteLocale;
}) {
  return (
    <select
      id={id}
      name="country"
      value={value}
      defaultValue={value === undefined ? DEFAULT_COUNTRY_CODE : undefined}
      disabled={disabled}
      onChange={(event) => onChange?.(Number(event.target.value))}
      className={FIELD_CLASS}
    >
      {TOOL_COUNTRIES.map((country) => (
        <option key={country.code} value={country.code}>
          {localizedCountryLabel(country, locale === "zh-cn" ? "zh-CN" : "en")}
        </option>
      ))}
    </select>
  );
}

export function SubmitButton({
  status,
  idleLabel,
  loadingLabel,
  locale = "en",
}: {
  status: ToolStatus;
  idleLabel: string;
  loadingLabel?: string;
  locale?: SiteLocale;
}) {
  const t = toolFormCopy[locale];
  const verificationStatus = useContext(VerificationContext);
  return (
    <button
      type="submit"
      disabled={status === "loading" || verificationStatus !== "ready"}
      className="h-11 shrink-0 rounded-lg bg-neutral-950 px-6 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
    >
      {status === "loading"
        ? (loadingLabel ?? t.checking)
        : verificationStatus === "loading"
          ? t.verifying
          : idleLabel}
    </button>
  );
}

/**
 * Every API-backed tool submits through this form. It owns verification and
 * supplies button readiness through context so individual tools cannot drift.
 */
export function ToolForm({
  onSubmit,
  input,
  status,
  errorMessage,
  cacheDuration,
  notes = true,
  locale = "en",
  children,
}: {
  onSubmit: (input: Record<string, unknown>, token: string) => Promise<void>;
  input:
    | Record<string, unknown>
    | ((fields: FormData) => Record<string, unknown>);
  status: ToolStatus;
  errorMessage: string;
  cacheDuration?: string;
  /** The small print under the form. Errors always show. */
  notes?: boolean;
  locale?: SiteLocale;
  children: ReactNode;
}) {
  const t = toolFormCopy[locale];
  const cacheText =
    cacheDuration ?? (locale === "zh-cn" ? "24 小时" : "24 hours");
  const token = useRef("");
  const submitting = useRef(false);
  const [verification, setVerification] = useState<VerificationStatus>(
    SITE_KEY ? "loading" : "error",
  );
  const updateToken = (value = "") => {
    token.current = value;
    setVerification(value ? "ready" : "loading");
  };
  const fail = () => {
    token.current = "";
    setVerification("error");
  };
  const widget = useTurnstile(SITE_KEY, updateToken, fail);
  const retry = () => {
    if (!SITE_KEY) return;
    updateToken();
    widget.reset();
  };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current || !token.current) return;
    if (widget.isExpired()) return retry();
    const verifiedToken = token.current;
    updateToken();
    submitting.current = true;
    try {
      const body =
        typeof input === "function"
          ? input(new FormData(event.currentTarget))
          : input;
      await onSubmit(body, verifiedToken);
    } finally {
      submitting.current = false;
      updateToken();
      widget.reset();
    }
  };
  return (
    <form
      onSubmit={submit}
      className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-4 md:p-5"
    >
      <VerificationContext.Provider value={verification}>
        {children}
      </VerificationContext.Provider>
      {SITE_KEY ? <div ref={widget.container} /> : null}
      {notes ? (
        <p className="mt-2.5 text-xs text-[var(--color-brand-muted)]">
          {t.freeNoSignup}
        </p>
      ) : null}
      {notes && verification === "loading" && status !== "loading" ? (
        <p
          role="status"
          className="mt-2 text-xs text-[var(--color-brand-muted)]"
        >
          {t.verifyPrompt}
        </p>
      ) : null}
      {verification === "error" ? (
        <div role="alert" className="mt-2 text-sm text-red-600">
          <p>{t.verifyError}</p>
          <button type="button" onClick={retry} className="mt-1 underline">
            {t.retryVerification}
          </button>
        </div>
      ) : null}
      {status === "error" && errorMessage ? (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {errorMessage}
        </p>
      ) : null}
      {notes && status === "done" ? (
        <p
          role="status"
          className="mt-2 text-xs text-[var(--color-brand-muted)]"
        >
          {t.cacheNotice(cacheText)}
        </p>
      ) : null}
    </form>
  );
}
