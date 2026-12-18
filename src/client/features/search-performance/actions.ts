import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { normalizeExportValue, type CsvValue } from "@/client/lib/csv";
import { getStandardErrorMessage } from "@/client/lib/error-messages";
import { exportRows } from "@/client/lib/exportRows";
import { captureClientEvent } from "@/client/lib/posthog";
import { saveKeywords } from "@/serverFunctions/keywords";
import { exportSearchPerformanceTable } from "@/serverFunctions/searchPerformance";
import type {
  SearchPerformanceTab,
  SearchPerformanceTableDimension,
} from "@/types/schemas/search-performance";
import type {
  OpportunityRow,
  Report,
  SearchPerformanceTableRow,
} from "./SearchPerformanceColumns";
import type { FilterInput } from "./searchPerformanceQueries";
import { copyText } from "@/client/lib/clipboard";
import { getClientT } from "@/client/i18n/getClientT";

export type ExportFormat = "csv" | "excel" | "sheets";

type ExportTable = { filename: string; headers: string[]; rows: CsvValue[][] };

function stamp(range: Report["range"]) {
  return `${range.startDate}-to-${range.endDate}`;
}

function runExport(table: ExportTable, format: ExportFormat): Promise<void> {
  return exportRows({ format, feature: "search_performance", ...table });
}

export function useExportSearchPerformance({
  projectId,
  tab,
  dimension,
  filterInput,
  connected,
  stale,
  opportunities,
  opportunitiesReady,
  showPosition,
  isGenerativeAi,
}: {
  projectId: string;
  tab: SearchPerformanceTab;
  dimension: SearchPerformanceTableDimension;
  filterInput: FilterInput;
  connected: Report | undefined;
  stale: boolean;
  opportunities: OpportunityRow[];
  opportunitiesReady: boolean;
  showPosition: boolean;
  isGenerativeAi: boolean;
}) {
  const [exporting, setExporting] = useState(false);

  const exportTable = async (format: ExportFormat) => {
    if (!connected || stale || exporting) return;
    setExporting(true);
    try {
      if (tab === "striking") {
        if (!opportunitiesReady) return;
        await exportOpportunities(opportunities, connected.range, format);
        return;
      }
      const data = await exportSearchPerformanceTable({
        data: { dimension, ...filterInput, projectId },
      });
      await exportDimension({
        dimension,
        rows: data.rows,
        range: connected.range,
        format,
        showPosition,
        isGenerativeAi,
      });
    } catch (error) {
      toast.error(
        getStandardErrorMessage(error, getClientT()("sp.exportFailed")),
      );
    } finally {
      setExporting(false);
    }
  };

  return { exporting, exportTable };
}

function exportOpportunities(
  rows: OpportunityRow[],
  range: Report["range"],
  format: ExportFormat,
): Promise<void> {
  const t = getClientT();
  return runExport(
    {
      filename: `search-performance-striking-distance-${stamp(range)}`,
      headers: [
        t("sp.col.query"),
        t("sp.col.page"),
        t("sp.col.impressions"),
        t("sp.col.clicks"),
        t("sp.col.position"),
      ],
      rows: rows.map((row) => [
        row.query,
        row.page,
        row.impressions,
        row.clicks,
        row.position,
      ]),
    },
    format,
  );
}

/** The full queries or pages dataset (fetched separately, not the visible
 *  page), so pagination never truncates a download. */
function exportDimension({
  dimension,
  rows,
  range,
  format,
  showPosition,
  isGenerativeAi = false,
}: {
  dimension: SearchPerformanceTableDimension;
  rows: Omit<SearchPerformanceTableRow, "prevClicks">[];
  range: Report["range"];
  format: ExportFormat;
  showPosition: boolean;
  isGenerativeAi?: boolean;
}): Promise<void> {
  const t = getClientT();
  const isPage = dimension === "page";
  const prefix = isGenerativeAi
    ? "search-performance-ai"
    : "search-performance";
  return runExport(
    {
      filename: `${prefix}-${isPage ? "pages" : "queries"}-${stamp(range)}`,
      headers: [
        isPage ? t("sp.col.page") : t("sp.col.query"),
        t("sp.col.clicks"),
        t("sp.col.impressions"),
        `${t("sp.col.ctr")} (%)`,
        ...(showPosition ? [t("sp.col.position")] : []),
      ],
      rows: rows.map((row) => [
        row.key,
        row.clicks,
        row.impressions,
        // CTR is a 0-1 ratio; exports keep two decimals, which would turn
        // 0.0234 into 0.02. As a percentage the same precision reads 2.34.
        Math.round(row.ctr * 10_000) / 100,
        ...(showPosition ? [row.position] : []),
      ]),
    },
    format,
  );
}

/** Copies queries one per line. GSC query strings are untrusted and may
 *  begin with =, +, - or @, so each is sanitized for spreadsheets. */
export async function copyQueries(queries: string[]) {
  try {
    await copyText(
      queries.map((query) => normalizeExportValue(query)).join("\n"),
    );
    toast.success(
      getClientT()("saved.imported", {
        count: queries.length,
        noun: getClientT()(
          queries.length === 1 ? "saved.keywordOne" : "saved.keywordMany",
        ),
      }),
    );
  } catch {
    toast.error(getClientT()("sp.copyError"));
  }
}

/** Saves Search Console queries to the project's saved keywords. */
export function useSaveQueriesAsKeywords(
  projectId: string,
  onSaved?: () => void,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (keywords: string[]) =>
      saveKeywords({ data: { projectId, keywords } }),
    onSuccess: (_result, keywords) => {
      captureClientEvent("keyword:save", {
        source_feature: "search_performance",
        keyword_count: keywords.length,
      });
      void queryClient.invalidateQueries({
        queryKey: ["savedKeywords", projectId],
      });
      toast.success(
        getClientT()(
          keywords.length === 1
            ? "keywords.savedToast.one"
            : "keywords.savedToast.many",
          { count: keywords.length },
        ),
      );
      onSaved?.();
    },
  });
}
