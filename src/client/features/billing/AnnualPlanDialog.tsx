import { Btn, btnClass, GlassDialog } from "@/client/components/optic";
import { SUPPORT_EMAIL } from "@/client/lib/support";
import { useT } from "@/client/i18n/I18nProvider";

// Checkout sells the yearly plans to organizations without a plan. A monthly
// subscriber who picks one on /subscribe is sent to support, who credit what
// is left of the month they paid for. Render it only while open.
export function AnnualPlanDialog({
  onClose,
  planName,
  annualPriceUsd,
}: {
  onClose: () => void;
  planName: string;
  annualPriceUsd: number;
}) {
  const t = useT();
  return (
    <GlassDialog
      title={t("billing.annualTitle")}
      description={
        <>
          {t("billing.annualBody", {
            email: SUPPORT_EMAIL,
            plan: planName,
            price: `$${annualPriceUsd.toLocaleString()}`,
          })}
        </>
      }
      onClose={onClose}
      actions={
        <>
          <Btn variant="quiet" onClick={onClose}>
            {t("billing.close")}
          </Btn>
          <a
            className={btnClass("primary")}
            href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
              t("billing.emailSubjectYearly", { plan: planName }),
            )}`}
          >
            {t("billing.emailUs")}
          </a>
        </>
      }
    />
  );
}
