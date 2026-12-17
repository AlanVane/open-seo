import { Link, useLocation } from "@tanstack/react-router";
import { SocialLinks } from "@/components/social-links";
import { featureGroupsFor } from "@/lib/feature-pages.zh-cn";
import { freeToolList } from "@/lib/free-tools/tool-pages";
import { freeToolsZh } from "@/lib/free-tools/tool-pages.zh-cn";
import { chromeCopy } from "@/lib/site-copy";
import { localeFromPath, siteHref } from "@/lib/site-i18n";

export function SiteFooter({ className }: { className?: string }) {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const copy = chromeCopy[locale];

  const featureLinks = featureGroupsFor(locale).flatMap((group) =>
    group.pages.map((page) => ({
      label: page.eyebrow,
      href: siteHref(`/features/${page.slug}`, locale),
    })),
  );

  return (
    <div className={className}>
      <Link
        to={siteHref("/", locale)}
        className="text-sm font-semibold text-neutral-900"
      >
        OpenSEO
      </Link>
      <p className="mt-1">
        {copy.partOfBefore}
        <a href="https://everyapp.com">EveryApp</a>
        {copy.partOfAfter}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
        <div>
          <p className="font-semibold text-neutral-900">{copy.features}</p>
          <div className="mt-2 flex flex-col gap-1.5">
            {featureLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <Link to={siteHref("/features", locale)}>{copy.allFeatures}</Link>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <p className="font-semibold text-neutral-900">{copy.aiAgents}</p>
            <div className="mt-2 flex flex-col gap-1.5">
              <Link to={siteHref("/features/mcp", locale)}>OpenSEO MCP</Link>
              <Link to={siteHref("/google-search-console-mcp", locale)}>
                Google Search Console MCP
              </Link>
              <Link to={siteHref("/keyword-research-mcp", locale)}>
                Keyword Research MCP
              </Link>
            </div>
          </div>

          <div>
            <p className="font-semibold text-neutral-900">{copy.compare}</p>
            <div className="mt-2 flex flex-col gap-1.5">
              <Link to={siteHref("/openseo-vs-dataforseo", locale)}>
                {copy.compareLinks.vsDataForSeo}
              </Link>
              <Link to={siteHref("/semrush-alternative", locale)}>
                {copy.compareLinks.semrushAlternative}
              </Link>
              <Link to={siteHref("/semrush-pricing", locale)}>
                {copy.compareLinks.semrushPricing}
              </Link>
              <Link to={siteHref("/ahrefs-alternative", locale)}>
                {copy.compareLinks.ahrefsAlternative}
              </Link>
              <Link to={siteHref("/ahrefs-pricing", locale)}>
                {copy.compareLinks.ahrefsPricing}
              </Link>
              <Link to={siteHref("/ahrefs-free-trial", locale)}>
                {copy.compareLinks.ahrefsFreeTrial}
              </Link>
            </div>
          </div>
        </div>

        <div>
          <p className="font-semibold text-neutral-900">{copy.resources}</p>
          <div className="mt-2 flex flex-col gap-1.5">
            <a href={siteHref("/docs/mcp", locale)}>
              {copy.resourceItems.mcp.label}
            </a>
            <a href={siteHref("/docs/skills", locale)}>
              {copy.resourceItems.skills.label}
            </a>
            <Link to={siteHref("/library", locale)}>
              {copy.resourceItems.library.label}
            </Link>
            <Link to={siteHref("/open-source-seo", locale)}>
              {copy.openSource}
            </Link>
            <Link to={siteHref("/blogs", locale)}>
              {copy.resourceItems.blog.label}
            </Link>
            <a href={siteHref("/docs", locale)}>
              {copy.resourceItems.docs.label}
            </a>
          </div>
        </div>

        <div>
          <p className="font-semibold text-neutral-900">{copy.freeTools}</p>
          <div className="mt-2 flex flex-col gap-1.5">
            {freeToolList.map((tool) => (
              <a key={tool.slug} href={siteHref(tool.path, locale)}>
                {locale === "zh-cn" ? freeToolsZh[tool.slug].name : tool.name}
              </a>
            ))}
            <Link to={siteHref("/google-search-console-mcp", locale)}>
              Google Search Console MCP
            </Link>
            <Link to={siteHref("/tools", locale)}>{copy.allFreeTools}</Link>
          </div>
        </div>

        <div>
          <p className="font-semibold text-neutral-900">{copy.company}</p>
          <div className="mt-2 flex flex-col gap-1.5">
            <Link to={siteHref("/about", locale)}>{copy.about}</Link>
            <Link to={siteHref("/careers", locale)}>{copy.careers}</Link>
            <Link to={siteHref("/why-openseo", locale)}>{copy.whyOpenSeo}</Link>
            <Link to={siteHref("/support", locale)}>{copy.support}</Link>
            <Link to={siteHref("/roadmap", locale)}>{copy.roadmap}</Link>
            <Link to={siteHref("/pricing", locale)}>{copy.pricing}</Link>
            <a
              href="https://github.com/every-app/open-seo"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://discord.gg/c9uGs3cFXr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discord
            </a>
            <Link to="/privacy">{copy.privacy}</Link>
            <Link to="/terms-and-conditions">{copy.terms}</Link>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <a
          href="https://www.ycombinator.com/companies/openseo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-md border border-neutral-300 bg-white/60 px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6600]"
        >
          <img src="/y-combinator.svg" alt="" width={24} height={24} />
          <span>{copy.backedByYc}</span>
        </a>
        <SocialLinks />
      </div>
    </div>
  );
}
