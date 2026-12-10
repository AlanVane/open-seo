import { useState } from "react";
import { CaretDownIcon, PlusIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { Btn, btnClass } from "@/client/components/optic";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/client/components/ui/popover";
import { GSC_SELF_HOSTED_SETUP_DOCS_URL } from "@/shared/gsc";
import type { GooglePickerAccount } from "./GooglePropertyPicker";
import { useT } from "@/client/i18n/I18nProvider";
import { getClientT } from "@/client/i18n/getClientT";

type AccountsProps = {
  accounts: GooglePickerAccount[];
  provider: "gsc" | "ga4";
  loading: boolean;
  linking: boolean;
  saving: boolean;
  /** Where the account is switched or removed instead, behind Every App. */
  manageAccountsUrl: string | null;
  onReconnect: () => void;
  onRetry: () => void;
  onRemove: (account: GooglePickerAccount) => void;
};

export function accountLabel(account: GooglePickerAccount) {
  return (
    account.email ??
    getClientT()("int.googleAccountFallback", {
      id: account.accountId.slice(-6),
    })
  );
}

export function accountStatus(
  account: GooglePickerAccount,
  provider: "gsc" | "ga4",
) {
  const t = getClientT();
  if (account.requiresReconnect) return t("int.connectionExpired");
  if (account.unavailable) {
    return t(
      account.apiDisabled ? "int.gscApiDisabled" : "int.loadPropertiesFailed",
    );
  }
  if (account.properties.length === 0) {
    return t(provider === "gsc" ? "int.noWebsites" : "int.noPropertiesFound");
  }
  return null;
}

function needsAttention(account: GooglePickerAccount) {
  return account.requiresReconnect || Boolean(account.unavailable);
}

/**
 * The Google accounts under the property field. People rarely manage them,
 * so the list sits behind a one-line popover trigger. Accounts that need a
 * reconnect or retry stay in view, since they explain missing properties.
 * `inline` shows the whole list, for viewers who can only manage accounts.
 */
export function GoogleAccounts({
  inline,
  ...props
}: AccountsProps & { inline: boolean }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  if (inline) return <AccountList {...props} />;
  if (props.accounts.length === 0) return <AddAccountButton {...props} />;
  return (
    <div className="space-y-1">
      {props.loading
        ? null
        : props.accounts
            .filter(needsAttention)
            .map((account) => (
              <AccountRow
                key={account.accountId}
                {...props}
                account={account}
                onRemove={undefined}
              />
            ))}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              className={cn(btnClass("quiet", "sm"), "-ml-2.5 max-w-full")}
            />
          }
        >
          <span className="truncate">
            {props.accounts.length === 1
              ? accountLabel(props.accounts[0])
              : t("int.googleAccountsCount", {
                  count: props.accounts.length,
                })}
          </span>
          <CaretDownIcon className="size-3.5 shrink-0" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-80">
          <PopoverHeader>
            <PopoverTitle>{t("int.googleAccounts")}</PopoverTitle>
            <PopoverDescription>{t("int.propertiesFrom")}</PopoverDescription>
          </PopoverHeader>
          <AccountList
            {...props}
            onRemove={(account) => {
              setOpen(false);
              props.onRemove(account);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

function AccountList(props: AccountsProps) {
  return (
    <div className="space-y-1">
      {props.accounts.map((account) => (
        <AccountRow
          key={account.accountId}
          {...props}
          account={account}
          onRemove={
            props.manageAccountsUrl ? undefined : () => props.onRemove(account)
          }
        />
      ))}
      <AddAccountButton {...props} />
    </div>
  );
}

function AddAccountButton({
  linking,
  saving,
  manageAccountsUrl,
  onReconnect,
}: Pick<
  AccountsProps,
  "linking" | "saving" | "manageAccountsUrl" | "onReconnect"
>) {
  const t = useT();
  if (manageAccountsUrl) {
    return (
      <div>
        <a
          href={manageAccountsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btnClass("quiet", "sm"), "-ml-2.5")}
        >
          {t("int.changeGoogleAccount")}
        </a>
      </div>
    );
  }
  return (
    <div>
      <Btn
        variant="quiet"
        size="sm"
        className="-ml-2.5"
        onClick={onReconnect}
        disabled={saving || linking}
        pending={linking}
        icon={<PlusIcon aria-hidden />}
      >
        {t(linking ? "int.openingGoogle" : "int.addGoogleAccount")}
      </Btn>
    </div>
  );
}

function AccountRow({
  account,
  provider,
  loading,
  linking,
  saving,
  onReconnect,
  onRetry,
  onRemove,
}: Omit<AccountsProps, "accounts" | "onRemove"> & {
  account: GooglePickerAccount;
  onRemove?: () => void;
}) {
  const t = useT();
  const label = accountLabel(account);
  const status = loading ? null : accountStatus(account, provider);
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
      <span className="min-w-0 break-all">
        {label}
        {status ? (
          <span className="text-muted-foreground"> · {status}</span>
        ) : null}
        {account.apiDisabled ? (
          <>
            {" "}
            <a
              href={`${GSC_SELF_HOSTED_SETUP_DOCS_URL}#troubleshooting`}
              target="_blank"
              rel="noopener noreferrer"
              className="o-ws-link"
            >
              {t("int.howEnable")}
            </a>
          </>
        ) : null}
      </span>
      <span className="flex shrink-0 items-center">
        {account.requiresReconnect ? (
          <Btn
            variant="quiet"
            size="sm"
            onClick={onReconnect}
            aria-label={t("int.reconnectName", { label })}
            disabled={linking}
            aria-busy={linking}
          >
            {t(linking ? "int.openingGoogle" : "int.reconnect")}
          </Btn>
        ) : account.unavailable ? (
          <Btn
            variant="quiet"
            size="sm"
            onClick={onRetry}
            aria-label={t("int.retryName", { label })}
          >
            {t("common.retry")}
          </Btn>
        ) : null}
        {onRemove ? (
          <Btn
            variant="quiet"
            size="sm"
            disabled={saving}
            onClick={onRemove}
            aria-label={t("int.removeName", { label })}
          >
            {t("int.remove")}
          </Btn>
        ) : null}
      </span>
    </div>
  );
}
