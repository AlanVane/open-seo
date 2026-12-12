import type { ReactNode } from "react";
import { APP_SIGN_UP_URL } from "@/lib/app-url";
import { upsellCopy } from "@/lib/free-tools/copy";
import type { SiteLocale } from "@/lib/site-i18n";

/** Shown under truncated results: what the free run leaves out, and the CTA. */
export function UpsellCard({
  tool,
  children,
  cta,
  locale = "en",
}: {
  tool: string;
  children: ReactNode;
  cta?: string;
  locale?: SiteLocale;
}) {
  const ctaText = cta ?? upsellCopy[locale].defaultCta;
  return (
    <div className="mt-4 rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 md:p-6">
      <p className="text-sm leading-6 text-neutral-700">{children}</p>
      <div className="mt-3">
        <a
          href={APP_SIGN_UP_URL}
          className="inline-flex min-h-11 max-w-full items-center justify-center py-2 rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          {ctaText}
          <span aria-hidden="true" className="ml-2">
            &rarr;
          </span>
        </a>
      </div>
    </div>
  );
}
