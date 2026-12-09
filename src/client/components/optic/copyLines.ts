import { toast } from "sonner";
import { copyText } from "@/client/lib/clipboard";
import { DEFAULT_LOCALE, readLocaleCookie } from "@/shared/i18n";
import { translate, type MessageKey } from "@/shared/i18n/messages";

function currentT() {
  const locale =
    typeof document === "undefined"
      ? DEFAULT_LOCALE
      : (readLocaleCookie(document.cookie) ?? DEFAULT_LOCALE);
  return (key: MessageKey, params?: Record<string, string | number>) =>
    translate(locale, key, params);
}

/**
 * Copies one item per line and confirms with a toast: the item itself when
 * there is one, else the count ("Copied 12 keywords").
 */
export async function copyLines(
  lines: string[],
  noun?: { one: string; many: string },
) {
  const t = currentT();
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
