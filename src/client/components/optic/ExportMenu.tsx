import type { ReactNode } from "react";
import {
  BracketsCurlyIcon,
  CaretDownIcon,
  CopyIcon,
  DownloadSimpleIcon,
  FileXlsIcon,
  TableIcon,
} from "@phosphor-icons/react";
import { useT } from "@/client/i18n/I18nProvider";
import type { MessageKey } from "@/shared/i18n/messages";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/client/components/ui/dropdown-menu";

type Format = "csv" | "excel" | "sheets";

const FORMATS: Record<
  Format,
  { labelKey: MessageKey; icon: typeof DownloadSimpleIcon }
> = {
  csv: { labelKey: "common.downloadCsv", icon: DownloadSimpleIcon },
  excel: { labelKey: "common.downloadExcel", icon: FileXlsIcon },
  sheets: { labelKey: "common.openSheets", icon: TableIcon },
};

/**
 * The one export menu. The label names what is exported ("Export 149
 * keywords"); the trigger is a labelled secondary button in a panel head, a
 * quiet button in the selection dock, or an icon in a tight header.
 */
export function ExportMenu({
  label,
  children,
  onOpenChange,
  onExport,
  formats = ["csv", "excel", "sheets"],
  onJson,
  onCopy,
  copyLabel,
  trigger = "button",
  disabled = false,
}: {
  label: string;
  /** Options that choose what the format actions export. */
  children?: ReactNode;
  onOpenChange?: (open: boolean) => void;
  onExport: (format: Format) => void;
  formats?: Format[];
  onJson?: () => void;
  /** Adds a copy item under a separator. */
  onCopy?: () => void;
  copyLabel?: string;
  trigger?: "button" | "dock" | "icon";
  disabled?: boolean;
}) {
  const t = useT();
  const triggerEl =
    trigger === "button" ? (
      <button
        type="button"
        className="o-btn o-btn-secondary o-sm"
        aria-label={label}
      />
    ) : trigger === "dock" ? (
      <button type="button" className="o-btn o-btn-quiet" />
    ) : (
      <button
        type="button"
        className="o-btn o-btn-quiet o-sm o-icon-btn"
        aria-label={label}
      />
    );
  return (
    <DropdownMenu onOpenChange={onOpenChange}>
      <DropdownMenuTrigger disabled={disabled} render={triggerEl}>
        <DownloadSimpleIcon aria-hidden />
        {trigger === "icon" ? null : (
          <span className={trigger === "dock" ? "o-t" : "o-export-label"}>
            {t("common.export")}
          </span>
        )}
        {trigger === "button" ? <CaretDownIcon aria-hidden /> : null}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={trigger === "dock" ? "top" : "bottom"}
        align={trigger === "dock" ? "center" : "end"}
        sideOffset={trigger === "dock" ? 12 : 8}
        className="w-60 p-1.5"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
          {children}
          {formats.map((format) => {
            const Icon = FORMATS[format].icon;
            return (
              <DropdownMenuItem key={format} onClick={() => onExport(format)}>
                <Icon aria-hidden />
                {t(FORMATS[format].labelKey)}
              </DropdownMenuItem>
            );
          })}
          {onJson ? (
            <DropdownMenuItem onClick={onJson}>
              <BracketsCurlyIcon aria-hidden />
              Download JSON
            </DropdownMenuItem>
          ) : null}
          {onCopy ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onCopy}>
                <CopyIcon aria-hidden />
                {copyLabel ?? t("common.copy")}
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
