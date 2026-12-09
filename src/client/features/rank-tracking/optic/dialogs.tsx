import { ConfirmAction, fmtInt } from "@/client/components/optic";
import { devicesCount } from "@/shared/rank-tracking";
import { useT } from "@/client/i18n/I18nProvider";
import type { RankTrackingConfig } from "@/types/schemas/rank-tracking";

/* Confirmations for the rank-tracking pages: one question, what happens, two buttons. */

export function RemoveDialog({
  open,
  count,
  pending,
  onConfirm,
  onClose,
}: {
  open: boolean;
  count: number;
  pending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const t = useT();
  if (!open) return null;
  const noun =
    count === 1 ? t("rank.noun.keyword.one") : t("rank.noun.keyword.many");
  return (
    <ConfirmAction
      title={t("rank.dialog.removeTitle", { count, noun })}
      confirmLabel={t("rank.dialog.removeConfirm", { count, noun })}
      pending={pending}
      onConfirm={onConfirm}
      onClose={onClose}
    >
      {t("rank.dialog.removeBody")}
    </ConfirmAction>
  );
}

export function CheckDialog({
  open,
  keywordCount,
  devices,
  costUsd,
  isScheduled,
  pending,
  onConfirm,
  onClose,
}: {
  open: boolean;
  keywordCount: number;
  devices: RankTrackingConfig["devices"];
  /** Server estimate; it prices each keyword's text (operators cost 5x). */
  costUsd: number | undefined;
  isScheduled: boolean;
  pending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const t = useT();
  if (!open) return null;
  const dc = devicesCount(devices);
  const noun =
    keywordCount === 1
      ? t("rank.noun.keyword.one")
      : t("rank.noun.keyword.many");
  return (
    <ConfirmAction
      className="o-area-rank-tracking"
      title={t("rank.dialog.checkTitle", {
        count: keywordCount,
        noun,
      })}
      confirmLabel={t("rank.dialog.checkConfirm")}
      tone="default"
      pending={pending}
      onConfirm={onConfirm}
      onClose={onClose}
      extra={
        <dl className="rt-cost">
          <div>
            <dt>{t("rank.dialog.checks")}</dt>
            <dd>
              {t("rank.dialog.checksBody", {
                keywords: keywordCount,
                noun,
                devices: dc,
                deviceNoun:
                  dc === 1
                    ? t("rank.dialog.device.one")
                    : t("rank.dialog.device.many"),
              })}
            </dd>
          </div>
          {costUsd != null ? (
            <div>
              <dt>{t("rank.dialog.costsUpTo")}</dt>
              <dd>${costUsd.toFixed(2)}</dd>
            </div>
          ) : null}
        </dl>
      }
    >
      {t("rank.duration")} {isScheduled ? t("rank.dialog.scheduledNote") : null}
    </ConfirmAction>
  );
}

export function RefreshStatsDialog({
  open,
  keywordCount,
  onConfirm,
  onClose,
}: {
  open: boolean;
  keywordCount: number;
  onConfirm: () => void;
  onClose: () => void;
}) {
  const t = useT();
  if (!open) return null;
  return (
    <ConfirmAction
      title={t("rank.dialog.statsTitle")}
      confirmLabel={t("rank.dialog.statsConfirm")}
      tone="default"
      onConfirm={onConfirm}
      onClose={onClose}
    >
      {t("rank.dialog.statsBody", {
        count: fmtInt(keywordCount),
        noun:
          keywordCount === 1
            ? t("rank.noun.keyword.one")
            : t("rank.noun.keyword.many"),
      })}
    </ConfirmAction>
  );
}

export function ArchiveDialog({
  target,
  pending,
  onConfirm,
  onClose,
}: {
  target: { id: string; domain: string } | null;
  pending: boolean;
  onConfirm: (id: string) => void;
  onClose: () => void;
}) {
  const t = useT();
  if (!target) return null;
  return (
    <ConfirmAction
      title={t("rank.dialog.archiveTitle", { domain: target.domain })}
      confirmLabel={t("rank.dialog.archiveConfirm")}
      pending={pending}
      onConfirm={() => onConfirm(target.id)}
      onClose={onClose}
    >
      {t("rank.dialog.archiveBody")}
    </ConfirmAction>
  );
}
