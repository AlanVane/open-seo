import type { ReactNode } from "react";
import { type Icon as PhosphorIcon } from "@phosphor-icons/react";
import { GoogleGlyph } from "@/client/features/gsc/GoogleGlyph";
import { Btn } from "@/client/components/optic";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";

export function GoogleProjectEmptyState({
  name,
  pitch,
  start,
  hasGrant,
  disabled,
  canManage,
  onChoose,
  onLink,
  children,
}: {
  name: string;
  /** Sells the connection with the standard empty state, as on the dashboard. */
  pitch?: { icon: PhosphorIcon; titleKey: MessageKey };
  /** Under a centred title that already says to connect: just the button. */
  start?: boolean;
  hasGrant: boolean;
  disabled: boolean;
  canManage: boolean;
  onChoose: () => void;
  onLink: () => void;
  children?: ReactNode;
}) {
  const t = useT();
  const description = hasGrant
    ? t("int.choosePropertyDescription", { provider: name })
    : t("int.connectDescription", { provider: name });
  const label = disabled
    ? t("int.openingGoogle")
    : canManage
      ? hasGrant
        ? t("int.chooseProperty")
        : t("int.connect")
      : t("int.manageGoogleAccounts");
  const canAct = canManage || hasGrant;
  const onClick = hasGrant ? onChoose : onLink;
  const showGlyph = !disabled && !hasGrant;
  const primaryButton = canAct ? (
    <Btn
      variant="primary"
      size={start ? undefined : "sm"}
      onClick={onClick}
      pending={disabled}
      icon={
        showGlyph ? (
          // The white chip keeps the brand colours readable on the
          // primary button.
          <span className="o-ws-glyph-chip">
            <GoogleGlyph />
          </span>
        ) : null
      }
    >
      {label}
    </Btn>
  ) : null;

  if (start)
    return (
      <>
        {hasGrant ? <p className="o-ws-gcard-desc">{description}</p> : null}
        <div className="o-ws-gcard-actions">
          {children}
          {primaryButton}
        </div>
      </>
    );

  if (pitch) {
    const Icon = pitch.icon;
    return (
      <div className="o-msg o-ws-gcard-pitch">
        <span className="o-ic">
          <Icon aria-hidden />
        </span>
        <h3>{t(pitch.titleKey)}</h3>
        <p>{description}</p>
        <div className="o-actions">
          {children}
          {primaryButton}
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="o-ws-gcard-desc">{description}</p>
      <div className="o-ws-gcard-actions">
        {children}
        {canAct ? (
          <Btn
            size="sm"
            onClick={onClick}
            pending={disabled}
            icon={showGlyph ? <GoogleGlyph className="o-ws-glyph" /> : null}
          >
            {label}
          </Btn>
        ) : null}
      </div>
    </>
  );
}
