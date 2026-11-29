/**
 * Yad2 link for a used pick: lands the visitor on listings of that exact model and year, so they never have to filter.
 * Pure (no React) so it can be tested. Used cars are built in expandedCatalog as id `used:<make>/<model>/<gen>` and
 * years "<year> · יד שנייה · ..." — we read both back instead of duplicating the lookup.
 */
import { MAKES, yad2Search } from "../../../data/generations";
import type { Car } from "../../home/types";

export function yad2UrlFor(car: Car): string | null {
  if (car.condition !== "used") return null;
  const [makeId, modelId] = car.id.replace(/^used:/, "").split("/");
  const make = MAKES.find((m) => m.id === makeId);
  const model = make?.models.find((m) => m.id === modelId);
  const year = Number.parseInt(car.years, 10);
  if (!make || !model || !Number.isFinite(year)) return null;
  return yad2Search(make, model, year);
}
