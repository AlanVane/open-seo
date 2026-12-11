import { useLocation } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { chromeCopy } from "@/lib/site-copy";
import { localeFromPath } from "@/lib/site-i18n";

/** Newsletter subscribe form. Shared by the marketing footer and home page. */
export function NewsletterSignup() {
  const { pathname } = useLocation();
  const copy = chromeCopy[localeFromPath(pathname)];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(
          (data as { error?: string }).error || copy.somethingWentWrong,
        );
      }
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : copy.somethingWentWrong,
      );
    }
  };

  if (status === "success") {
    return <p className="text-sm text-neutral-900">{copy.subscribed}</p>;
  }

  return (
    <form onSubmit={handleSubmit} autoComplete="on">
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          {copy.emailLabel}
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          disabled={status === "loading"}
          className="h-10 min-w-0 flex-1 rounded-lg border border-[var(--color-border-subtle)] bg-white px-3 text-sm text-neutral-900 placeholder:text-neutral-500 transition focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-10 shrink-0 rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50"
        >
          {status === "loading" ? "..." : copy.subscribe}
        </button>
      </div>
      {status === "error" && (
        <p className="mt-2 text-xs text-red-600">{errorMessage}</p>
      )}
    </form>
  );
}
