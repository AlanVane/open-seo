import { useReadOnly } from "@/client/features/team/readOnly";
import type { ComponentProps } from "react";
import { CopyButton } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";

/** Copies a prompt for an AI coding agent, built from the audit's issues. */
export function CopyPromptButton({
  build,
  ...props
}: { build: () => Promise<string> } & Pick<
  ComponentProps<typeof CopyButton>,
  "variant" | "className" | "title" | "ariaLabel"
>) {
  const t = useT();
  if (useReadOnly()) return null;
  return (
    <CopyButton
      value={build}
      label={t("audit.copyPrompt")}
      successMessage={t("audit.promptCopied")}
      loadFailed={t("audit.promptLoadError")}
      {...props}
    />
  );
}
