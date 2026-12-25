import { describe, expect, it } from "vitest";
import {
  FESTIVAL_DEFS,
  builtInFestivalOn,
  festivalDateInYear,
  resolveTodayFestival,
  approachingFestival,
  festivalStampKey,
  upcomingFestivals
} from "./festivals";

const byId = (id: string) => {
  const def = FESTIVAL_DEFS.find((d) => d.id === id);
  if (!def) throw new Error(`missing festival ${id}`);
  return def;
};

const ymd = (date: Date | null) =>
  date ? `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}` : null;

describe("festival calendar", () => {
  it("places lunar festivals on the right day each year", () => {
    expect(ymd(festivalDateInYear(byId("lunar_new_year"), 2025))).toBe("2025-1-29");
    expect(ymd(festivalDateInYear(byId("lunar_new_year"), 2026))).toBe("2026-2-17");
    expect(ymd(festivalDateInYear(byId("lunar_new_year"), 2027))).toBe("2027-2-6");
    expect(ymd(festivalDateInYear(byId("lantern_festival"), 2026))).toBe("2026-3-3");
    expect(ymd(festivalDateInYear(byId("dragon_boat"), 2026))).toBe("2026-6-19");
    expect(ymd(festivalDateInYear(byId("mid_autumn"), 2026))).toBe("2026-9-25");
    expect(ymd(festivalDateInYear(byId("mid_autumn"), 2025))).toBe("2025-10-6");
    expect(ymd(festivalDateInYear(byId("chung_yeung"), 2026))).toBe("2026-10-18");
    expect(ymd(festivalDateInYear(byId("lunar_new_year"), 2030))).toBe("2030-2-3");
    expect(ymd(festivalDateInYear(byId("mid_autumn"), 2038))).toBe("2038-9-13");
  });

  it("finds the winter solstice", () => {
    expect(ymd(festivalDateInYear(byId("winter_solstice"), 2025))).toBe("2025-12-21");
    expect(ymd(festivalDateInYear(byId("winter_solstice"), 2026))).toBe("2026-12-22");
    expect(ymd(festivalDateInYear(byId("winter_solstice"), 2027))).toBe("2027-12-22");
  });

  it("recognises today's festival and ordinary days", () => {
    expect(builtInFestivalOn(new Date(2026, 11, 25, 9))?.id).toBe("christmas");
    expect(builtInFestivalOn(new Date(2026, 1, 17, 23, 30))?.id).toBe("lunar_new_year");
    expect(builtInFestivalOn(new Date(2026, 10, 12))).toBeNull();
  });

  it("lists every festival once, nearest first, rolling into next year", () => {
    const list = upcomingFestivals(new Date(2026, 11, 25, 15));
    expect(list).toHaveLength(FESTIVAL_DEFS.length);
    expect(list[0].def.id).toBe("christmas");
    expect(list[0].daysUntil).toBe(0);
    expect(list[1].def.id).toBe("new_year_eve");
    expect(list[2].def.id).toBe("new_year");
    expect(list[2].daysUntil).toBe(7);
    expect(list.find((f) => f.def.id === "lunar_new_year")?.mmdd).toBe("02/06");
    for (let i = 1; i < list.length; i++) {
      expect(list[i].daysUntil).toBeGreaterThanOrEqual(list[i - 1].daysUntil);
    }
  });

  it("keeps a multi-day festival on for its whole period", () => {
    expect(builtInFestivalOn(new Date(2026, 1, 19, 8))?.id).toBe("lunar_new_year");
    expect(builtInFestivalOn(new Date(2026, 1, 20))).toBeNull();
    const list = upcomingFestivals(new Date(2026, 1, 18));
    expect(list[0].def.id).toBe("lunar_new_year");
    expect(list[0].daysUntil).toBe(0);
  });

  it("announces a festival only in the three days before it", () => {
    expect(approachingFestival(new Date(2026, 11, 22))?.def.id).toBe("christmas_eve");
    expect(approachingFestival(new Date(2026, 11, 19))?.def.id).toBe("winter_solstice");
    expect(approachingFestival(new Date(2026, 11, 18))).toBeNull();
    expect(approachingFestival(new Date(2026, 10, 12))).toBeNull();
  });

  it("gives every festival a greeting, a small step and a one-character seal", () => {
    for (const def of FESTIVAL_DEFS) {
      expect(def.greeting.hk.length).toBeGreaterThan(0);
      expect(def.greeting.ja.length).toBeGreaterThan(0);
      expect(def.step.hk.length).toBeGreaterThan(0);
      expect(def.step.ja.length).toBeGreaterThan(0);
      expect([...def.seal.hk]).toHaveLength(1);
      expect([...def.seal.ja]).toHaveLength(1);
    }
    expect(festivalStampKey("christmas", new Date(2026, 11, 25))).toBe("christmas:2026");
  });

  it("treats a personal date as a festive day when no festival falls on it", () => {
    const own = [{ id: "d9", label: { hk: "生日", ja: "誕生日" }, date: "5/2" }];
    expect(resolveTodayFestival(own, new Date(2026, 4, 2))).toEqual({
      id: "d9",
      name: own[0].label,
      greeting: own[0].label,
      note: null,
      step: null,
      seal: null,
      motif: "spark",
      builtIn: false
    });
    expect(resolveTodayFestival(own, new Date(2026, 11, 25))?.seal).toEqual({ hk: "聖", ja: "聖" });
    expect(resolveTodayFestival(own, new Date(2026, 4, 3))).toBeNull();
    expect(resolveTodayFestival(own, new Date(2026, 11, 24))?.id).toBe("christmas_eve");
  });
});
