import { create } from "zustand";
import { soundEngine } from "../audio/soundEngine";
import { COPY } from "../packs/i18n";
import { CHARACTERS, FESTIVALS } from "../packs/manosaba";
import type {
  CharacterId,
  DialogueStyle,
  LangCode,
  LocalizedText,
  PostureId,
  ReactionCategory,
  RoomId,
  ThemeHarmony,
  TouchVfxStyle,
  VoiceLine,
  WeatherCondition,
  WeatherMode
} from "../packs/types";
import { resolveReaction, type ReactionState, type TouchZone } from "./characterReactions";
import { createDefaultPersistedState } from "./defaults";
import type {
  ActiveFocusTimer,
  DialogueLogEntry,
  DurationMinutes,
  FilterDuration,
  GoalCategory,
  LiveWeatherSnapshot,
  PersistedArcanaState,
  ShelfKind,
  TaskContext,
  TaskEnergy,
  TaskKind
} from "./types";
import { currentMonthKey, normalizeMmDd, resolveEffectiveWeather } from "./weather";

const STORAGE_KEY = "koi_arcana_state_v2";
const LEGACY_STORAGE_KEY = "koi_arcana_state_v1";

const VALID_LANGS: LangCode[] = ["hk", "ja"];
const VALID_CHARS: CharacterId[] = [
  "ema",
  "hiro",
  "anan",
  "noah",
  "leia",
  "miria",
  "margo",
  "nanoka",
  "alisa",
  "sherry",
  "hanna",
  "coco",
  "meruru"
];
const VALID_ROOMS: RoomId[] = ["sakura_library", "warm_cabin", "moonlit_attic", "stained_cloister"];
const VALID_VFX: TouchVfxStyle[] = ["petals", "ink_ripple", "starlight", "arcane_seal", "none"];
const VALID_DIALOGUES: DialogueStyle[] = ["grimoire", "parchment", "inkstage"];
const VALID_HARMONIES: ThemeHarmony[] = ["auto_room", "auto_character", "auto_weather", "festival_gold"];
const VALID_WEATHER_MODES: WeatherMode[] = ["auto", "manual", "live"];
const VALID_WEATHER_CONDS: WeatherCondition[] = ["clear", "cloudy", "rain", "storm", "snow", "night"];
const VALID_DURS: FilterDuration[] = [5, 10, 15, 30];
const VALID_CTXS: TaskContext[] = ["anywhere", "home"];

export type SheetId = "goals" | "shelf" | "capture" | "stage" | "season" | "settings" | null;
export type SeasonTab = "dates" | "weather" | "log";

function pickEnum<T extends string | number>(val: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(val as T) ? (val as T) : fallback;
}

function isTodayFestival(customDates: { date: string }[], now: Date = new Date()): boolean {
  const mmdd = `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;
  return (
    FESTIVALS.some((f) => f.date === mmdd) ||
    customDates.some((d) => normalizeMmDd(d.date) === mmdd)
  );
}

function parseShelfDuration(note: string): DurationMinutes {
  const m = note.match(/(\d+)\s*m/i);
  if (!m) return 10;
  const n = Number(m[1]);
  if (n <= 5) return 5;
  if (n <= 10) return 10;
  if (n <= 15) return 15;
  return 30;
}

export function migratePersistedState(raw: unknown): PersistedArcanaState {
  const defaults = createDefaultPersistedState();
  if (!raw || typeof raw !== "object") return defaults;
  const p = raw as Partial<PersistedArcanaState>;
  const thisMonth = currentMonthKey();

  const rawGoals = Array.isArray(p.goals) ? p.goals.filter((g) => g && typeof g.id === "string" && g.title) : defaults.goals;
  const goals = rawGoals.map((g) => {
    const sameMonth = !g.winsMonthKey || g.winsMonthKey === thisMonth;
    const { monthlyTarget: rawTarget, ...rest } = g;
    const validTarget =
      typeof rawTarget === "number" && Number.isFinite(rawTarget)
        ? Math.round(rawTarget)
        : null;
    return {
      ...rest,
      winsThisMonth: sameMonth && typeof g.winsThisMonth === "number" ? g.winsThisMonth : 0,
      winsMonthKey: thisMonth,
      ...(validTarget !== null && validTarget >= 1 && validTarget <= 31
        ? { monthlyTarget: validTarget }
        : {})
    };
  });

  const tasks = Array.isArray(p.tasks) ? p.tasks.filter((t) => t && typeof t.id === "string" && t.title) : defaults.tasks;
  const shelf = Array.isArray(p.shelf) ? p.shelf.filter((s) => s && typeof s.id === "string" && s.title) : defaults.shelf;
  const moments = Array.isArray(p.moments) ? p.moments.filter((m) => m && typeof m.id === "string" && m.title) : defaults.moments;
  const customDates = Array.isArray(p.customDates)
    ? p.customDates.filter((d) => d && typeof d.id === "string" && d.label && typeof d.date === "string")
    : defaults.customDates;

  let activeTimer: ActiveFocusTimer | null = null;
  if (p.activeTimer && typeof p.activeTimer.taskId === "string" && typeof p.activeTimer.totalSec === "number") {
    const rem =
      p.activeTimer.running && typeof p.activeTimer.endsAt === "number"
        ? Math.max(0, Math.ceil((p.activeTimer.endsAt - Date.now()) / 1000))
        : Math.max(0, Math.round(p.activeTimer.remainingSec ?? 0));
    activeTimer = {
      taskId: p.activeTimer.taskId,
      totalSec: p.activeTimer.totalSec,
      remainingSec: rem,
      endsAt: rem > 0 && p.activeTimer.running ? Date.now() + rem * 1000 : null,
      running: rem > 0 && Boolean(p.activeTimer.running)
    };
  }

  const rawDialogueStyle: unknown =
    p.dialogueStyle === ("balloon" as unknown)
      ? "parchment"
      : p.dialogueStyle === ("dossier" as unknown)
        ? "inkstage"
        : p.dialogueStyle;

  return {
    version: typeof p.version === "number" && Number.isFinite(p.version) ? p.version : defaults.version,
    lang: pickEnum(p.lang, VALID_LANGS, defaults.lang),
    charId: pickEnum(p.charId, VALID_CHARS, defaults.charId),
    roomId: pickEnum(p.roomId, VALID_ROOMS, defaults.roomId),
    audioEnabled: false,
    voiceVolume:
      typeof p.voiceVolume === "number" && Number.isFinite(p.voiceVolume)
        ? Math.max(0, Math.min(100, Math.round(p.voiceVolume)))
        : defaults.voiceVolume,
    seasonFx: typeof p.seasonFx === "boolean" ? p.seasonFx : defaults.seasonFx,
    postureSway: typeof p.postureSway === "boolean" ? p.postureSway : false,
    touchVfx: pickEnum(p.touchVfx, VALID_VFX, defaults.touchVfx),
    touchSfx: typeof p.touchSfx === "boolean" ? p.touchSfx : true,
    dialogueStyle: pickEnum(rawDialogueStyle, VALID_DIALOGUES, defaults.dialogueStyle),
    themeHarmony: pickEnum(p.themeHarmony, VALID_HARMONIES, defaults.themeHarmony),
    weatherMode: pickEnum(p.weatherMode, VALID_WEATHER_MODES, defaults.weatherMode),
    weatherManual: pickEnum(p.weatherManual, VALID_WEATHER_CONDS, defaults.weatherManual),
    weatherLive:
      p.weatherLive &&
      typeof p.weatherLive.city === "string" &&
      typeof p.weatherLive.tempC === "number" &&
      typeof p.weatherLive.fetchedAt === "number" &&
      VALID_WEATHER_CONDS.includes(p.weatherLive.condition)
        ? p.weatherLive
        : null,
    filterDur: pickEnum(p.filterDur, VALID_DURS, defaults.filterDur),
    filterCtx: pickEnum(p.filterCtx, VALID_CTXS, defaults.filterCtx),
    lineIdx: typeof p.lineIdx === "number" && Number.isFinite(p.lineIdx) ? Math.max(0, Math.floor(p.lineIdx)) : 0,
    cardOffset: typeof p.cardOffset === "number" && Number.isFinite(p.cardOffset) ? Math.max(0, Math.floor(p.cardOffset)) : 0,
    goals,
    tasks,
    shelf,
    moments,
    customDates,
    dialogueHistory: Array.isArray(p.dialogueHistory) ? p.dialogueHistory.slice(0, 15) : undefined,
    activeTimer
  };
}

function readInitialPersisted(): PersistedArcanaState {
  const defaults = createDefaultPersistedState();
  if (typeof window === "undefined") return defaults;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return defaults;
    return migratePersistedState(JSON.parse(raw));
  } catch {
    return defaults;
  }
}

function writePersisted(state: PersistedArcanaState): boolean {
  if (typeof window === "undefined") return true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function extractPersisted(s: ArcanaStore): PersistedArcanaState {
  return {
    version: s.version,
    lang: s.lang,
    charId: s.charId,
    roomId: s.roomId,
    audioEnabled: s.audioEnabled,
    voiceVolume: s.voiceVolume,
    seasonFx: s.seasonFx,
    postureSway: s.postureSway,
    touchVfx: s.touchVfx,
    touchSfx: s.touchSfx,
    dialogueStyle: s.dialogueStyle,
    themeHarmony: s.themeHarmony,
    weatherMode: s.weatherMode,
    weatherManual: s.weatherManual,
    weatherLive: s.weatherLive,
    filterDur: s.filterDur,
    filterCtx: s.filterCtx,
    lineIdx: s.lineIdx,
    cardOffset: s.cardOffset,
    goals: s.goals,
    tasks: s.tasks,
    shelf: s.shelf,
    moments: s.moments,
    customDates: s.customDates,
    dialogueHistory: s.dialogueHistory.slice(0, 15),
    activeTimer: s.activeTimer
  };
}

function formatNowTime(lang: LangCode): string {
  return new Intl.DateTimeFormat(lang === "hk" ? "zh-HK" : "ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date());
}

export interface ArcanaStore extends PersistedArcanaState {
  activeSheet: SheetId;
  seasonTab: SeasonTab;
  rescueOpen: boolean;
  posture: PostureId;
  activeLine: VoiceLine;
  activeCategory: ReactionCategory;
  dialogueNonce: number;
  dialogueHistory: DialogueLogEntry[];
  reactionState: ReactionState;
  activeTimer: ActiveFocusTimer | null;
  loadingStage: boolean;
  toastText: string;
  toastVisible: boolean;
  undoLabel: string | null;
  undoAction: (() => void) | null;
  captureDraftTitle: string;
  captureDraftUrl: string;

  openSheet: (sheet: Exclude<SheetId, null>, seasonTab?: SeasonTab) => void;
  setSeasonTab: (tab: SeasonTab) => void;
  closeSheets: () => void;
  clearCaptureDraft: () => void;
  setRescueOpen: (open: boolean) => void;
  setLang: (lang: LangCode) => void;
  selectCharacter: (charId: CharacterId) => void;
  selectRoom: (roomId: RoomId) => void;
  previewExpression: (posture: Exclude<PostureId, "blink">) => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  setVoiceVolume: (vol: number) => void;
  setSeasonFx: (enabled: boolean) => void;
  setPostureSway: (enabled: boolean) => void;
  setTouchVfx: (style: TouchVfxStyle) => void;
  setTouchSfx: (enabled: boolean) => void;
  setDialogueStyle: (style: DialogueStyle) => void;
  setThemeHarmony: (harmony: ThemeHarmony) => void;
  setWeatherMode: (mode: WeatherMode) => void;
  setWeatherManual: (condition: WeatherCondition) => void;
  setWeatherLive: (snapshot: LiveWeatherSnapshot) => void;
  setPosture: (posture: PostureId, holdMs?: number) => void;
  cycleDialogue: () => void;
  interactWithCharacter: (zone: TouchZone) => "blush" | "sparkle" | "anger" | "calm";
  replayCurrentVoice: () => void;
  replayLogEntry: (entry: DialogueLogEntry) => void;
  setFilterDur: (dur: FilterDuration) => void;
  setFilterCtx: (ctx: TaskContext) => void;
  widenFilters: () => void;
  swapCard: (matchCount: number) => void;
  startFocusTimer: (taskId: string) => void;
  toggleFocusTimer: () => void;
  tickFocusTimer: () => void;
  clearFocusTimer: () => void;
  completeTask: (taskId: string) => void;
  removeTask: (taskId: string) => void;
  addTask: (input: {
    title: string;
    dur: DurationMinutes;
    ctx: TaskContext;
    kind: TaskKind;
    energy?: TaskEnergy;
    goalId: string | null;
    attachShareUrl?: string;
  }) => void;
  addGoal: (title: string, category?: GoalCategory) => void;
  updateGoal: (
    goalId: string,
    patch: { title: string; category: GoalCategory; monthlyTarget: number }
  ) => void;
  updateTask: (
    taskId: string,
    patch: { title: string; dur: DurationMinutes; ctx: TaskContext; kind: TaskKind }
  ) => void;
  removeGoal: (goalId: string) => void;
  addGoalStep: (goalId: string, title: string, dur?: DurationMinutes) => void;
  addShelfItem: (input: { title: string; url: string; kind: ShelfKind }) => void;
  removeShelfItem: (shelfId: string) => void;
  sendShelfToNow: (shelfId: string) => void;
  markShelfRead: (shelfId: string) => void;
  addCustomDate: (label: string, date: string) => void;
  removeCustomDate: (id: string) => void;
  prefillCapture: (title: string, url?: string) => void;
  resetDemoData: () => void;
  importBackupJson: (rawJson: string) => boolean;
  exportBackupJson: () => string;
  showToast: (text: string, undoLabel?: string, undoAction?: () => void) => void;
  runUndo: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;
let postureTimer: ReturnType<typeof setTimeout> | null = null;
let loaderTimer: ReturnType<typeof setTimeout> | null = null;

const initial = readInitialPersisted();
const initialChar = CHARACTERS[initial.charId] ?? CHARACTERS.hiro;
const initialLine = initialChar.lines[initial.lineIdx % initialChar.lines.length] ?? initialChar.lines[0];
const initialLog: DialogueLogEntry[] =
  initial.dialogueHistory && initial.dialogueHistory.length > 0
    ? initial.dialogueHistory
    : [
        {
          id: "dl_init",
          charId: initial.charId,
          speaker: initialChar.name,
          text: initialLine.text,
          audio: initialLine.audio,
          posture: initialLine.posture,
          time: formatNowTime(initial.lang)
        }
      ];

export const useArcanaStore = create<ArcanaStore>((set, get) => {
  const persist = (patch: Partial<ArcanaStore>, bumpVersion = false) => {
    let savedOk = true;
    set((prev) => {
      const next = {
        ...prev,
        ...patch,
        version: bumpVersion ? prev.version + 1 : prev.version
      };
      savedOk = writePersisted(extractPersisted(next));
      return next;
    });
    if (!savedOk) {
      get().showToast(COPY[get().lang].toastStorageFull);
    }
  };

  const triggerLoader = () => {
    set({ loadingStage: true });
    if (loaderTimer) clearTimeout(loaderTimer);
    loaderTimer = setTimeout(() => set({ loadingStage: false }), 190);
  };

  const pushLogEntry = (charId: CharacterId, line: VoiceLine): DialogueLogEntry[] => {
    const s = get();
    const char = CHARACTERS[charId];
    const entry: DialogueLogEntry = {
      id: `dl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      charId,
      speaker: char.name,
      text: line.text,
      audio: line.audio,
      posture: line.posture,
      time: formatNowTime(s.lang)
    };
    return [entry, ...s.dialogueHistory].slice(0, 15);
  };

  const speakCustomLine = (
    line: VoiceLine,
    category: ReactionCategory,
    allowAudio: boolean,
    holdMs = 4200
  ) => {
    const s = get();
    const nextHistory = pushLogEntry(s.charId, line);
    persist({
      activeLine: line,
      activeCategory: category,
      dialogueNonce: s.dialogueNonce + 1,
      dialogueHistory: nextHistory
    });
    get().setPosture(line.posture, line.posture === "default" ? 0 : holdMs);
    if (allowAudio && line.audio) {
      soundEngine.playVoice(line.audio, s.audioEnabled, s.voiceVolume, false);
    }
  };

  const triggerSpeak = (lineIdx: number, allowAudio: boolean) => {
    const s = get();
    const char = CHARACTERS[s.charId];
    const safeIdx = ((lineIdx % char.lines.length) + char.lines.length) % char.lines.length;
    const line = char.lines[safeIdx];
    persist({ lineIdx: safeIdx });
    speakCustomLine(line, "idle", allowAudio, 3600);
  };

  return {
    ...initial,
    activeSheet: null,
    seasonTab: "dates",
    rescueOpen: false,
    posture: initialLine.posture,
    activeLine: initialLine,
    activeCategory: "idle",
    dialogueNonce: 1,
    dialogueHistory: initialLog,
    reactionState: {
      pokeTimestamps: [],
      lastLineText: initialLine.text[initial.lang],
      patCount: 0,
      idleTurn: 0
    },
    activeTimer: initial.activeTimer ?? null,
    loadingStage: false,
    toastText: "",
    toastVisible: false,
    undoLabel: null,
    undoAction: null,
    captureDraftTitle: "",
    captureDraftUrl: "",

    showToast: (text, undoLabel, undoAction) => {
      set({
        toastText: text,
        toastVisible: true,
        undoLabel: undoLabel ?? null,
        undoAction: undoAction ?? null
      });
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        set({ toastVisible: false, undoLabel: null, undoAction: null });
      }, undoAction ? 4200 : 2200);
    },

    runUndo: () => {
      const fn = get().undoAction;
      if (fn) {
        fn();
        set({ toastVisible: false, undoLabel: null, undoAction: null });
      }
    },

    openSheet: (sheet, seasonTab) => {
      const s = get();
      if (s.activeSheet === sheet && !seasonTab) {
        set({ activeSheet: null, captureDraftTitle: "", captureDraftUrl: "" });
        return;
      }
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      set({
        activeSheet: sheet,
        seasonTab: seasonTab ?? s.seasonTab,
        rescueOpen: false
      });
    },

    setSeasonTab: (seasonTab) => {
      const s = get();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      set({ seasonTab });
    },

    closeSheets: () => {
      set({ activeSheet: null, captureDraftTitle: "", captureDraftUrl: "" });
    },

    clearCaptureDraft: () => {
      set({ captureDraftTitle: "", captureDraftUrl: "" });
    },

    setRescueOpen: (open) => {
      const s = get();
      soundEngine.playSfx(open ? "card_paper" : "page", s.audioEnabled, s.voiceVolume);
      set({ rescueOpen: open, activeSheet: open ? null : s.activeSheet });
    },

    setLang: (lang) => {
      const s = get();
      if (s.lang === lang) return;
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist({ lang });
    },

    selectCharacter: (charId) => {
      const s = get();
      if (s.charId === charId) return;
      triggerLoader();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      const ch = CHARACTERS[charId];
      const first = ch.lines[0];
      persist({ charId, lineIdx: 0 });
      set({
        reactionState: {
          pokeTimestamps: [],
          lastLineText: first.text[s.lang],
          patCount: 0,
          idleTurn: 0
        }
      });
      speakCustomLine(first, "idle", true, 3000);
    },

    selectRoom: (roomId) => {
      const s = get();
      if (s.roomId === roomId) return;
      triggerLoader();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ roomId });
    },

    previewExpression: (posture) => {
      const s = get();
      soundEngine.playSfx("touch_soft", s.audioEnabled && s.touchSfx, s.voiceVolume);
      const ch = CHARACTERS[s.charId];
      let picked: VoiceLine;
      let category: ReactionCategory = "idle";
      if (posture === "default") {
        picked = { ...ch.lines[ch.lines.length - 1], posture: "default" };
      } else if (posture === "smile") {
        picked = { ...ch.lines[ch.doneLineIdx], posture: "smile" };
      } else {
        category =
          posture === "blush"
            ? "headpat"
            : posture === "angry"
              ? "poke_angry"
              : posture === "surprised"
                ? "poke_surprised"
                : "rain";
        const pool = ch.reactionLines[category];
        picked = pool[0] ? { ...pool[0], posture } : { posture, audio: ch.lines[0].audio, text: ch.lines[0].text };
      }
      speakCustomLine(picked, category, true, posture === "default" ? 0 : 9000);
    },

    setAudioEnabled: (enabled) => {
      const s = get();
      if (s.audioEnabled === enabled) return;
      persist({ audioEnabled: enabled });
      if (enabled) {
        get().showToast(COPY[s.lang].toastAudioOn);
        soundEngine.playVoice(s.activeLine.audio, true, s.voiceVolume, true);
      } else {
        soundEngine.stopVoice();
        get().showToast(COPY[s.lang].toastAudioOff);
      }
    },

    toggleAudio: () => {
      get().setAudioEnabled(!get().audioEnabled);
    },

    setVoiceVolume: (vol) => {
      const clamped = Math.max(0, Math.min(100, Math.round(vol)));
      persist({ voiceVolume: clamped });
    },

    setSeasonFx: (enabled) => {
      const s = get();
      if (s.seasonFx === enabled) return;
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ seasonFx: enabled });
    },

    setPostureSway: (enabled) => {
      const s = get();
      if (s.postureSway === enabled) return;
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ postureSway: enabled });
    },

    setTouchVfx: (touchVfx) => {
      const s = get();
      soundEngine.playSfx("touch_sparkle", s.audioEnabled && s.touchSfx, s.voiceVolume);
      persist({ touchVfx });
    },

    setTouchSfx: (touchSfx) => {
      const s = get();
      persist({ touchSfx });
      if (touchSfx && s.audioEnabled) {
        soundEngine.playSfx("touch_soft", true, s.voiceVolume);
      }
    },

    setDialogueStyle: (dialogueStyle) => {
      const s = get();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ dialogueStyle });
    },

    setThemeHarmony: (themeHarmony) => {
      const s = get();
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ themeHarmony });
    },

    setWeatherMode: (weatherMode) => {
      const s = get();
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ weatherMode });
    },

    setWeatherManual: (weatherManual) => {
      const s = get();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ weatherMode: "manual", weatherManual });
      const ch = CHARACTERS[s.charId];
      const cat =
        weatherManual === "rain" || weatherManual === "storm"
          ? "rain"
          : weatherManual === "snow"
            ? "cold"
            : weatherManual === "night"
              ? "night"
              : "clear";
      const line = ch.reactionLines[cat]?.[0];
      if (line) speakCustomLine(line, cat, false, 4500);
    },

    setWeatherLive: (weatherLive) => {
      const s = get();
      persist({ weatherMode: "live", weatherLive });
      get().showToast(COPY[s.lang].weatherFetchOk(weatherLive.city, weatherLive.tempC));
    },

    setPosture: (posture, holdMs = 0) => {
      set({ posture });
      if (postureTimer) clearTimeout(postureTimer);
      if (holdMs > 0 && posture !== "default") {
        postureTimer = setTimeout(() => set({ posture: "default" }), holdMs);
      }
    },

    cycleDialogue: () => {
      get().interactWithCharacter("body");
    },

    interactWithCharacter: (zone) => {
      const s = get();
      const ch = CHARACTERS[s.charId];
      const now = new Date();
      const eff = resolveEffectiveWeather(s.weatherMode, s.weatherManual, s.weatherLive, now);
      const outcome = resolveReaction(
        ch,
        zone,
        s.reactionState,
        eff.condition,
        now.getTime(),
        now.getHours(),
        s.lang,
        isTodayFestival(s.customDates, now)
      );
      set({ reactionState: outcome.nextState });
      soundEngine.playSfx(outcome.sfx, s.audioEnabled && s.touchSfx, s.voiceVolume);
      speakCustomLine(outcome.line, outcome.category, true, outcome.category === "poke_angry" ? 4500 : 3800);
      return outcome.moodBurst;
    },

    replayCurrentVoice: () => {
      const s = get();
      if (s.activeLine.audio) {
        soundEngine.playVoice(s.activeLine.audio, s.audioEnabled, s.voiceVolume, true);
      } else {
        soundEngine.playSfx("touch_soft", s.audioEnabled, s.voiceVolume);
      }
    },

    replayLogEntry: (entry) => {
      const s = get();
      if (entry.audio) {
        soundEngine.playVoice(entry.audio, s.audioEnabled, s.voiceVolume, true);
      }
    },

    setFilterDur: (filterDur) => {
      const s = get();
      soundEngine.playSfx("card_paper", s.audioEnabled, s.voiceVolume);
      persist({ filterDur, cardOffset: 0 });
    },

    setFilterCtx: (filterCtx) => {
      const s = get();
      soundEngine.playSfx("card_paper", s.audioEnabled, s.voiceVolume);
      persist({ filterCtx, cardOffset: 0 });
    },

    widenFilters: () => {
      const s = get();
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ filterDur: 30, filterCtx: "home", cardOffset: 0 });
    },

    swapCard: (matchCount) => {
      const s = get();
      soundEngine.playSfx("card_flip", s.audioEnabled, s.voiceVolume);
      const nextOffset = matchCount > 0 ? (s.cardOffset + 1) % matchCount : 0;
      persist({ cardOffset: nextOffset });
      triggerSpeak(CHARACTERS[s.charId].swapLineIdx, true);
    },

    startFocusTimer: (taskId) => {
      const s = get();
      const target = s.tasks.find((t) => t.id === taskId);
      if (!target) return;
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      const totalSec = target.dur * 60;
      persist({
        activeTimer: {
          taskId,
          totalSec,
          remainingSec: totalSec,
          endsAt: Date.now() + totalSec * 1000,
          running: true
        },
        activeSheet: null,
        rescueOpen: true
      });
    },

    toggleFocusTimer: () => {
      const s = get();
      if (!s.activeTimer || s.activeTimer.remainingSec <= 0) return;
      soundEngine.playSfx("touch_soft", s.audioEnabled, s.voiceVolume);
      const nextRunning = !s.activeTimer.running;
      persist({
        activeTimer: {
          ...s.activeTimer,
          running: nextRunning,
          endsAt: nextRunning ? Date.now() + s.activeTimer.remainingSec * 1000 : null
        }
      });
    },

    tickFocusTimer: () => {
      const s = get();
      if (!s.activeTimer || !s.activeTimer.running || !s.activeTimer.endsAt) return;
      const nextRem = Math.max(0, Math.ceil((s.activeTimer.endsAt - Date.now()) / 1000));
      if (nextRem <= 0) {
        soundEngine.playSfx("notify", s.audioEnabled, s.voiceVolume);
        persist({
          activeTimer: { ...s.activeTimer, remainingSec: 0, endsAt: null, running: false }
        });
        get().showToast(COPY[s.lang].focusTimerDone);
        return;
      }
      if (nextRem !== s.activeTimer.remainingSec) {
        set({
          activeTimer: {
            ...s.activeTimer,
            remainingSec: nextRem
          }
        });
      }
    },

    clearFocusTimer: () => {
      persist({ activeTimer: null });
    },

    completeTask: (taskId) => {
      const s = get();
      const target = s.tasks.find((t) => t.id === taskId);
      if (!target) return;
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);

      const thisMonth = currentMonthKey();
      const nextTasks = s.tasks.map((t) =>
        t.id === taskId && t.kind === "oneoff" ? { ...t, done: true } : t
      );
      const nextOffset = target.kind === "repeat" ? s.cardOffset + 1 : s.cardOffset;
      const linkedGoal = s.goals.find((g) => g.id === target.goalId) ?? null;
      const nextGoals = s.goals.map((g) =>
        g.id === target.goalId
          ? {
              ...g,
              winsThisMonth: g.winsMonthKey === thisMonth ? g.winsThisMonth + 1 : 1,
              winsMonthKey: thisMonth
            }
          : g
      );
      const nextShelf = target.shelfId
        ? s.shelf.map((entry) => (entry.id === target.shelfId ? { ...entry, read: true } : entry))
        : s.shelf;
      const locale = s.lang === "hk" ? "zh-HK" : "ja-JP";
      const stamp = new Intl.DateTimeFormat(locale, {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date());

      const nextMoments = [
        {
          id: `m_${Date.now()}`,
          title: target.title,
          tag: linkedGoal ? linkedGoal.title : { hk: "生活小事", ja: "日々の小事" },
          time: stamp
        },
        ...s.moments
      ];

      persist(
        {
          tasks: nextTasks,
          goals: nextGoals,
          shelf: nextShelf,
          moments: nextMoments,
          cardOffset: nextOffset,
          activeTimer: s.activeTimer?.taskId === taskId ? null : s.activeTimer
        },
        true
      );
      triggerSpeak(CHARACTERS[s.charId].doneLineIdx, true);
      get().showToast(COPY[s.lang].toastDone);
    },

    removeTask: (taskId) => {
      const s = get();
      const prevTasks = s.tasks;
      const nextTasks = prevTasks.filter((t) => t.id !== taskId);
      if (nextTasks.length === prevTasks.length) return;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ tasks: nextTasks }, true);
      get().showToast(COPY[s.lang].toastRemoved, COPY[s.lang].undoBtn, () => {
        persist({ tasks: prevTasks }, true);
      });
    },

    addTask: ({ title, dur, ctx, kind, energy = "light", goalId, attachShareUrl }) => {
      const s = get();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      const clean = title.trim();
      let shelfId: string | null = null;
      let nextShelf = s.shelf;
      if (attachShareUrl && attachShareUrl.trim()) {
        const cleanUrl = attachShareUrl.trim();
        shelfId = `s_${Date.now()}`;
        nextShelf = [
          {
            id: shelfId,
            kind: "read",
            title: { hk: clean, ja: clean },
            note: `${dur}m`,
            url: cleanUrl,
            inNow: true,
            read: false
          },
          ...s.shelf
        ];
      }
      const nextTasks = [
        {
          id: `t_${Date.now()}`,
          title: { hk: clean, ja: clean },
          dur,
          ctx,
          kind,
          energy,
          goalId,
          shelfId,
          fromShelf: Boolean(shelfId),
          done: false
        },
        ...s.tasks
      ];
      persist({ tasks: nextTasks, shelf: nextShelf, cardOffset: 0 }, true);
      set({ activeSheet: null, captureDraftTitle: "", captureDraftUrl: "" });
      triggerSpeak(CHARACTERS[s.charId].captureLineIdx, true);
      get().showToast(COPY[s.lang].toastSaved);
    },

    addGoal: (title, category = "longterm") => {
      const s = get();
      const clean = title.trim();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist(
        {
          goals: [
            ...s.goals,
            {
              id: `g_${Date.now()}`,
              title: { hk: clean, ja: clean },
              winsThisMonth: 0,
              winsMonthKey: currentMonthKey(),
              category
            }
          ]
        },
        true
      );
      get().showToast(COPY[s.lang].toastSaved);
    },

    updateGoal: (goalId, patch) => {
      const s = get();
      const clean = patch.title.trim();
      if (!clean) return;
      const clampedTarget = Math.max(1, Math.min(31, Math.round(patch.monthlyTarget || 8)));
      const nextGoals = s.goals.map((g) => {
        if (g.id !== goalId) return g;
        const nextTitle =
          g.title.hk === g.title.ja
            ? { hk: clean, ja: clean }
            : { ...g.title, [s.lang]: clean };
        return {
          ...g,
          title: nextTitle,
          category: patch.category,
          monthlyTarget: clampedTarget
        };
      });
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist({ goals: nextGoals }, true);
      get().showToast(COPY[s.lang].toastUpdated);
    },

    updateTask: (taskId, patch) => {
      const s = get();
      const clean = patch.title.trim();
      if (!clean) return;
      const nextTasks = s.tasks.map((t) => {
        if (t.id !== taskId) return t;
        const nextTitle =
          t.title.hk === t.title.ja
            ? { hk: clean, ja: clean }
            : { ...t.title, [s.lang]: clean };
        return {
          ...t,
          title: nextTitle,
          dur: patch.dur,
          ctx: patch.ctx,
          kind: patch.kind
        };
      });
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist({ tasks: nextTasks }, true);
      get().showToast(COPY[s.lang].toastUpdated);
    },

    removeGoal: (goalId) => {
      const s = get();
      const prevGoals = s.goals;
      const prevTasks = s.tasks;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist(
        {
          goals: prevGoals.filter((g) => g.id !== goalId),
          tasks: prevTasks.map((t) => (t.goalId === goalId ? { ...t, goalId: null } : t))
        },
        true
      );
      get().showToast(COPY[s.lang].toastRemoved, COPY[s.lang].undoBtn, () => {
        persist({ goals: prevGoals, tasks: prevTasks }, true);
      });
    },

    addGoalStep: (goalId, title, dur = 10) => {
      const s = get();
      const clean = title.trim();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist(
        {
          tasks: [
            ...s.tasks,
            {
              id: `t_${Date.now()}`,
              title: { hk: clean, ja: clean },
              dur,
              ctx: "anywhere",
              kind: "oneoff",
              energy: "light",
              goalId,
              done: false
            }
          ]
        },
        true
      );
      get().showToast(COPY[s.lang].toastSaved);
    },

    addShelfItem: ({ title, url, kind }) => {
      const s = get();
      const cleanTitle = title.trim();
      const cleanUrl = url.trim();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      const host = cleanUrl ? cleanUrl.replace(/^https?:\/\//i, "").split("/")[0] : "";
      persist(
        {
          shelf: [
            {
              id: `s_${Date.now()}`,
              kind,
              title: { hk: cleanTitle, ja: cleanTitle },
              note: kind === "read" ? "10m" : host,
              url: cleanUrl,
              inNow: false,
              read: false
            },
            ...s.shelf
          ]
        },
        true
      );
      get().showToast(COPY[s.lang].toastSaved);
    },

    removeShelfItem: (shelfId) => {
      const s = get();
      const prevShelf = s.shelf;
      const prevTasks = s.tasks;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist(
        {
          shelf: prevShelf.filter((entry) => entry.id !== shelfId),
          tasks: prevTasks.filter((t) => t.shelfId !== shelfId)
        },
        true
      );
      get().showToast(COPY[s.lang].toastRemoved, COPY[s.lang].undoBtn, () => {
        persist({ shelf: prevShelf, tasks: prevTasks }, true);
      });
    },

    sendShelfToNow: (shelfId) => {
      const s = get();
      const item = s.shelf.find((entry) => entry.id === shelfId);
      if (!item || item.inNow) return;
      const dur = parseShelfDuration(item.note);
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist(
        {
          shelf: s.shelf.map((entry) => (entry.id === shelfId ? { ...entry, inNow: true } : entry)),
          tasks: [
            {
              id: `t_s_${Date.now()}`,
              title: item.title,
              dur,
              ctx: "anywhere",
              kind: "oneoff",
              energy: "light",
              goalId: null,
              shelfId,
              fromShelf: true,
              done: false
            },
            ...s.tasks
          ]
        },
        true
      );
      get().showToast(COPY[s.lang].toastSentNow);
    },

    markShelfRead: (shelfId) => {
      const s = get();
      const prevShelf = s.shelf;
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist(
        {
          shelf: prevShelf.map((entry) => (entry.id === shelfId ? { ...entry, read: true } : entry))
        },
        true
      );
      get().showToast(COPY[s.lang].toastRead, COPY[s.lang].undoBtn, () => {
        persist({ shelf: prevShelf }, true);
      });
    },

    addCustomDate: (label, date) => {
      const s = get();
      const clean = label.trim();
      const norm = normalizeMmDd(date);
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist(
        {
          customDates: [
            ...s.customDates,
            { id: `d_${Date.now()}`, label: { hk: clean, ja: clean } as LocalizedText, date: norm }
          ]
        },
        true
      );
      get().showToast(COPY[s.lang].toastSaved);
    },

    removeCustomDate: (id) => {
      const s = get();
      const prevDates = s.customDates;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ customDates: prevDates.filter((d) => d.id !== id) }, true);
      get().showToast(COPY[s.lang].toastRemoved, COPY[s.lang].undoBtn, () => {
        persist({ customDates: prevDates }, true);
      });
    },

    prefillCapture: (title, url = "") => {
      set({
        captureDraftTitle: title,
        captureDraftUrl: url,
        activeSheet: "capture",
        rescueOpen: false
      });
    },

    resetDemoData: () => {
      const s = get();
      if (postureTimer) clearTimeout(postureTimer);
      const fresh = createDefaultPersistedState();
      const ch = CHARACTERS[fresh.charId];
      const firstLine = ch.lines[0];
      persist(
        {
          ...fresh,
          lang: s.lang,
          audioEnabled: s.audioEnabled,
          voiceVolume: s.voiceVolume,
          dialogueHistory: [
            {
              id: `dl_reset_${Date.now()}`,
              charId: fresh.charId,
              speaker: ch.name,
              text: firstLine.text,
              audio: firstLine.audio,
              posture: firstLine.posture,
              time: formatNowTime(s.lang)
            }
          ]
        },
        true
      );
      set({
        activeLine: firstLine,
        activeCategory: "idle",
        dialogueNonce: s.dialogueNonce + 1,
        reactionState: {
          pokeTimestamps: [],
          lastLineText: firstLine.text[s.lang],
          patCount: 0,
          idleTurn: 0
        },
        activeTimer: null,
        posture: firstLine.posture,
        captureDraftTitle: "",
        captureDraftUrl: ""
      });
      get().showToast(COPY[s.lang].toastReset);
    },

    exportBackupJson: () => {
      const snapshot = extractPersisted(get());
      get().showToast(COPY[get().lang].toastExported);
      return JSON.stringify(snapshot, null, 2);
    },

    importBackupJson: (rawJson) => {
      const s = get();
      try {
        const parsed = JSON.parse(rawJson) as Partial<PersistedArcanaState>;
        if (!parsed || !Array.isArray(parsed.goals) || !Array.isArray(parsed.tasks)) {
          get().showToast(COPY[s.lang].toastImportErr);
          return false;
        }
        const migrated = migratePersistedState(parsed);
        const ch = CHARACTERS[migrated.charId] ?? CHARACTERS.hiro;
        const firstLine = ch.lines[migrated.lineIdx % ch.lines.length] ?? ch.lines[0];
        persist(
          {
            ...migrated,
            audioEnabled: s.audioEnabled
          },
          true
        );
        set({
          activeLine: firstLine,
          activeCategory: "idle",
          dialogueNonce: s.dialogueNonce + 1,
          posture: firstLine.posture,
          activeTimer: migrated.activeTimer ?? null,
          reactionState: {
            pokeTimestamps: [],
            lastLineText: firstLine.text[migrated.lang],
            patCount: 0,
            idleTurn: 0
          }
        });
        get().showToast(COPY[migrated.lang].toastImported);
        return true;
      } catch {
        get().showToast(COPY[s.lang].toastImportErr);
        return false;
      }
    }
  };
});
