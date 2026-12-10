import { toast } from "sonner";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { getClientT } from "@/client/i18n/getClientT";

/** Tells the user whether saving a website started its first site scan. */
export function toastInitialAudit(
  initialAudit:
    | { status: "started" | "pending" }
    | { status: "unavailable"; code: string }
    | null,
) {
  const t = getClientT();
  if (initialAudit?.status === "unavailable")
    toast.warning(t("proj.websiteSavedScanFailed"), {
      description: getStandardErrorMessage(new Error(initialAudit.code)),
    });
  else if (initialAudit?.status === "started")
    toast.success(t("proj.scanRunning"));
}
