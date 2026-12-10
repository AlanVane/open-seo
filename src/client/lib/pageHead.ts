import { getClientT } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";

// Page name first: browsers cut long tab titles from the end, so with several
// tabs open a product-first title would make them all look the same.
export function pageHead(pageName: string) {
  return { meta: [{ title: `${pageName} - OpenSEO` }] };
}

/** The localized page title, read when the route's head is evaluated. */
export function pageHeadKey(pageNameKey: MessageKey) {
  return pageHead(getClientT()(pageNameKey));
}
