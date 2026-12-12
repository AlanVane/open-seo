import { Link, useLocation } from "@tanstack/react-router";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";
import { notFoundCopy } from "@/lib/site-copy";
import { localeFromPath, siteHref } from "@/lib/site-i18n";

export function NotFound() {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const copy = notFoundCopy[locale];

  return (
    <HomeLayout
      {...baseOptions(locale)}
      className="text-center py-32 justify-center"
    >
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-6xl font-bold text-fd-muted-foreground">404</h1>
        <h2 className="text-2xl font-semibold">{copy.title}</h2>
        <p className="text-fd-muted-foreground max-w-md">{copy.body}</p>
        <Link
          to={siteHref("/", locale)}
          className="mt-4 px-4 py-2 rounded-lg bg-fd-primary text-fd-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
        >
          {copy.backHome}
        </Link>
      </div>
    </HomeLayout>
  );
}
