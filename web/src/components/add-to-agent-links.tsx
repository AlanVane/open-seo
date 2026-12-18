import { useEffect, useState } from "react";
import { APP_ORIGIN } from "@/lib/app-url";
import type { SiteLocale } from "@/lib/site-i18n";
import { useSiteLocale } from "@/lib/use-site-locale";
import { getAgentSetupPrompt } from "../../../src/client/features/ai-mcp/agentSetupPrompt";
import { ONE_CLICK_INSTALLS } from "../../../src/client/features/ai-mcp/agentInstalls";

const BUTTON_CLASS =
  "inline-flex h-10 items-center gap-2 rounded-md border border-fd-border px-4 text-sm font-medium text-fd-foreground no-underline transition-colors hover:border-fd-foreground";

const SETUP_PROMPT = getAgentSetupPrompt(APP_ORIGIN);

const COPY: Record<
  SiteLocale,
  {
    addTo: (name: string) => string;
    copySetupPrompt: string;
    copied: string;
    copyFailed: string;
  }
> = {
  en: {
    addTo: (name) => `Add to ${name}`,
    copySetupPrompt: "Copy setup prompt",
    copied: "Copied",
    copyFailed: "Couldn't copy",
  },
  "zh-cn": {
    addTo: (name) => `添加到 ${name}`,
    copySetupPrompt: "复制设置提示词",
    copied: "已复制",
    copyFailed: "复制失败",
  },
};

// The app's "Add to ChatGPT" and "Add to Claude" links, with its icons. Each
// page passes its own button classes so the links match the buttons around them.
export function AddToAgentLinks({ className }: { className: string }) {
  const copy = COPY[useSiteLocale()];
  return ONE_CLICK_INSTALLS.map(({ agent, name, href, Icon }) => (
    <a
      key={agent}
      href={href}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      <Icon width={16} height={16} />
      {copy.addTo(name)}
    </a>
  ));
}

// The same links as a row of buttons, for MDX pages. Skill pages add a button
// that copies the setup prompt, for agents without a one-click install.
export function AddToAgentButtons({
  copySetupPrompt = false,
}: {
  copySetupPrompt?: boolean;
}) {
  const copy = COPY[useSiteLocale()];
  return (
    <div className="not-prose my-6 flex flex-wrap gap-3">
      <AddToAgentLinks className={BUTTON_CLASS} />
      {copySetupPrompt ? (
        <CopyPromptButton prompt={SETUP_PROMPT} label={copy.copySetupPrompt} />
      ) : null}
    </div>
  );
}

type CopyStatus = "idle" | "copied" | "failed";

export function CopyPromptButton({
  prompt,
  label,
}: {
  prompt: string;
  label: string;
}) {
  const copyText = COPY[useSiteLocale()];
  const [status, setStatus] = useState<CopyStatus>("idle");
  const labels: Record<CopyStatus, string> = {
    idle: label,
    copied: copyText.copied,
    failed: copyText.copyFailed,
  };

  useEffect(() => {
    if (status === "idle") return;
    const id = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(id);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button type="button" onClick={copy} className={BUTTON_CLASS}>
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
      <span aria-live="polite">{labels[status]}</span>
    </button>
  );
}
