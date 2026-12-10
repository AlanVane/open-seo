import { Link } from "@tanstack/react-router";
import { btnClass } from "@/client/components/optic";
import { StatusCard } from "@/client/components/StatusCard";
import { useT } from "@/client/i18n/I18nProvider";

export function NotFound() {
  const t = useT();
  return (
    <div className="flex min-h-full items-center justify-center p-4">
      <StatusCard
        title="404"
        actions={
          <Link to="/" className={btnClass("primary")}>
            {t("common.home")}
          </Link>
        }
      >
        {t("common.notFoundBody")}
      </StatusCard>
    </div>
  );
}
