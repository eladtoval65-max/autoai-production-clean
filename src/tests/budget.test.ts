import { beforeAll, describe, expect, it } from "vitest";
import { loadAllFacts } from "../data/facts";
import { budgetPicks } from "../features/budget/model/budgetPicks";
import { yad2UrlFor } from "../features/budget/model/yad2Link";
import { compareLease, defaultsFor, usedAlternative } from "../features/leasing/model/leasing";

beforeAll(() => loadAllFacts());

describe("budget picks", () => {
  it("only cars within the tier, cheapest to run first, one per model", () => {
    const { fresh, used } = budgetPicks(150000);
    for (const list of [fresh, used]) {
      expect(list.every((p) => p.car.price <= 150000 && p.car.price >= 75000)).toBe(true);
      expect(list.map((p) => p.monthly)).toEqual([...list.map((p) => p.monthly)].sort((a, b) => a - b));
      expect(new Set(list.map((p) => p.car.make.split(" · ")[0])).size).toBe(list.length);
    }
    expect(fresh.length + used.length).toBeGreaterThan(0);
  });
});

describe("yad2 link for used picks", () => {
  it("used cars get a model+year link; new cars get none", () => {
    const { fresh, used } = budgetPicks(100000);
    expect(used.length).toBeGreaterThan(0);
    for (const p of used) {
      const url = yad2UrlFor(p.car);
      expect(url).toMatch(/^https:\/\/www\.yad2\.co\.il\/vehicles\/cars\?text=.+&year=(\d{4})-\1$/);
      expect(url).toContain(`year=${Number.parseInt(p.car.years, 10)}-`);
    }
    for (const p of fresh) expect(yad2UrlFor(p.car)).toBeNull();
  });
});

describe("new vs used vs leasing", () => {
  it("a 3-year-old used car loses less value than the same car new", () => {
    const price = 150000;
    const i = { price, months: 36, leaseDown: 0, leaseMonthly: 2500, leaseIncludesInsurance: false, leaseIncludesMaintenance: true, buyDown: price, loanRate: 0, ...defaultsFor(price) };
    const used = usedAlternative(i);
    expect(used.price).toBeLessThan(price * 0.75);
    expect(used.valueLoss).toBeLessThan(compareLease(i).buy.valueLoss);
  });
});
