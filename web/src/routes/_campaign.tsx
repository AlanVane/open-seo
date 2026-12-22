import { createFileRoute, Outlet } from "@tanstack/react-router";

/**
 * Layout for paid-traffic landing pages. No site navigation: each page brings
 * its own header, and the only way out is the page's own calls to action.
 */
export const Route = createFileRoute("/_campaign")({
  head: () => ({
    meta: [{ name: "robots", content: "noindex" }],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: CampaignLayout,
});

function CampaignLayout() {
  return (
    <div className="itc itc-campaign">
      <Outlet />

      <footer className="itc-campaign-footer itc-caption itc-subtle">
        <div className="itc-container">
          <p style={{ margin: 0 }}>© 2026 Every App, Inc.</p>
          <nav aria-label="Legal">
            {/* The only links that leave the page besides sign-up. Terms are
                agreed to on the sign-up page. */}
            <a href="/privacy">Privacy</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
