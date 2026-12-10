import { FREE_MAX_AUDIT_PAGES } from "@/shared/audit-limits";
import { isErrorCode, type ErrorCode } from "@/shared/error-codes";
import {
  isEveryAppClientAuthMode,
  isHostedClientAuthMode,
} from "@/lib/auth-mode";
import { getClientLocale } from "@/client/i18n/getClientT";
import { translate, type MessageKey } from "@/shared/i18n/messages";

const ERROR_MESSAGE_KEYS: Record<ErrorCode, MessageKey> = {
  UNAUTHENTICATED: "error.unauthenticated",
  AUTH_CONFIG_MISSING: "error.authConfigMissing",
  PAYMENT_REQUIRED: "error.paymentRequired",
  PAYMENT_METHOD_REQUIRED: "error.paymentMethodRequired",
  PAYMENT_ACTION_REQUIRED: "error.paymentActionRequired",
  INSUFFICIENT_CREDITS: "error.insufficientCredits",
  FORBIDDEN: "error.forbidden",
  NOT_FOUND: "error.notFound",
  AUDIT_CAPACITY_REACHED: "error.auditCapacityReached",
  AUDIT_PAGE_LIMIT_EXCEEDED: "error.auditPageLimitExceeded",
  AUDIT_ALREADY_RUNNING: "error.auditAlreadyRunning",
  AUDIT_RENDERING_UNAVAILABLE: "error.auditRenderingUnavailable",
  VALIDATION_ERROR: "error.validation",
  UNKNOWN_LOCATION: "error.unknownLocation",
  CRAWL_TARGET_BLOCKED: "error.crawlTargetBlocked",
  BACKLINKS_BILLING_ISSUE: "error.backlinksBillingIssue",
  AI_SEARCH_BILLING_ISSUE: "error.aiSearchBillingIssue",
  AI_VISIBILITY_ERROR: "error.aiVisibility",
  DATAFORSEO_AUTH_FAILED: "error.dataforseoAuthFailed",
  RATE_LIMITED: "error.rateLimited",
  UPSTREAM_UNAVAILABLE: "error.upstreamUnavailable",
  SUBREQUEST_LIMIT: "error.subrequestLimit",
  CONFLICT: "error.conflict",
  INTERNAL_ERROR: "error.internalSelfHost",
};

/** Copy for an error we did not expect. Hosted users cannot read our logs, so
 *  they get support; a self-hoster runs the server and can. */
export function unexpectedErrorMessage(): string {
  return translate(
    getClientLocale(),
    isHostedClientAuthMode()
      ? "error.internalHosted"
      : "error.internalSelfHost",
  );
}

function standardErrorMessageKey(code: ErrorCode): MessageKey {
  switch (code) {
    case "AUTH_CONFIG_MISSING":
      return isEveryAppClientAuthMode()
        ? "error.authConfigMissingEveryApp"
        : ERROR_MESSAGE_KEYS[code];
    case "AUDIT_RENDERING_UNAVAILABLE":
      return isEveryAppClientAuthMode()
        ? "error.auditRenderingUnavailableEveryApp"
        : ERROR_MESSAGE_KEYS[code];
    case "DATAFORSEO_AUTH_FAILED":
      return isEveryAppClientAuthMode()
        ? "error.dataforseoAuthFailedEveryApp"
        : ERROR_MESSAGE_KEYS[code];
    case "INTERNAL_ERROR":
      return isHostedClientAuthMode()
        ? "error.internalHosted"
        : ERROR_MESSAGE_KEYS[code];
    default:
      return ERROR_MESSAGE_KEYS[code];
  }
}

export function getStandardErrorMessage(
  error: unknown,
  fallback: string = unexpectedErrorMessage(),
): string {
  if (!(error instanceof Error)) return fallback;
  if (isErrorCode(error.message)) {
    return translate(
      getClientLocale(),
      standardErrorMessageKey(error.message),
      {
        pages: FREE_MAX_AUDIT_PAGES,
      },
    );
  }
  if (error.message) return error.message;
  return fallback;
}

export function getErrorCode(error: unknown): ErrorCode | null {
  if (!(error instanceof Error)) return null;
  return isErrorCode(error.message) ? error.message : null;
}
