import { entries } from "remeda";
import { type DistanceUnit, formatDistance } from "@/shared/distance-unit";
import { getClientT } from "@/client/i18n/getClientT";
import type { MessageKey } from "@/shared/i18n/messages";

// Grid size and spacing as the area a customer would recognize. The width is
// (gridSize - 1) × spacing, and each point is one paid search per keyword.
export const LOCAL_AREAS = {
  neighborhood: { nameKey: "ls.area.neighborhood", gridSize: 3, spacingKm: 1 },
  town: { nameKey: "ls.area.town", gridSize: 3, spacingKm: 2 },
  city: { nameKey: "ls.area.city", gridSize: 5, spacingKm: 2 },
  metro: { nameKey: "ls.area.metro", gridSize: 5, spacingKm: 5 },
} as const satisfies Record<
  string,
  { nameKey: MessageKey; gridSize: number; spacingKm: number }
>;
export type LocalArea = keyof typeof LOCAL_AREAS;

export function isLocalArea(value: unknown): value is LocalArea {
  return typeof value === "string" && Object.hasOwn(LOCAL_AREAS, value);
}

/** Picker options, e.g. Town: "4 km wide", 9 points. */
export function localAreaOptions(unit: DistanceUnit) {
  const t = getClientT();
  return entries(LOCAL_AREAS).map(([value, area]) => ({
    value,
    name: t(area.nameKey),
    gridSize: area.gridSize,
    width: t("ls.areaWidth", {
      width: formatDistance((area.gridSize - 1) * area.spacingKm, unit),
    }),
    points: area.gridSize * area.gridSize,
  }));
}

/** The area a tracker's grid matches, or null for a grid saved before areas
 *  replaced free-form grid settings. */
export function localAreaOf(grid: { gridSize: number; spacingKm: number }) {
  return (
    entries(LOCAL_AREAS).find(
      ([, area]) =>
        area.gridSize === grid.gridSize && area.spacingKm === grid.spacingKm,
    )?.[0] ?? null
  );
}
