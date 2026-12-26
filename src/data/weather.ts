import type { LocalizedText, SeasonId, WeatherCondition, WeatherMode } from "../packs/types";
import type { LiveWeatherSnapshot } from "./types";

export interface EffectiveWeather {
  condition: WeatherCondition;
  season: SeasonId;
  tempC: number | null;
  sourceLabel: string | null;
  isNight: boolean;
  fetchedAt: number | null;
}

export interface PresetCity {
  id: string;
  name: LocalizedText;
  lat: number;
  lon: number;
}

export const PRESET_CITIES: PresetCity[] = [
  { id: "hk", name: { hk: "香港", ja: "香港", en: "Hong Kong" }, lat: 22.3193, lon: 114.1694 },
  { id: "tokyo", name: { hk: "東京", ja: "東京", en: "Tokyo" }, lat: 35.6762, lon: 139.6503 },
  { id: "london", name: { hk: "倫敦", ja: "ロンドン", en: "London" }, lat: 51.5072, lon: -0.1276 }
];

export const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000;
const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function detectSeason(date: Date): SeasonId {
  const m = date.getMonth() + 1;
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

export function mapWmoCode(code: number, isDay: boolean, tempC: number): WeatherCondition {
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86 || (tempC <= 1 && code >= 51)) {
    return "snow";
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if (code >= 1 && code <= 48) return isDay ? "cloudy" : "night";
  return isDay ? "clear" : "night";
}

export function resolveEffectiveWeather(
  mode: WeatherMode,
  manual: WeatherCondition,
  live: LiveWeatherSnapshot | null,
  now: Date = new Date()
): EffectiveWeather {
  const season = detectSeason(now);
  const hour = now.getHours();
  const clockNight = hour >= 19 || hour < 6;

  if (mode === "manual") {
    return {
      condition: manual,
      season,
      tempC: null,
      sourceLabel: null,
      isNight: manual === "night" || clockNight,
      fetchedAt: null
    };
  }

  if (mode === "live" && live && now.getTime() - live.fetchedAt < WEATHER_CACHE_TTL_MS * 4) {
    return {
      condition: live.condition,
      season,
      tempC: live.tempC,
      sourceLabel: live.city,
      isNight: live.condition === "night" || clockNight,
      fetchedAt: live.fetchedAt
    };
  }

  return {
    condition: clockNight ? "night" : "clear",
    season,
    tempC: null,
    sourceLabel: null,
    isNight: clockNight,
    fetchedAt: null
  };
}

export async function fetchLiveWeather(
  lat: number,
  lon: number,
  city: string,
  signal?: AbortSignal
): Promise<LiveWeatherSnapshot> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}` +
    "&current=temperature_2m,weather_code,is_day";
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), 8000);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`weather_http_${res.status}`);
    }
    const data = (await res.json()) as {
      current?: { temperature_2m?: number; weather_code?: number; is_day?: number };
    };
    const current = data.current;
    if (!current || typeof current.temperature_2m !== "number" || typeof current.weather_code !== "number") {
      throw new Error("weather_invalid_payload");
    }
    const isDay = current.is_day !== 0;
    return {
      city,
      tempC: Math.round(current.temperature_2m),
      condition: mapWmoCode(current.weather_code, isDay, current.temperature_2m),
      fetchedAt: Date.now()
    };
  } finally {
    globalThis.clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}

export function isValidMmDd(raw: string): boolean {
  const m = raw.trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!m) return false;
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (month < 1 || month > 12 || day < 1) return false;
  return day <= DAYS_IN_MONTH[month - 1];
}

export function normalizeMmDd(raw: string): string {
  const m = raw.trim().match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!m) return raw.trim();
  return `${m[1].padStart(2, "0")}/${m[2].padStart(2, "0")}`;
}

export function daysUntilMmDd(mmdd: string, now: Date = new Date()): number | null {
  if (!isValidMmDd(mmdd)) return null;
  const parts = mmdd.split("/");
  const month = Number(parts[0]);
  const day = Number(parts[1]);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), month - 1, day);
  if (target < today) {
    target = new Date(now.getFullYear() + 1, month - 1, day);
  }
  return Math.round((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
}

export function currentMonthKey(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}
