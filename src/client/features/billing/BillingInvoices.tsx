import { queryOptions, useMutation, useQuery } from "@tanstack/react-query";
import { useId } from "react";
import { DownloadSimpleIcon, ReceiptIcon } from "@phosphor-icons/react";
import {
  btnClass,
  DataGrid,
  type GridColumn,
  SectionMessage,
  Switch,
} from "@/client/components/optic";
import {
  GhostRows,
  LoadError,
  Row,
} from "@/client/features/settings/optic/layout";
import { billingAccountQueryOptions } from "@/client/features/billing/billingAccountQuery";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { queryClient } from "@/client/tanstack-db";
import {
  listBillingInvoices,
  setInvoiceEmails,
} from "@/serverFunctions/billing";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientLocale } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";

const dateFormat: Intl.DateTimeFormatOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
};

function formatDate(epochMs: number) {
  return new Date(epochMs).toLocaleDateString(
    getClientLocale() === "zh-CN" ? "zh-CN" : "en-US",
    dateFormat,
  );
}

function formatAmount(total: number, currency: string) {
  return new Intl.NumberFormat(
    getClientLocale() === "zh-CN" ? "zh-CN" : "en-US",
    {
      style: "currency",
      currency: currency.toUpperCase(),
    },
  ).format(total);
}

const INVOICE_STATUS_KEYS: Record<string, MessageKey> = {
  paid: "billing.invoiceStatus.paid",
  open: "billing.invoiceStatus.open",
  void: "billing.invoiceStatus.void",
  draft: "billing.invoiceStatus.draft",
  uncollectible: "billing.invoiceStatus.uncollectible",
};

const invoicesQueryOptions = queryOptions({
  queryKey: ["billing", "invoices"],
  queryFn: () => listBillingInvoices(),
});

type Invoice = Awaited<
  ReturnType<typeof listBillingInvoices>
>["invoices"][number];

function invoiceColumns(t: ReturnType<typeof useT>): GridColumn<Invoice>[] {
  return [
    {
      id: "number",
      header: t("billing.invoice"),
      width: "minmax(130px, 1fr)",
      cell: (invoice) => (
        <span className="o-ws-strong">{invoice.number ?? "—"}</span>
      ),
    },
    {
      id: "date",
      header: t("billing.date"),
      width: "120px",
      cell: (invoice) => (
        <span className="o-ws-muted">{formatDate(invoice.createdAt)}</span>
      ),
    },
    {
      id: "period",
      header: t("billing.billingPeriod"),
      width: "minmax(200px, 1.2fr)",
      hideBelow: 700,
      cell: (invoice) => (
        <span className="o-ws-muted">
          {invoice.periodStart !== null && invoice.periodEnd !== null
            ? `${formatDate(invoice.periodStart)} – ${formatDate(invoice.periodEnd)}`
            : "—"}
        </span>
      ),
    },
    {
      id: "amount",
      header: t("billing.amount"),
      width: "110px",
      align: "end",
      cell: (invoice) => formatAmount(invoice.total, invoice.currency),
    },
    {
      id: "status",
      header: t("billing.status"),
      width: "100px",
      cell: (invoice) => (
        <span
          className="o-ws-status o-ws-cap"
          data-tone={
            invoice.status === "paid"
              ? "ok"
              : invoice.status === "open"
                ? "warn"
                : undefined
          }
        >
          {t(INVOICE_STATUS_KEYS[invoice.status] ?? "billing.status")}
        </span>
      ),
    },
  ];
}

/** Invoice emails and the newest invoices, the billing Invoices tab.
 *  Owner-only at the call site, as the server enforces: invoices show the
 *  billing address. */
export function BillingInvoices({
  invoiceEmailsEnabled,
}: {
  invoiceEmailsEnabled: boolean;
}) {
  return (
    <>
      <InvoiceEmailsToggle invoiceEmailsEnabled={invoiceEmailsEnabled} />
      <InvoiceTable />
    </>
  );
}

function InvoiceEmailsToggle({
  invoiceEmailsEnabled,
}: {
  invoiceEmailsEnabled: boolean;
}) {
  const t = useT();
  const switchId = useId();
  const mutation = useMutation({
    mutationFn: (enabled: boolean) => setInvoiceEmails({ data: { enabled } }),
    // The error shows inline under the switch.
    meta: { errorToast: false },
    onSuccess: (_, enabled) => {
      queryClient.setQueryData(billingAccountQueryOptions().queryKey, (prev) =>
        prev ? { ...prev, invoiceEmailsEnabled: enabled } : prev,
      );
    },
  });

  const checked = mutation.isPending
    ? mutation.variables
    : invoiceEmailsEnabled;

  return (
    <div className="o-ws-invoice-emails">
      <Row
        label={t("billing.emailReceipt")}
        htmlFor={switchId}
        description={t("billing.emailReceiptHelp")}
        error={
          mutation.isError
            ? getStandardErrorMessage(
                mutation.error,
                t("billing.emailSaveError"),
              )
            : undefined
        }
      >
        <Switch
          id={switchId}
          checked={checked}
          disabled={mutation.isPending}
          onCheckedChange={(enabled) => mutation.mutate(enabled)}
        />
      </Row>
    </div>
  );
}

function InvoiceTable() {
  const t = useT();
  const invoicesQuery = useQuery(invoicesQueryOptions);

  if (invoicesQuery.isPending) {
    return <GhostRows rows={3} label={t("billing.loadingInvoices")} />;
  }

  if (invoicesQuery.isError) {
    return (
      <LoadError
        error={invoicesQuery.error}
        fallback={t("billing.invoicesLoadError")}
        onRetry={() => void invoicesQuery.refetch()}
        retrying={invoicesQuery.isFetching}
      />
    );
  }

  const { invoices, hasMore } = invoicesQuery.data;

  if (invoices.length === 0) {
    return (
      <SectionMessage
        compact
        icon={ReceiptIcon}
        title={t("billing.noInvoices")}
      >
        {t("billing.noInvoicesBody")}
      </SectionMessage>
    );
  }

  return (
    <>
      <DataGrid
        label={t("billing.invoicesGrid")}
        columns={invoiceColumns(t)}
        rows={invoices}
        getRowId={(invoice) => invoice.id}
        actionsWidth="84px"
        actionsVisible
        rowActions={(invoice) =>
          invoice.pdfUrl ? (
            <a
              href={invoice.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className={btnClass("quiet", "sm")}
              aria-label={t("billing.downloadPdf", {
                number: invoice.number ?? t("billing.invoice"),
              })}
            >
              <DownloadSimpleIcon aria-hidden />
              PDF
            </a>
          ) : null
        }
      />
      {hasMore ? (
        <p className="o-ws-table-foot">{t("billing.invoicesFooter")}</p>
      ) : null}
    </>
  );
}
