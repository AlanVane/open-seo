import { Seg } from "@/client/components/optic";
import { BillingInvoices } from "@/client/features/billing/BillingInvoices";
import { BillingUsage } from "@/client/features/billing/BillingUsage";
import { Section } from "@/client/features/settings/optic/layout";
import { BILLING_TABS, type BillingTab } from "@/shared/billing";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

/**
 * Usage and, for owners, invoices in one section with a segmented switch.
 * Members see usage alone: invoices follow the billing permission.
 */
export function BillingTabs({
  tab,
  onTabChange,
  invoiceEmailsEnabled,
}: {
  tab: BillingTab;
  onTabChange: (tab: BillingTab) => void;
  /** Null hides the Invoices tab. */
  invoiceEmailsEnabled: boolean | null;
}) {
  const t = useT();
  const showInvoices = invoiceEmailsEnabled !== null && tab === "invoices";
  const tabLabels: Record<BillingTab, MessageKey> = {
    usage: "billing.usageTitle",
    invoices: "billing.invoicesTitle",
  };

  return (
    <Section
      title={t(showInvoices ? "billing.invoicesTitle" : "billing.usageTitle")}
      actions={
        invoiceEmailsEnabled !== null ? (
          <Seg
            label={t("billing.billingHistory")}
            size="sm"
            value={tab}
            onChange={onTabChange}
            options={BILLING_TABS.map((item) => ({
              value: item.value,
              label: t(tabLabels[item.value]),
            }))}
          />
        ) : null
      }
      flush={showInvoices}
    >
      {showInvoices ? (
        <BillingInvoices invoiceEmailsEnabled={invoiceEmailsEnabled} />
      ) : (
        <BillingUsage />
      )}
    </Section>
  );
}
