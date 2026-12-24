import type { SfxKind } from "../audio/soundEngine";
import type { CharacterPack, LangCode, ReactionCategory, VoiceLine, WeatherCondition } from "../packs/types";

export type TouchZone = "head" | "face" | "body";

export interface ReactionState {
  pokeTimestamps: number[];
  lastLineText: string;
  patCount: number;
  idleTurn: number;
}

export interface ReactionOutcome {
  category: ReactionCategory;
  line: VoiceLine;
  sfx: SfxKind;
  nextState: ReactionState;
  moodBurst: "blush" | "sparkle" | "anger" | "calm";
}

export const POKE_WINDOW_MS = 5000;
export const POKE_ANGRY_THRESHOLD = 3;

export function classifyTouchZone(relY: number, isHorizontalRub: boolean): TouchZone {
  if (isHorizontalRub && relY <= 0.36) return "head";
  if (relY < 0.26) return "head";
  if (relY < 0.43) return "face";
  return "body";
}

function pickNonRepeating(
  pool: VoiceLine[],
  lastText: string,
  lang: LangCode,
  seed: number,
  fallbackAudio: string
): VoiceLine {
  if (pool.length === 0) {
    return { posture: "default", audio: fallbackAudio, text: { hk: "……", ja: "……" } };
  }
  if (pool.length === 1) return pool[0];
  const filtered = pool.filter((l) => l.text[lang] !== lastText);
  const src = filtered.length > 0 ? filtered : pool;
  return src[Math.abs(seed) % src.length];
}

export function weatherToCategory(
  weather: WeatherCondition,
  hour: number,
  isFestivalToday = false
): Exclude<ReactionCategory, "idle"> {
  if (isFestivalToday) return "festival";
  if (weather === "rain" || weather === "storm") return "rain";
  if (weather === "snow") return "cold";
  if (weather === "night" || hour >= 20 || hour < 5) return "night";
  if (hour >= 5 && hour < 11) return "morning";
  return "clear";
}

export function resolveReaction(
  char: CharacterPack,
  zone: TouchZone,
  prev: ReactionState,
  weather: WeatherCondition,
  nowMs: number,
  hour: number,
  lang: LangCode = "hk",
  isFestivalToday = false
): ReactionOutcome {
  const recentPokes = prev.pokeTimestamps.filter((ts) => nowMs - ts <= POKE_WINDOW_MS);

  const fallbackAudio = char.lines[0].audio;
  if (zone === "head") {
    const pool = char.reactionLines.headpat.length > 0 ? char.reactionLines.headpat : char.lines;
    const picked = pickNonRepeating(pool, prev.lastLineText, lang, prev.patCount, fallbackAudio);
    const posture = prev.patCount % 2 === 0 ? "blush" : "smile";
    return {
      category: "headpat",
      line: { ...picked, posture },
      sfx: "touch_sparkle",
      moodBurst: posture === "blush" ? "blush" : "sparkle",
      nextState: {
        ...prev,
        pokeTimestamps: recentPokes,
        patCount: prev.patCount + 1,
        lastLineText: picked.text[lang]
      }
    };
  }

  if (zone === "face") {
    const updatedPokes = [...recentPokes, nowMs];
    if (updatedPokes.length >= POKE_ANGRY_THRESHOLD) {
      const pool = char.reactionLines.poke_angry.length > 0 ? char.reactionLines.poke_angry : char.lines;
      const picked = pickNonRepeating(pool, prev.lastLineText, lang, updatedPokes.length, fallbackAudio);
      return {
        category: "poke_angry",
        line: { ...picked, posture: "angry" },
        sfx: "touch_shock",
        moodBurst: "anger",
        nextState: {
          ...prev,
          pokeTimestamps: [],
          lastLineText: picked.text[lang]
        }
      };
    }

    const pool = char.reactionLines.poke_surprised.length > 0 ? char.reactionLines.poke_surprised : char.lines;
    const picked = pickNonRepeating(pool, prev.lastLineText, lang, updatedPokes.length, fallbackAudio);
    return {
      category: "poke_surprised",
      line: { ...picked, posture: updatedPokes.length === 1 ? "surprised" : "blush" },
      sfx: "touch_poke",
      moodBurst: "blush",
      nextState: {
        ...prev,
        pokeTimestamps: updatedPokes,
        lastLineText: picked.text[lang]
      }
    };
  }

  const nextTurn = prev.idleTurn + 1;
  const shouldUseWeather = nextTurn % 4 === 0 || (isFestivalToday && nextTurn === 1);
  if (shouldUseWeather) {
    const wCat = weatherToCategory(weather, hour, isFestivalToday);
    const wPool = char.reactionLines[wCat];
    if (wPool && wPool.length > 0) {
      const picked = pickNonRepeating(wPool, prev.lastLineText, lang, nextTurn, fallbackAudio);
      return {
        category: wCat,
        line: picked,
        sfx: "touch_soft",
        moodBurst: wCat === "festival" ? "sparkle" : "calm",
        nextState: {
          ...prev,
          pokeTimestamps: recentPokes,
          idleTurn: nextTurn,
          lastLineText: picked.text[lang]
        }
      };
    }
  }

  const picked = pickNonRepeating(char.lines, prev.lastLineText, lang, nextTurn, fallbackAudio);
  return {
    category: "idle",
    line: picked,
    sfx: "touch_soft",
    moodBurst: "calm",
    nextState: {
      ...prev,
      pokeTimestamps: recentPokes,
      idleTurn: nextTurn,
      lastLineText: picked.text[lang]
    }
  };
}
