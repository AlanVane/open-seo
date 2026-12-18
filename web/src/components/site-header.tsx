import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { APP_SIGN_IN_URL } from "@/lib/app-url";
import { featureGroupsFor } from "@/lib/feature-pages.zh-cn";
import { chromeCopy } from "@/lib/site-copy";
import {
  LOCALE_NAMES,
  localeFromPath,
  localeHref,
  otherLocale,
  siteHref,
  type SiteLocale,
} from "@/lib/site-i18n";

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function MenuIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function CloseIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

function ArrowRightIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

function GlobeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18z" />
    </svg>
  );
}

export function SiteHeader({ githubStarCount }: { githubStarCount: string }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  const copy = chromeCopy[locale];
  // Only pages that exist in the other language get a switch, so it never
  // lands on the English page under a Chinese URL.
  const switchTo = localeHref(pathname, otherLocale(locale));

  // Ordered by how often mobile visitors open them. Skills, Strategy Library
  // and Blog stay reachable from Docs, the footer and the desktop nav.
  const mobileNavLinks = [
    { label: copy.pricing, href: siteHref("/pricing", locale) },
    { label: copy.features, href: siteHref("/features", locale) },
    { label: copy.agentSetup, href: siteHref("/docs/agent-setup", locale) },
    { label: copy.docs, href: siteHref("/docs", locale) },
  ];

  // Keep the page behind the open mobile menu from scrolling. The menu is
  // md:hidden, so close it at desktop widths to release the lock.
  // Lock <html>, not <body>: app.css clips overflow-x on both, so overflow on
  // <body> no longer reaches the viewport and would make <body> the sticky
  // header's scroll container, leaving the header and menu scrolled off screen.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      root.style.overflow = prevOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#ded9d2] bg-[#f5f1ec]/95 backdrop-blur-xl">
      <div className="relative mx-auto w-full max-w-[1232px] px-6">
        <nav
          aria-label={copy.mainNavigation}
          className="flex h-16 items-center gap-10 md:h-[76px] lg:gap-14"
        >
          <Link
            to={siteHref("/", locale)}
            className="text-xl font-medium tracking-[-0.06em] hover:opacity-80 transition-opacity"
          >
            OpenSEO
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            <FeatureDropdown locale={locale} />
            <ResourcesDropdown locale={locale} />
            <Link
              to={siteHref("/pricing", locale)}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
            >
              {copy.pricing}
            </Link>
          </div>

          <div className="ml-auto flex items-center justify-end gap-2 sm:gap-3">
            {switchTo ? (
              <Link
                to={switchTo}
                className="hidden h-9 items-center gap-1.5 px-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 md:inline-flex"
              >
                <GlobeIcon />
                {LOCALE_NAMES[otherLocale(locale)]}
              </Link>
            ) : null}
            <button
              type="button"
              aria-label={mobileMenuOpen ? copy.closeMenu : copy.openMenu}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-neutral-900 transition-colors hover:bg-[#ebe5dd] md:hidden"
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
            <a
              href="https://github.com/every-app/open-seo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={copy.githubStars(githubStarCount)}
              className="group hidden h-9 items-center gap-1.5 px-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 md:inline-flex"
            >
              <GitHubIcon size={16} />
              <span className="text-neutral-500 transition-colors group-hover:text-neutral-900">
                {githubStarCount}
              </span>
            </a>
            <a
              href={APP_SIGN_IN_URL}
              className="hidden h-9 items-center gap-2 border-l border-[#ded9d2] pl-5 text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-600 md:inline-flex"
            >
              {copy.signIn} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>

        {mobileMenuOpen ? (
          <div className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-[#ded9d2] bg-[#f5f1ec] px-6 pb-8 md:hidden">
            <nav aria-label={copy.mobileNavigation}>
              {mobileNavLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-15 items-center justify-between gap-4 border-b border-[#ded9d2] text-[28px] font-medium tracking-[-0.02em] text-neutral-900 transition-colors active:text-neutral-500"
                >
                  {item.label}
                  <span className="text-neutral-400">
                    <ArrowRightIcon />
                  </span>
                </a>
              ))}
              {switchTo ? (
                <Link
                  to={switchTo}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-15 items-center justify-between gap-4 border-b border-[#ded9d2] text-[28px] font-medium tracking-[-0.02em] text-neutral-900 transition-colors active:text-neutral-500"
                >
                  <span className="flex items-center gap-3">
                    <GlobeIcon size={26} />
                    {LOCALE_NAMES[otherLocale(locale)]}
                  </span>
                  <span className="text-neutral-400">
                    <ArrowRightIcon />
                  </span>
                </Link>
              ) : null}
            </nav>

            <div className="mt-8 grid gap-3">
              <a
                href={APP_SIGN_IN_URL}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-13 items-center justify-center rounded-xl bg-neutral-950 px-3 text-base font-medium text-white transition-colors hover:bg-neutral-800"
              >
                {copy.tryOpenSeo}
              </a>
              <a
                href={APP_SIGN_IN_URL}
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-13 items-center justify-center rounded-xl border border-[#ded9d2] bg-white px-3 text-base font-medium text-neutral-800 transition-colors hover:border-neutral-900"
              >
                {copy.signIn}
              </a>
            </div>

            <a
              href="https://github.com/every-app/open-seo"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={copy.githubStars(githubStarCount)}
              className="mt-4 inline-flex h-12 items-center gap-2 rounded-full border border-[#ded9d2] px-5 text-base font-medium text-neutral-900 transition-colors hover:border-neutral-900"
            >
              <GitHubIcon size={18} />
              <span className="text-neutral-500">{githubStarCount}</span>
            </a>
          </div>
        ) : null}
      </div>
    </header>
  );
}

function ResourcesDropdown({ locale }: { locale: SiteLocale }) {
  const copy = chromeCopy[locale];
  const { resourceItems } = copy;
  const resources = [
    {
      label: resourceItems.mcp.label,
      href: siteHref("/docs/mcp", locale),
      description: resourceItems.mcp.description,
    },
    {
      label: resourceItems.skills.label,
      href: siteHref("/docs/skills", locale),
      description: resourceItems.skills.description,
    },
    {
      label: resourceItems.library.label,
      href: siteHref("/library", locale),
      description: resourceItems.library.description,
    },
    {
      label: resourceItems.blog.label,
      href: siteHref("/blogs", locale),
      description: resourceItems.blog.description,
    },
    {
      label: resourceItems.docs.label,
      href: siteHref("/docs", locale),
      description: resourceItems.docs.description,
    },
  ];

  return (
    <div className="group relative">
      <a
        href="/blogs"
        className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 md:hidden"
      >
        {copy.resources}
      </a>
      <button
        type="button"
        className="hidden h-10 items-center text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 md:inline-flex"
      >
        {copy.resources}
      </button>
      <div className="pointer-events-none absolute left-0 top-[calc(100%-2px)] z-20 hidden w-[280px] pt-2 opacity-0 transition md:block group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
        <div className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-3 shadow-xl shadow-neutral-900/10">
          {resources.map((resource) => (
            <a
              key={resource.href}
              href={resource.href}
              className="block rounded-md px-3 py-2.5 transition-colors hover:bg-[#f5f1ec]"
            >
              <span className="block text-sm font-semibold text-neutral-900">
                {resource.label}
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-neutral-600">
                {resource.description}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeatureDropdown({ locale }: { locale: SiteLocale }) {
  const copy = chromeCopy[locale];
  const featureColumns = [
    ...featureGroupsFor(locale).map((group) => ({
      label: group.label,
      links: group.pages.map((page) => ({
        href: siteHref(`/features/${page.slug}`, locale),
        title: page.eyebrow,
        description: page.navDescription,
      })),
    })),
    {
      label: copy.aiAgents,
      links: [
        {
          href: siteHref("/features/mcp", locale),
          title: copy.openSeoMcp.label,
          description: copy.openSeoMcp.description,
        },
        {
          href: siteHref("/google-search-console-mcp", locale),
          title: copy.searchConsoleMcp.label,
          description: copy.searchConsoleMcp.description,
        },
      ],
    },
  ];

  return (
    <div className="group relative">
      <Link
        to={siteHref("/features", locale)}
        className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 md:hidden"
      >
        {copy.features}
      </Link>
      <button
        type="button"
        className="hidden h-10 items-center text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 md:inline-flex"
      >
        {copy.features}
      </button>
      <div className="pointer-events-none absolute left-0 top-[calc(100%-2px)] z-20 hidden w-[560px] pt-2 opacity-0 transition md:block group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
        <div className="rounded-lg border border-[var(--color-border-subtle)] bg-white p-5 shadow-xl shadow-neutral-900/10">
          {/* Each column spans the same four subgrid rows (heading + three
              links), so links in neighboring columns line up even when a
              description wraps. */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            {featureColumns.map((column, index) => (
              <div
                key={column.label}
                className="row-span-4 grid grid-rows-subgrid gap-y-1"
              >
                <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {column.label}
                </p>
                {column.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="self-start rounded-md px-2 py-1.5 transition-colors hover:bg-[#f5f1ec]"
                  >
                    <span className="block text-sm font-semibold text-neutral-900">
                      {link.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-neutral-600">
                      {link.description}
                    </span>
                  </a>
                ))}
                {index === featureColumns.length - 1 ? (
                  <a
                    href={siteHref("/features", locale)}
                    className="self-start rounded-md border border-[var(--color-border-subtle)] bg-[#f5f1ec] px-2 py-1.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
                  >
                    {copy.viewAllFeatures}{" "}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
