/**
 * Entry point for the home page's Contribution Worlds widget.
 * Replaces the server-rendered 2D heatmap inside [data-kr-cw] with the
 * interactive 3D porcelain board.
 */
import { render } from "preact";
import { ContributionWorlds, type ContributionDay } from "./ContributionWorlds";

function readDays(): ContributionDay[] {
  const el = document.getElementById("kr-cw-data");
  if (!el) return [];
  try {
    const parsed = JSON.parse(el.textContent || "{}");
    const days = Array.isArray(parsed.days) ? parsed.days : [];
    return days
      .filter((d: unknown): d is ContributionDay => {
        const x = d as Partial<ContributionDay> | null;
        return !!x && typeof x.date === "string" && typeof x.count === "number" && Number.isFinite(x.count);
      })
      .map((d: ContributionDay) => ({ date: d.date, count: d.count, level: typeof d.level === "number" ? d.level : undefined }));
  } catch {
    return [];
  }
}

const mount = document.querySelector<HTMLElement>("[data-kr-cw]");
const days = readDays();
if (mount && days.length) render(<ContributionWorlds days={days} />, mount);
