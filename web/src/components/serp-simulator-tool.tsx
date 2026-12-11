import { useEffect, useRef, useState } from "react";
import { toolComponentCopy } from "@/lib/free-tools/copy";
import { trackTool } from "@/lib/free-tools/analytics";
import { FIELD_CLASS, FieldLabel } from "@/lib/free-tools/form";
import type { SiteLocale } from "@/lib/site-i18n";

const TOOL = "serp-simulator";
const DESKTOP_TITLE_WIDTH = 600;
const TITLE_FONT = "20px Arial, sans-serif";
const EXAMPLE_URL = "https://openseo.so/serp-simulator";

export function SerpSimulatorTool({ locale = "en" }: { locale?: SiteLocale }) {
  const t = toolComponentCopy[locale].serpSimulator;
  const dataLocale = locale === "zh-cn" ? "zh-CN" : "en-US";
  const [title, setTitle] = useState(t.exampleTitle);
  const [description, setDescription] = useState(t.exampleDescription);
  const [url, setUrl] = useState(EXAMPLE_URL);
  const [showDate, setShowDate] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [titleWidth, setTitleWidth] = useState<number | null>(null);
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const editTracked = useRef(false);

  useEffect(() => {
    canvas.current ??= document.createElement("canvas");
    const context = canvas.current.getContext("2d");
    if (!context) return;
    context.font = TITLE_FONT;
    setTitleWidth(Math.round(context.measureText(title).width));
  }, [title]);

  const trackFirstEdit = () => {
    if (editTracked.current) return;
    editTracked.current = true;
    trackTool("tool_run", TOOL);
    trackTool("tool_result", TOOL);
  };

  const displayUrl = url.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const [host, ...segments] = displayUrl.split("/");
  const today = new Date().toLocaleDateString(dataLocale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const desktop = device === "desktop";
  const overDesktop = titleWidth !== null && titleWidth > DESKTOP_TITLE_WIDTH;

  return (
    <div>
      <div className="rounded-xl border border-[var(--color-border-subtle)] bg-white p-4 md:p-5">
        <div className="grid gap-3">
          <div>
            <FieldLabel htmlFor="serp-title">{t.labelTitle}</FieldLabel>
            <input
              id="serp-title"
              type="text"
              maxLength={300}
              value={title}
              onChange={(e) => {
                trackFirstEdit();
                setTitle(e.target.value);
              }}
              className={`mt-1 ${FIELD_CLASS}`}
            />
            <p
              className={`mt-1.5 text-xs ${overDesktop ? "text-amber-800" : "text-[var(--color-brand-muted)]"}`}
            >
              {t.characterCount(title.length)} &middot;{" "}
              {titleWidth === null ? t.measuringWidth : `${titleWidth}px`}
              {overDesktop ? t.overDesktop : t.desktopGuide}
            </p>
          </div>

          <div>
            <FieldLabel htmlFor="serp-description">
              {t.labelDescription}
            </FieldLabel>
            <textarea
              id="serp-description"
              rows={3}
              maxLength={1000}
              value={description}
              onChange={(e) => {
                trackFirstEdit();
                setDescription(e.target.value);
              }}
              className={`mt-1 ${FIELD_CLASS} h-auto py-2.5`}
            />
            <p className="mt-1.5 text-xs text-[var(--color-brand-muted)]">
              {t.characterCount(description.length)} &middot;{" "}
              {t.descriptionNote}
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <FieldLabel htmlFor="serp-url">{t.labelUrl}</FieldLabel>
              <input
                id="serp-url"
                type="text"
                inputMode="url"
                spellCheck={false}
                value={url}
                onChange={(e) => {
                  trackFirstEdit();
                  setUrl(e.target.value);
                }}
                className={`mt-1 ${FIELD_CLASS}`}
              />
            </div>
            <label className="flex h-11 items-center gap-2 text-sm text-neutral-700">
              <input
                type="checkbox"
                checked={showDate}
                onChange={(e) => setShowDate(e.target.checked)}
                className="h-4 w-4 rounded border-[var(--color-border-subtle)]"
              />
              {t.showDate}
            </label>
          </div>
        </div>
        <p className="mt-2.5 text-xs text-[var(--color-brand-muted)]">
          {t.privacyNote}
        </p>
      </div>

      <section className="mt-6" aria-label={t.previewAria}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-neutral-950">
            {t.previewHeading}
          </h2>
          <div
            role="group"
            aria-label={t.deviceGroupAria}
            className="inline-flex rounded-lg border border-[var(--color-border-subtle)] bg-white p-1"
          >
            {(["desktop", "mobile"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={device === option}
                onClick={() => setDevice(option)}
                className={`min-h-11 rounded-md px-4 text-sm font-medium capitalize focus-visible:outline-2 focus-visible:outline-offset-2 ${device === option ? "bg-neutral-950 text-white" : "text-neutral-700 hover:bg-neutral-100"}`}
              >
                {option === "desktop" ? t.deviceDesktop : t.deviceMobile}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-[var(--color-brand-muted)]">
          {desktop ? t.desktopPreviewNote : t.mobilePreviewNote}{" "}
          {t.approximateNote}
        </p>
        <p
          className={`mt-2 text-xs text-[var(--color-brand-muted)] ${desktop ? "min-[700px]:hidden" : "min-[420px]:hidden"}`}
        >
          {t.scrollSideways}
        </p>
        <div
          role="region"
          aria-label={t.regionAria(device)}
          tabIndex={0}
          className="mt-3 overflow-x-auto rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <div
            className={`w-max rounded-xl border border-[var(--color-border-subtle)] bg-white ${desktop ? "p-5" : "p-4"}`}
          >
            <div
              className={desktop ? "w-[600px]" : "w-[328px]"}
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              <p className="truncate text-xs text-neutral-700">
                {host}
                {desktop && segments.length > 0
                  ? ` › ${segments.join(" › ")}`
                  : ""}
              </p>
              <p
                className={`mt-1 text-[20px] leading-7 text-[#1a0dab] ${desktop ? "truncate" : "line-clamp-2 [overflow-wrap:anywhere]"}`}
              >
                {title}
              </p>
              <p
                className={`mt-1 text-[14px] leading-[22px] text-neutral-600 [overflow-wrap:anywhere] ${desktop ? "line-clamp-2" : "line-clamp-3"}`}
              >
                {showDate ? (
                  <span className="text-neutral-500">{today} — </span>
                ) : null}
                {description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <p className="mt-3 text-xs text-[var(--color-brand-muted)]">
        {t.googleNote}
      </p>
    </div>
  );
}
