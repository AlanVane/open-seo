import { toast } from "sonner";
import { copyText } from "@/client/lib/clipboard";
import { getClientT } from "@/client/i18n/getClientT";

/**
 * Copies one item per line and confirms with a toast: the item itself when
 * there is one, else the count ("Copied 12 keywords").
 */
export async function copyLines(
  lines: string[],
  noun?: { one: string; many: string },
) {
  const t = getClientT();
  const resolvedNoun = noun ?? {
    one: t("keywords.noun.keyword.one"),
    many: t("keywords.noun.keyword.many"),
  };
  try {
    await copyText(lines.join("\n"));
    toast.success(
      lines.length === 1
        ? t("common.copiedOne", { item: lines[0] })
        : t("common.copiedMany", {
            count: lines.length,
            noun: resolvedNoun.many,
          }),
    );
  } catch {
    toast.error(t("common.copyError"));
  }
}
