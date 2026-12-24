import { describe, expect, it } from "vitest";
import {
  daysUntilMmDd,
  detectSeason,
  isValidMmDd,
  mapWmoCode,
  normalizeMmDd,
  resolveEffectiveWeather
} from "./weather";

describe("weather and seasonal calendar helpers", () => {
  it("maps Open-Meteo WMO codes cleanly", () => {
    expect(mapWmoCode(0, true, 22)).toBe("clear");
    expect(mapWmoCode(0, false, 18)).toBe("night");
    expect(mapWmoCode(61, true, 14)).toBe("rain");
    expect(mapWmoCode(95, true, 26)).toBe("storm");
    expect(mapWmoCode(73, true, -1)).toBe("snow");
    expect(mapWmoCode(55, true, 0)).toBe("snow");
  });

  it("resolves manual, fresh live, and offline auto weather modes", () => {
    const noonWinter = new Date(2026, 11, 24, 12, 0, 0);
    const nightWinter = new Date(2026, 11, 24, 21, 0, 0);
    expect(detectSeason(noonWinter)).toBe("winter");
    expect(resolveEffectiveWeather("auto", "clear", null, noonWinter).condition).toBe("clear");
    expect(resolveEffectiveWeather("auto", "clear", null, nightWinter).condition).toBe("night");
    expect(resolveEffectiveWeather("manual", "rain", null, noonWinter).condition).toBe("rain");

    const live = { city: "香港", tempC: 19, condition: "cloudy" as const, fetchedAt: noonWinter.getTime() };
    const effLive = resolveEffectiveWeather("live", "clear", live, noonWinter);
    expect(effLive.condition).toBe("cloudy");
    expect(effLive.tempC).toBe(19);
    expect(effLive.sourceLabel).toBe("香港");
  });

  it("validates real calendar days, normalises, and computes countdowns for MM/DD dates", () => {
    expect(isValidMmDd("1/5")).toBe(true);
    expect(normalizeMmDd("1/5")).toBe("01/05");
    expect(isValidMmDd("13/01")).toBe(false);
    expect(isValidMmDd("02/31")).toBe(false);
    expect(isValidMmDd("04/31")).toBe(false);
    expect(daysUntilMmDd("12/24", new Date(2026, 11, 24))).toBe(0);
    expect(daysUntilMmDd("12/26", new Date(2026, 11, 24))).toBe(2);
    expect(daysUntilMmDd("01/01", new Date(2026, 11, 24))).toBe(8);
  });
});
