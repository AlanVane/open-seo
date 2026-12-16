import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Seg } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import { setCurrency } from "@/serverFunctions/currency";
import { Currency } from "@/shared/currency";
import type { MessageKey } from "@/shared/i18n/messages";
import { currencyQueryOptions } from "./currencyQueries";
import { Row } from "./optic/layout";

const CURRENCY_OPTIONS = [
  { value: Currency.Usd, label: "USD" },
  { value: Currency.Eur, label: "EUR" },
  { value: Currency.Gbp, label: "GBP" },
];

const CURRENCY_NAME_KEYS: Record<Currency, MessageKey> = {
  [Currency.Usd]: "settings.currency.usd",
  [Currency.Eur]: "settings.currency.eur",
  [Currency.Gbp]: "settings.currency.gbp",
};

export function CurrencySetting() {
  const t = useT();
  const queryClient = useQueryClient();
  const query = useQuery(currencyQueryOptions());
  const save = useMutation({
    mutationFn: (currency: Currency) => setCurrency({ data: { currency } }),
    onSuccess: async (_, currency) => {
      // Switching currency needs the matching exchange rate.
      await queryClient.invalidateQueries({
        queryKey: currencyQueryOptions().queryKey,
      });
      toast.success(
        t("settings.currencySaved", {
          currency: t(CURRENCY_NAME_KEYS[currency]),
        }),
      );
    },
    onError: () => toast.error(t("settings.currencySaveError")),
  });

  return (
    <Row label={t("settings.currency")}>
      {query.data ? (
        <Seg
          label={t("settings.currency")}
          options={CURRENCY_OPTIONS.map((option) => ({
            ...option,
            disabled: save.isPending,
          }))}
          value={save.isPending ? save.variables : query.data.currency}
          onChange={(currency) => {
            if (currency !== query.data.currency) save.mutate(currency);
          }}
        />
      ) : (
        // Keeps the row's height while the saved currency loads.
        <span className="o-ghost" style={{ width: 160, height: 32 }} />
      )}
    </Row>
  );
}
