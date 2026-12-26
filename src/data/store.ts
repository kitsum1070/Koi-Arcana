import { create } from "zustand";
import { soundEngine } from "../audio/soundEngine";
import {
  PAIR_CONVERSATIONS,
  getConversationsForPair,
  getPreferredPartner,
  pairKey,
  pickPairSceneIndex
} from "../packs/duoDialogues";
import { COPY, langLocale, pickText } from "../packs/i18n";
import {
  BGM_TRACKS,
  CHARACTERS,
  CHARACTER_ORDER,
  EXTRA_IDLE_LINES,
  ROOMS,
  resolveBgmTrackId,
  resolveBgmUrl
} from "../packs/manosaba";
import type {
  BgmSelection,
  BgmTrackId,
  CharacterFraming,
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
import { resolveAmbientLine, resolveReaction, type ReactionState, type TouchZone } from "./characterReactions";
import {
  DEMO_DATE_IDS,
  DEMO_GOAL_IDS,
  DEMO_MOMENT_IDS,
  DEMO_SHELF_IDS,
  DEMO_TASK_IDS,
  createDefaultPersistedState,
  hasExampleData
} from "./defaults";
import type {
  ActiveFocusTimer,
  DialogueLogEntry,
  DuoFrontMode,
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
import { builtInFestivalOn, festivalStampKey, resolveTodayFestival } from "./festivals";
import { currentMonthKey, normalizeMmDd, resolveEffectiveWeather } from "./weather";

const STORAGE_KEY = "koi_arcana_state_v2";
const MAX_FESTIVAL_STAMPS = 150;
const LEGACY_STORAGE_KEY = "koi_arcana_state_v1";

const VALID_LANGS: LangCode[] = ["hk", "ja", "en"];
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
const VALID_ROOMS: RoomId[] = [
  "sakura_library",
  "warm_cabin",
  "moonlit_attic",
  "stained_cloister",
  "velvet_parlour",
  "chandelier_lounge",
  "portrait_stairs",
  "atelier_studio",
  "fountain_courtyard",
  "manor_front",
  "emerald_pond",
  "rainbow_meadow",
  "dining_hall",
  "guest_cabins",
  "witch_court"
];
const VALID_VFX: TouchVfxStyle[] = ["petals", "ink_ripple", "starlight", "arcane_seal", "none"];
const VALID_DIALOGUES: DialogueStyle[] = ["grimoire", "parchment", "inkstage"];
const VALID_HARMONIES: ThemeHarmony[] = ["auto_room", "auto_character", "auto_weather", "festival_gold"];
const VALID_WEATHER_MODES: WeatherMode[] = ["auto", "manual", "live"];
const VALID_WEATHER_CONDS: WeatherCondition[] = ["clear", "cloudy", "rain", "storm", "snow", "night"];
const VALID_DURS: FilterDuration[] = [5, 10, 15, 30];
const VALID_CTXS: TaskContext[] = ["anywhere", "home"];
const VALID_DUO_FRONT_MODES: DuoFrontMode[] = ["speaker", "slot0", "slot1"];
const VALID_BGM_SELECTIONS: BgmSelection[] = [
  "auto",
  "random",
  "manor_box",
  "sunny_parlour",
  "afternoon_tea",
  "quiet_piano",
  "starlit_guitar",
  "moonlit_harp"
];

export type SheetId = "goals" | "shelf" | "capture" | "stage" | "season" | "settings" | null;
export type SeasonTab = "dates" | "weather" | "log";

function pickEnum<T extends string | number>(val: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.includes(val as T) ? (val as T) : fallback;
}

function isTodayFestival(
  customDates: Parameters<typeof resolveTodayFestival>[0],
  now: Date = new Date()
): boolean {
  return resolveTodayFestival(customDates, now) !== null;
}

let festivalGreetedDay = "";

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

  const fallbackCharId = pickEnum(p.charId, VALID_CHARS, defaults.charId);
  const dedupedActive: CharacterId[] = [];
  if (Array.isArray(p.activeChars)) {
    for (const candidate of p.activeChars) {
      if (VALID_CHARS.includes(candidate as CharacterId) && !dedupedActive.includes(candidate as CharacterId)) {
        dedupedActive.push(candidate as CharacterId);
        if (dedupedActive.length === 2) break;
      }
    }
  }
  const activeChars: CharacterId[] = dedupedActive.length > 0 ? dedupedActive : [fallbackCharId];
  const charId = activeChars[0];
  const characterScale =
    typeof p.characterScale === "number" && Number.isFinite(p.characterScale)
      ? Math.max(70, Math.min(130, Math.round(p.characterScale)))
      : (defaults.characterScale ?? 100);

  return {
    version: typeof p.version === "number" && Number.isFinite(p.version) ? p.version : defaults.version,
    lang: pickEnum(p.lang, VALID_LANGS, defaults.lang),
    charId,
    activeChars,
    duoFrontMode: pickEnum(p.duoFrontMode, VALID_DUO_FRONT_MODES, defaults.duoFrontMode ?? "speaker"),
    randomCharacter: typeof p.randomCharacter === "boolean" ? p.randomCharacter : (defaults.randomCharacter ?? false),
    randomRoom: typeof p.randomRoom === "boolean" ? p.randomRoom : (defaults.randomRoom ?? false),
    characterScale,
    characterFraming: p.characterFraming === "height" ? "height" : "full",
    roomId: pickEnum(p.roomId, VALID_ROOMS, defaults.roomId),
    audioEnabled: typeof p.audioEnabled === "boolean" ? p.audioEnabled : defaults.audioEnabled,
    voiceVolume:
      typeof p.voiceVolume === "number" && Number.isFinite(p.voiceVolume)
        ? Math.max(0, Math.min(100, Math.round(p.voiceVolume)))
        : defaults.voiceVolume,
    bgmEnabled: typeof p.bgmEnabled === "boolean" ? p.bgmEnabled : (defaults.bgmEnabled ?? true),
    bgmVolume:
      typeof p.bgmVolume === "number" && Number.isFinite(p.bgmVolume)
        ? Math.max(0, Math.min(100, Math.round(p.bgmVolume)))
        : (defaults.bgmVolume ?? 35),
    bgmTrack: pickEnum(p.bgmTrack, VALID_BGM_SELECTIONS, defaults.bgmTrack ?? "auto"),
    seasonFx: typeof p.seasonFx === "boolean" ? p.seasonFx : defaults.seasonFx,
    postureSway: typeof p.postureSway === "boolean" ? p.postureSway : false,
    touchVfx: pickEnum(p.touchVfx, VALID_VFX, defaults.touchVfx),
    touchSfx: typeof p.touchSfx === "boolean" ? p.touchSfx : true,
    idleSpeech: typeof p.idleSpeech === "boolean" ? p.idleSpeech : true,
    festiveDecor: typeof p.festiveDecor === "boolean" ? p.festiveDecor : true,
    festivalStamps: Array.isArray(p.festivalStamps)
      ? p.festivalStamps.filter((k): k is string => typeof k === "string").slice(-MAX_FESTIVAL_STAMPS)
      : [],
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

function pickRandomItem<T>(list: readonly T[], exclude?: (item: T) => boolean): T {
  const pool = exclude ? list.filter((item) => !exclude(item)) : list;
  const src = pool.length > 0 ? pool : list;
  return src[Math.floor(Math.random() * src.length)];
}

function readInitialPersisted(): PersistedArcanaState {
  const defaults = createDefaultPersistedState();
  if (typeof window === "undefined") return defaults;
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return defaults;
    const migrated = migratePersistedState(JSON.parse(raw));
    if (migrated.randomRoom) {
      migrated.roomId = pickRandomItem(ROOMS).id;
    }
    if (migrated.randomCharacter) {
      if ((migrated.activeChars?.length ?? 1) === 2) {
        const pickedConv = pickRandomItem(PAIR_CONVERSATIONS);
        migrated.activeChars = [pickedConv.pair[0], pickedConv.pair[1]];
        migrated.charId = pickedConv.pair[0];
      } else {
        const nextId = pickRandomItem(CHARACTER_ORDER);
        migrated.activeChars = [nextId];
        migrated.charId = nextId;
      }
    }
    return migrated;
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
    activeChars: s.activeChars,
    duoFrontMode: s.duoFrontMode,
    randomCharacter: s.randomCharacter,
    randomRoom: s.randomRoom,
    characterScale: s.characterScale,
    characterFraming: s.characterFraming,
    roomId: s.roomId,
    audioEnabled: s.audioEnabled,
    voiceVolume: s.voiceVolume,
    bgmEnabled: s.bgmEnabled,
    bgmVolume: s.bgmVolume,
    bgmTrack: s.bgmTrack,
    seasonFx: s.seasonFx,
    postureSway: s.postureSway,
    touchVfx: s.touchVfx,
    touchSfx: s.touchSfx,
    idleSpeech: s.idleSpeech,
    festiveDecor: s.festiveDecor,
    festivalStamps: s.festivalStamps,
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
    dialogueHistory: (s.dialogueHistory ?? []).slice(0, 15),
    activeTimer: s.activeTimer
  };
}

function formatNowTime(lang: LangCode): string {
  return new Intl.DateTimeFormat(langLocale(lang), {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date());
}

export interface ArcanaStore extends PersistedArcanaState {
  activeChars: CharacterId[];
  stageDuoMode: boolean;
  duoFrontMode: DuoFrontMode;
  activeSpeakerId: CharacterId;
  secondaryPosture: PostureId;
  duoScriptIdx: number;
  duoTurnIdx: number;
  duoAutoPlaying: boolean;
  pendingDuoStart: boolean;
  randomCharacter: boolean;
  randomRoom: boolean;
  characterScale: number;
  characterFraming: CharacterFraming;
  bgmEnabled: boolean;
  bgmVolume: number;
  bgmTrack: BgmSelection;
  randomBgmTrackId: BgmTrackId;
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
  setStageCharCount: (count: 1 | 2) => void;
  setDuoFrontMode: (mode: DuoFrontMode) => void;
  focusStageCharacter: (charId: CharacterId) => void;
  unselectStageCharacter: (charId: CharacterId) => void;
  selectCharacter: (charId: CharacterId) => void;
  rollRandomCharacter: () => void;
  selectRoom: (roomId: RoomId) => void;
  rollRandomRoom: () => void;
  setCharacterScale: (scale: number) => void;
  setCharacterFraming: (framing: CharacterFraming) => void;
  previewExpression: (posture: Exclude<PostureId, "blink">) => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  setVoiceVolume: (vol: number) => void;
  setBgmEnabled: (enabled: boolean) => void;
  setBgmVolume: (vol: number) => void;
  setBgmTrack: (track: BgmSelection) => void;
  syncBgmPlayback: (hidden?: boolean) => void;
  setSeasonFx: (enabled: boolean) => void;
  setPostureSway: (enabled: boolean) => void;
  setFestiveDecor: (enabled: boolean) => void;
  collectFestivalStamp: () => boolean;
  setTouchVfx: (style: TouchVfxStyle) => void;
  setTouchSfx: (enabled: boolean) => void;
  setIdleSpeech: (enabled: boolean) => void;
  setDialogueStyle: (style: DialogueStyle) => void;
  setThemeHarmony: (harmony: ThemeHarmony) => void;
  setWeatherMode: (mode: WeatherMode) => void;
  setWeatherManual: (condition: WeatherCondition) => void;
  setWeatherLive: (snapshot: LiveWeatherSnapshot) => void;
  setPosture: (posture: PostureId, holdMs?: number, slot?: "primary" | "secondary") => void;
  cycleDialogue: () => void;
  startDuoAutoPlay: () => void;
  advanceDuoDialogue: () => void;
  speakUnprompted: () => void;
  interactWithCharacter: (zone: TouchZone, targetCharId?: CharacterId) => "blush" | "sparkle" | "anger" | "calm";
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
  clearDemoData: () => void;
  resetDemoData: () => void;
  importBackupJson: (rawJson: string) => boolean;
  exportBackupJson: () => string;
  showToast: (text: string, undoLabel?: string, undoAction?: () => void) => void;
  runUndo: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;
let postureTimer: ReturnType<typeof setTimeout> | null = null;
let secondaryPostureTimer: ReturnType<typeof setTimeout> | null = null;
let loaderTimer: ReturnType<typeof setTimeout> | null = null;
let duoAutoTimer: ReturnType<typeof setTimeout> | null = null;
let duoPlayToken = 0;

function stopDuoPlayback(): void {
  if (duoAutoTimer) {
    clearTimeout(duoAutoTimer);
    duoAutoTimer = null;
  }
  duoPlayToken += 1;
}

function estimateTurnReadMs(text: string): number {
  return Math.max(2200, Math.min(7000, 1300 + Array.from(text).length * 95));
}

function turnToVoiceLine(turn: { posture: Exclude<PostureId, "blink">; audio: string; text: LocalizedText }): VoiceLine {
  return {
    posture: turn.posture,
    category: "idle",
    audio: turn.audio,
    text: turn.text
  };
}

const initial = readInitialPersisted();
const initialActiveChars: CharacterId[] =
  initial.activeChars && initial.activeChars.length > 0 ? initial.activeChars : [initial.charId];
const initialChar = CHARACTERS[initialActiveChars[0]] ?? CHARACTERS.hiro;
const initialIsDuo = initialActiveChars.length === 2;
const initialDuoScriptIdx = initialIsDuo ? pickPairSceneIndex(initialActiveChars[0], initialActiveChars[1]) : 0;
const initialDuoTurn = initialIsDuo
  ? getConversationsForPair(initialActiveChars[0], initialActiveChars[1])[initialDuoScriptIdx]?.turns[0]
  : null;
const initialSpeakerId: CharacterId = initialDuoTurn ? initialDuoTurn.speaker : initialActiveChars[0];
const initialLine: VoiceLine = initialDuoTurn
  ? turnToVoiceLine(initialDuoTurn)
  : (initialChar.lines[initial.lineIdx % initialChar.lines.length] ?? initialChar.lines[0]);
const initialPrimaryPosture: PostureId =
  initialIsDuo && initialSpeakerId !== initialActiveChars[0] ? "default" : initialLine.posture;
const initialSecondaryPosture: PostureId =
  initialIsDuo && initialSpeakerId === initialActiveChars[1] ? initialLine.posture : "default";
const initialLog: DialogueLogEntry[] =
  initial.dialogueHistory && initial.dialogueHistory.length > 0
    ? initial.dialogueHistory
    : [
        {
          id: "dl_init",
          charId: initialSpeakerId,
          speaker: CHARACTERS[initialSpeakerId].name,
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
    holdMs = 4200,
    speakerId?: CharacterId
  ) => {
    const s = get();
    const resolvedSpeaker = speakerId ?? s.charId;
    const slot: "primary" | "secondary" =
      s.activeChars.length === 2 && s.activeChars[1] === resolvedSpeaker ? "secondary" : "primary";
    const nextHistory = pushLogEntry(resolvedSpeaker, line);
    persist({
      activeSpeakerId: resolvedSpeaker,
      activeLine: line,
      activeCategory: category,
      dialogueNonce: s.dialogueNonce + 1,
      dialogueHistory: nextHistory
    });
    get().setPosture(line.posture, line.posture === "default" ? 0 : holdMs, slot);
    if (allowAudio && line.audio) {
      soundEngine.playVoice(line.audio, s.audioEnabled, s.voiceVolume, false);
    }
  };

  const syncBgmState = (hidden = false) => {
    const s = get();
    const onEnded =
      s.bgmTrack === "random"
        ? () => {
            const cur = get();
            if (cur.bgmTrack !== "random") return;
            const nextTrack = pickRandomItem(BGM_TRACKS, (t) => t.id === cur.randomBgmTrackId).id;
            set({ randomBgmTrackId: nextTrack });
            syncBgmState(typeof document !== "undefined" ? document.hidden : false);
          }
        : undefined;
    soundEngine.syncBgm(
      resolveBgmUrl(s.bgmTrack, s.roomId, s.randomBgmTrackId),
      !hidden && s.audioEnabled && s.bgmEnabled,
      s.bgmVolume,
      onEnded
    );
  };

  const primeDuoScript = (
    pair: CharacterId[],
    scriptIdx: number,
    turnIdx: number,
    allowAudio: boolean,
    autoContinue = false
  ) => {
    stopDuoPlayback();
    const scripts = getConversationsForPair(pair[0], pair[1]);
    const safeScriptIdx = ((scriptIdx % scripts.length) + scripts.length) % scripts.length;
    const script = scripts[safeScriptIdx];
    const safeTurnIdx = ((turnIdx % script.turns.length) + script.turns.length) % script.turns.length;
    const turn = script.turns[safeTurnIdx];
    const line = turnToVoiceLine(turn);
    const speakerIsSecondary = pair[1] === turn.speaker;
    if (postureTimer) clearTimeout(postureTimer);
    if (secondaryPostureTimer) clearTimeout(secondaryPostureTimer);
    const nextHistory = pushLogEntry(turn.speaker, line);
    const s = get();
    const inLobby = s.activeSheet === null && !s.rescueOpen;
    const hasNextTurn = safeTurnIdx + 1 < script.turns.length;
    const shouldAutoPlay = autoContinue && inLobby && hasNextTurn;
    const shouldPend = autoContinue && !inLobby;

    persist({
      activeChars: pair,
      charId: pair[0],
      activeSpeakerId: turn.speaker,
      duoScriptIdx: safeScriptIdx,
      duoTurnIdx: safeTurnIdx,
      duoAutoPlaying: shouldAutoPlay,
      pendingDuoStart: shouldPend,
      posture: speakerIsSecondary ? "default" : turn.posture,
      secondaryPosture: speakerIsSecondary ? turn.posture : "default",
      activeLine: line,
      activeCategory: "idle",
      dialogueNonce: s.dialogueNonce + 1,
      dialogueHistory: nextHistory
    });

    if (shouldPend) {
      soundEngine.stopVoice();
      return;
    }

    if (shouldAutoPlay) {
      const token = duoPlayToken;
      const scheduleNext = (delayMs: number, waitForVoice = false) => {
        if (token !== duoPlayToken) return;
        if (duoAutoTimer) clearTimeout(duoAutoTimer);
        duoAutoTimer = setTimeout(() => {
          duoAutoTimer = null;
          if (token !== duoPlayToken) return;
          const remainingMs = waitForVoice ? soundEngine.voiceRemainingMs() : 0;
          if (remainingMs > 0) {
            scheduleNext(remainingMs + 1500);
            return;
          }
          const cur = get();
          if (cur.activeChars.length === 2 && cur.activeSheet === null && !cur.rescueOpen) {
            primeDuoScript(cur.activeChars, safeScriptIdx, safeTurnIdx + 1, true, true);
          } else {
            set({ duoAutoPlaying: false });
          }
        }, delayMs);
      };

      const readMs = estimateTurnReadMs(pickText(line.text, s.lang));
      if (allowAudio && s.audioEnabled && line.audio) {
        soundEngine.playVoice(line.audio, true, s.voiceVolume, false, () => scheduleNext(650));
        scheduleNext(Math.max(4800, readMs + 2600), true);
      } else {
        if (allowAudio && line.audio) {
          soundEngine.playVoice(line.audio, s.audioEnabled, s.voiceVolume, false);
        }
        scheduleNext(readMs);
      }
      return;
    }

    if (allowAudio && inLobby && line.audio) {
      soundEngine.playVoice(line.audio, s.audioEnabled, s.voiceVolume, false);
    }
  };

  const triggerSpeak = (lineIdx: number, allowAudio: boolean) => {
    const s = get();
    const char = CHARACTERS[s.charId];
    const safeIdx = ((lineIdx % char.lines.length) + char.lines.length) % char.lines.length;
    const line = char.lines[safeIdx];
    persist({ lineIdx: safeIdx });
    speakCustomLine(line, "idle", allowAudio, 3600, s.charId);
  };

  return {
    ...initial,
    activeChars: initialActiveChars,
    stageDuoMode: initialActiveChars.length === 2,
    duoFrontMode: initial.duoFrontMode ?? "speaker",
    activeSpeakerId: initialSpeakerId,
    secondaryPosture: initialSecondaryPosture,
    duoScriptIdx: initialDuoScriptIdx,
    duoTurnIdx: 0,
    duoAutoPlaying: false,
    pendingDuoStart: false,
    randomCharacter: Boolean(initial.randomCharacter),
    randomRoom: Boolean(initial.randomRoom),
    characterScale: initial.characterScale ?? 100,
    characterFraming: initial.characterFraming ?? "full",
    bgmEnabled: initial.bgmEnabled ?? true,
    bgmVolume: initial.bgmVolume ?? 35,
    bgmTrack: initial.bgmTrack ?? "auto",
    randomBgmTrackId: pickRandomItem(BGM_TRACKS).id,
    activeSheet: null,
    seasonTab: "dates",
    rescueOpen: false,
    posture: initialPrimaryPosture,
    activeLine: initialLine,
    activeCategory: "idle",
    dialogueNonce: 1,
    dialogueHistory: initialLog,
    reactionState: {
      pokeTimestamps: [],
      lastLineText: pickText(initialLine.text, initial.lang),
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
      stopDuoPlayback();
      set({
        activeSheet: sheet,
        seasonTab: seasonTab ?? s.seasonTab,
        rescueOpen: false,
        duoAutoPlaying: false
      });
    },

    setSeasonTab: (seasonTab) => {
      const s = get();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      set({ seasonTab });
    },

    closeSheets: () => {
      const s = get();
      if (s.activeChars.length === 2 && s.pendingDuoStart && !s.rescueOpen) {
        set({ activeSheet: null, captureDraftTitle: "", captureDraftUrl: "", pendingDuoStart: false });
        primeDuoScript(s.activeChars, s.duoScriptIdx, 0, true, true);
        return;
      }
      set({
        activeSheet: null,
        captureDraftTitle: "",
        captureDraftUrl: "",
        stageDuoMode: s.activeChars.length === 2 ? s.stageDuoMode : false
      });
    },

    clearCaptureDraft: () => {
      set({ captureDraftTitle: "", captureDraftUrl: "" });
    },

    setRescueOpen: (open) => {
      const s = get();
      soundEngine.playSfx(open ? "card_paper" : "page", s.audioEnabled, s.voiceVolume);
      if (open) {
        stopDuoPlayback();
      }
      set({
        rescueOpen: open,
        activeSheet: open ? null : s.activeSheet,
        duoAutoPlaying: open ? false : s.duoAutoPlaying
      });
    },

    setLang: (lang) => {
      const s = get();
      if (s.lang === lang) return;
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist({ lang });
    },

    setStageCharCount: (count) => {
      const s = get();
      if (count === 1) {
        stopDuoPlayback();
        if (s.activeChars.length === 1) {
          set({ stageDuoMode: false, pendingDuoStart: false, duoAutoPlaying: false });
          return;
        }
        triggerLoader();
        soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
        const primary = s.activeChars.includes(s.activeSpeakerId) ? s.activeSpeakerId : s.charId;
        const ch = CHARACTERS[primary];
        const first = ch.lines[0];
        if (secondaryPostureTimer) clearTimeout(secondaryPostureTimer);
        persist({
          activeChars: [primary],
          charId: primary,
          activeSpeakerId: primary,
          secondaryPosture: "default",
          duoScriptIdx: 0,
          duoTurnIdx: 0,
          duoAutoPlaying: false,
          pendingDuoStart: false,
          stageDuoMode: false,
          lineIdx: 0
        });
        set({
          reactionState: {
            pokeTimestamps: [],
            lastLineText: pickText(first.text, s.lang),
            patCount: 0,
            idleTurn: 0
          }
        });
        speakCustomLine(first, "idle", s.activeSheet === null, 3000, primary);
        return;
      }

      if (s.activeChars.length === 2) {
        set({ stageDuoMode: true });
        return;
      }
      triggerLoader();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      set({ stageDuoMode: true });
      const partner = getPreferredPartner(s.charId);
      const nextPair: CharacterId[] = [s.charId, partner];
      primeDuoScript(nextPair, pickPairSceneIndex(nextPair[0], nextPair[1]), 0, s.activeSheet === null, true);
    },

    setDuoFrontMode: (mode) => {
      const s = get();
      if (s.duoFrontMode === mode) return;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ duoFrontMode: mode });
    },

    focusStageCharacter: (charId) => {
      const s = get();
      if (!s.activeChars.includes(charId) || s.activeSpeakerId === charId) return;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      set({ activeSpeakerId: charId });
    },

    unselectStageCharacter: (charId) => {
      const s = get();
      if (s.activeChars.length < 2 || !s.activeChars.includes(charId)) return;
      const remaining = s.activeChars.find((id) => id !== charId);
      if (!remaining) return;
      stopDuoPlayback();
      soundEngine.stopVoice();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      if (postureTimer) clearTimeout(postureTimer);
      if (secondaryPostureTimer) clearTimeout(secondaryPostureTimer);
      const ch = CHARACTERS[remaining];
      const first = ch.lines[0];
      persist({
        activeChars: [remaining],
        charId: remaining,
        activeSpeakerId: remaining,
        secondaryPosture: "default",
        duoScriptIdx: 0,
        duoTurnIdx: 0,
        duoAutoPlaying: false,
        pendingDuoStart: false,
        stageDuoMode: true,
        lineIdx: 0,
        activeLine: first,
        activeCategory: "idle",
        posture: first.posture,
        dialogueNonce: s.dialogueNonce + 1
      });
    },

    selectCharacter: (charId) => {
      const s = get();
      if (s.stageDuoMode) {
        if (s.activeChars.includes(charId)) {
          if (s.activeChars.length === 2) {
            get().unselectStageCharacter(charId);
          } else {
            get().focusStageCharacter(charId);
          }
          return;
        }
        triggerLoader();
        soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
        const nextPair: CharacterId[] = [s.activeChars[0], charId];
        persist({ randomCharacter: false });
        primeDuoScript(nextPair, pickPairSceneIndex(nextPair[0], nextPair[1]), 0, s.activeSheet === null, true);
        if (s.activeSheet !== null) {
          set({ activeSpeakerId: charId });
        }
        return;
      }

      if (s.charId === charId) {
        if (s.randomCharacter) {
          persist({ randomCharacter: false });
        }
        return;
      }
      triggerLoader();
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      const ch = CHARACTERS[charId];
      const first = ch.lines[0];
      persist({ charId, activeChars: [charId], activeSpeakerId: charId, randomCharacter: false, lineIdx: 0 });
      set({
        reactionState: {
          pokeTimestamps: [],
          lastLineText: pickText(first.text, s.lang),
          patCount: 0,
          idleTurn: 0
        }
      });
      speakCustomLine(first, "idle", s.activeSheet === null, 3000, charId);
    },

    rollRandomCharacter: () => {
      const s = get();
      triggerLoader();
      soundEngine.playSfx("card_flip", s.audioEnabled, s.voiceVolume);
      if (s.stageDuoMode) {
        const curKey = s.activeChars.length === 2 ? pairKey(s.activeChars[0], s.activeChars[1]) : "";
        const pickedConv = pickRandomItem(
          PAIR_CONVERSATIONS,
          curKey ? (conv) => pairKey(conv.pair[0], conv.pair[1]) === curKey : undefined
        );
        const nextPair: CharacterId[] = [pickedConv.pair[0], pickedConv.pair[1]];
        const scripts = getConversationsForPair(nextPair[0], nextPair[1]);
        const scriptIdx = Math.max(0, scripts.findIndex((c) => c.id === pickedConv.id));
        persist({ randomCharacter: true });
        primeDuoScript(nextPair, scriptIdx, 0, s.activeSheet === null, true);
        return;
      }

      const nextId = pickRandomItem(CHARACTER_ORDER, (id) => id === s.charId);
      const ch = CHARACTERS[nextId];
      const first = ch.lines[0];
      persist({ charId: nextId, activeChars: [nextId], activeSpeakerId: nextId, randomCharacter: true, lineIdx: 0 });
      set({
        reactionState: {
          pokeTimestamps: [],
          lastLineText: pickText(first.text, s.lang),
          patCount: 0,
          idleTurn: 0
        }
      });
      speakCustomLine(first, "idle", s.activeSheet === null, 3000, nextId);
    },

    selectRoom: (roomId) => {
      const s = get();
      if (s.roomId === roomId) {
        if (s.randomRoom) {
          persist({ randomRoom: false });
        }
        return;
      }
      triggerLoader();
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ roomId, randomRoom: false });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
    },

    rollRandomRoom: () => {
      const s = get();
      const next = pickRandomItem(ROOMS, (rm) => rm.id === s.roomId);
      triggerLoader();
      soundEngine.playSfx("card_flip", s.audioEnabled, s.voiceVolume);
      persist({ roomId: next.id, randomRoom: true });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
    },

    setCharacterScale: (scale) => {
      if (!Number.isFinite(scale)) return;
      const clamped = Math.max(70, Math.min(130, Math.round(scale)));
      persist({ characterScale: clamped });
    },

    setCharacterFraming: (framing) => {
      const s = get();
      if (s.characterFraming === framing) return;
      soundEngine.playSfx("touch_soft", s.audioEnabled && s.touchSfx, s.voiceVolume);
      persist({ characterFraming: framing });
    },

    previewExpression: (posture) => {
      const s = get();
      soundEngine.playSfx("touch_soft", s.audioEnabled && s.touchSfx, s.voiceVolume);
      const targetId = s.activeChars.includes(s.activeSpeakerId) ? s.activeSpeakerId : s.charId;
      const ch = CHARACTERS[targetId];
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
      speakCustomLine(picked, category, true, posture === "default" ? 0 : 9000, targetId);
    },

    setAudioEnabled: (enabled) => {
      const s = get();
      if (s.audioEnabled === enabled) return;
      persist({ audioEnabled: enabled });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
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
      if (!Number.isFinite(vol)) return;
      const clamped = Math.max(0, Math.min(100, Math.round(vol)));
      persist({ voiceVolume: clamped });
    },

    setBgmEnabled: (enabled) => {
      const s = get();
      if (s.bgmEnabled === enabled) return;
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ bgmEnabled: enabled });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
    },

    setBgmVolume: (vol) => {
      if (!Number.isFinite(vol)) return;
      const clamped = Math.max(0, Math.min(100, Math.round(vol)));
      persist({ bgmVolume: clamped });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
    },

    setBgmTrack: (bgmTrack) => {
      const s = get();
      if (bgmTrack === "random") {
        const currentTrackId = resolveBgmTrackId(s.bgmTrack, s.roomId, s.randomBgmTrackId);
        const nextTrack = pickRandomItem(BGM_TRACKS, (t) => t.id === currentTrackId).id;
        soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
        set({ randomBgmTrackId: nextTrack });
        persist({ bgmTrack: "random" });
        syncBgmState(typeof document !== "undefined" ? document.hidden : false);
        return;
      }
      if (s.bgmTrack === bgmTrack) return;
      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist({ bgmTrack });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
    },

    syncBgmPlayback: (hidden = false) => {
      syncBgmState(hidden);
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

    setFestiveDecor: (enabled) => {
      const s = get();
      if (s.festiveDecor === enabled) return;
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ festiveDecor: enabled });
    },

    collectFestivalStamp: () => {
      const s = get();
      const now = new Date();
      const festival = builtInFestivalOn(now);
      if (!festival) return false;
      const key = festivalStampKey(festival.id, now);
      if (s.festivalStamps.includes(key)) return false;
      soundEngine.playSfx("decision", s.audioEnabled, s.voiceVolume);
      persist({ festivalStamps: [...s.festivalStamps, key].slice(-MAX_FESTIVAL_STAMPS) });
      return true;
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

    setIdleSpeech: (idleSpeech) => {
      const s = get();
      if (s.idleSpeech === idleSpeech) return;
      soundEngine.playSfx("notice", s.audioEnabled, s.voiceVolume);
      persist({ idleSpeech });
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

    setPosture: (posture, holdMs = 0, slot = "primary") => {
      if (slot === "secondary") {
        set({ secondaryPosture: posture });
        if (secondaryPostureTimer) clearTimeout(secondaryPostureTimer);
        if (holdMs > 0 && posture !== "default") {
          secondaryPostureTimer = setTimeout(() => set({ secondaryPosture: "default" }), holdMs);
        }
        return;
      }
      set({ posture });
      if (postureTimer) clearTimeout(postureTimer);
      if (holdMs > 0 && posture !== "default") {
        postureTimer = setTimeout(() => set({ posture: "default" }), holdMs);
      }
    },

    cycleDialogue: () => {
      const s = get();
      if (s.activeChars.length === 2) {
        get().advanceDuoDialogue();
      } else {
        get().interactWithCharacter("body");
      }
    },

    startDuoAutoPlay: () => {
      const s = get();
      if (s.activeChars.length !== 2 || s.activeSheet !== null || s.rescueOpen) return;
      primeDuoScript(s.activeChars, s.duoScriptIdx, s.duoTurnIdx, true, true);
    },

    advanceDuoDialogue: () => {
      const s = get();
      if (s.activeChars.length < 2) {
        get().interactWithCharacter("body");
        return;
      }
      const scripts = getConversationsForPair(s.activeChars[0], s.activeChars[1]);
      const curScriptIdx = s.duoScriptIdx % scripts.length;
      const curScript = scripts[curScriptIdx];
      let nextScriptIdx = curScriptIdx;
      let nextTurnIdx = s.duoTurnIdx + 1;
      if (nextTurnIdx >= curScript.turns.length) {
        nextScriptIdx = (curScriptIdx + 1) % scripts.length;
        nextTurnIdx = 0;
      }
      soundEngine.playSfx("page", s.audioEnabled && s.touchSfx, s.voiceVolume);
      primeDuoScript(s.activeChars, nextScriptIdx, nextTurnIdx, true, true);
    },

    speakUnprompted: () => {
      const s = get();
      if (!s.idleSpeech || s.activeSheet !== null || s.rescueOpen) return;
      if (s.activeTimer?.running) return;
      if (s.activeChars.length === 2) {
        if (s.duoAutoPlaying) return;
        const scripts = getConversationsForPair(s.activeChars[0], s.activeChars[1]);
        const curScriptIdx = s.duoScriptIdx % scripts.length;
        const atEnd = s.duoTurnIdx + 1 >= scripts[curScriptIdx].turns.length;
        primeDuoScript(
          s.activeChars,
          atEnd ? (curScriptIdx + 1) % scripts.length : curScriptIdx,
          atEnd ? 0 : s.duoTurnIdx + 1,
          true,
          true
        );
        return;
      }
      const now = new Date();
      const eff = resolveEffectiveWeather(s.weatherMode, s.weatherManual, s.weatherLive, now);
      const festive = isTodayFestival(s.customDates, now);
      const dayKey = now.toDateString();
      const greetsFestival = festive && festivalGreetedDay !== dayKey;
      if (greetsFestival) festivalGreetedDay = dayKey;
      const outcome = resolveAmbientLine(
        CHARACTERS[s.charId],
        s.reactionState,
        eff.condition,
        now.getHours(),
        s.lang,
        festive,
        EXTRA_IDLE_LINES[s.charId],
        greetsFestival ? 0 : Math.random(),
        Math.random()
      );
      set({ reactionState: outcome.nextState });
      speakCustomLine(outcome.line, outcome.category, true, 4200, s.charId);
    },

    interactWithCharacter: (zone, targetCharId) => {
      const s = get();
      if (s.activeChars.length === 2 && zone === "body") {
        get().advanceDuoDialogue();
        return "sparkle";
      }
      if (s.activeChars.length === 2) {
        stopDuoPlayback();
        set({ duoAutoPlaying: false });
      }
      const targetId =
        targetCharId && s.activeChars.includes(targetCharId)
          ? targetCharId
          : s.activeChars.length === 2 && s.activeChars.includes(s.activeSpeakerId)
            ? s.activeSpeakerId
            : s.charId;
      const ch = CHARACTERS[targetId];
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
        isTodayFestival(s.customDates, now),
        EXTRA_IDLE_LINES[targetId]
      );
      set({ reactionState: outcome.nextState });
      soundEngine.playSfx(outcome.sfx, s.audioEnabled && s.touchSfx, s.voiceVolume);
      speakCustomLine(outcome.line, outcome.category, true, outcome.category === "poke_angry" ? 4500 : 3800, targetId);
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
      const locale = langLocale(s.lang);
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
          tag: linkedGoal ? linkedGoal.title : { hk: "生活小事", ja: "日々の小事", en: "Everyday" },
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
            title: { hk: clean, ja: clean, en: clean },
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
          title: { hk: clean, ja: clean, en: clean },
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
              title: { hk: clean, ja: clean, en: clean },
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
          g.title.hk === g.title.ja && (!g.title.en || g.title.en === g.title.hk)
            ? { hk: clean, ja: clean, en: clean }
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
          t.title.hk === t.title.ja && (!t.title.en || t.title.en === t.title.hk)
            ? { hk: clean, ja: clean, en: clean }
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
              title: { hk: clean, ja: clean, en: clean },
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
              title: { hk: cleanTitle, ja: cleanTitle, en: cleanTitle },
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
            { id: `d_${Date.now()}`, label: { hk: clean, ja: clean, en: clean } as LocalizedText, date: norm }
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

    clearDemoData: () => {
      const s = get();
      if (!hasExampleData(s)) return;
      const prevGoals = s.goals;
      const prevTasks = s.tasks;
      const prevShelf = s.shelf;
      const prevMoments = s.moments;
      const prevDates = s.customDates;
      const prevTimer = s.activeTimer;
      const prevOffset = s.cardOffset;

      const nextGoals = prevGoals.filter((g) => !DEMO_GOAL_IDS.has(g.id));
      const nextTasks = prevTasks
        .filter((t) => !DEMO_TASK_IDS.has(t.id) && !(t.shelfId != null && DEMO_SHELF_IDS.has(t.shelfId)))
        .map((t) => (t.goalId && DEMO_GOAL_IDS.has(t.goalId) ? { ...t, goalId: null } : t));
      const nextShelf = prevShelf.filter((entry) => !DEMO_SHELF_IDS.has(entry.id));
      const nextMoments = prevMoments.filter((m) => !DEMO_MOMENT_IDS.has(m.id));
      const nextDates = prevDates.filter((d) => !DEMO_DATE_IDS.has(d.id));
      const nextTimer = prevTimer && !nextTasks.some((t) => t.id === prevTimer.taskId) ? null : prevTimer;

      soundEngine.playSfx("page", s.audioEnabled, s.voiceVolume);
      persist(
        {
          goals: nextGoals,
          tasks: nextTasks,
          shelf: nextShelf,
          moments: nextMoments,
          customDates: nextDates,
          activeTimer: nextTimer,
          cardOffset: 0
        },
        true
      );
      get().showToast(COPY[s.lang].toastDemoCleared, COPY[s.lang].undoBtn, () => {
        persist(
          {
            goals: prevGoals,
            tasks: prevTasks,
            shelf: prevShelf,
            moments: prevMoments,
            customDates: prevDates,
            activeTimer: prevTimer,
            cardOffset: prevOffset
          },
          true
        );
      });
    },

    resetDemoData: () => {
      const s = get();
      stopDuoPlayback();
      if (postureTimer) clearTimeout(postureTimer);
      if (secondaryPostureTimer) clearTimeout(secondaryPostureTimer);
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
        activeChars: fresh.activeChars ?? [fresh.charId],
        stageDuoMode: false,
        activeSpeakerId: fresh.charId,
        secondaryPosture: "default",
        duoScriptIdx: 0,
        duoTurnIdx: 0,
        duoAutoPlaying: false,
        pendingDuoStart: false,
        activeLine: firstLine,
        activeCategory: "idle",
        dialogueNonce: s.dialogueNonce + 1,
        reactionState: {
          pokeTimestamps: [],
          lastLineText: pickText(firstLine.text, s.lang),
          patCount: 0,
          idleTurn: 0
        },
        activeTimer: null,
        posture: firstLine.posture,
        captureDraftTitle: "",
        captureDraftUrl: ""
      });
      syncBgmState(typeof document !== "undefined" ? document.hidden : false);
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
        const migratedActive: CharacterId[] =
          migrated.activeChars && migrated.activeChars.length > 0 ? migrated.activeChars : [migrated.charId];
        const isDuo = migratedActive.length === 2;
        const ch = CHARACTERS[migratedActive[0]] ?? CHARACTERS.hiro;
        const duoTurn0 = isDuo ? getConversationsForPair(migratedActive[0], migratedActive[1])[0]?.turns[0] : null;
        const speakerId: CharacterId = duoTurn0 ? duoTurn0.speaker : migratedActive[0];
        const firstLine = duoTurn0
          ? turnToVoiceLine(duoTurn0)
          : (ch.lines[migrated.lineIdx % ch.lines.length] ?? ch.lines[0]);
        const importedHistory: DialogueLogEntry[] =
          migrated.dialogueHistory && migrated.dialogueHistory.length > 0
            ? migrated.dialogueHistory
            : [
                {
                  id: `dl_import_${Date.now()}`,
                  charId: speakerId,
                  speaker: CHARACTERS[speakerId].name,
                  text: firstLine.text,
                  audio: firstLine.audio,
                  posture: firstLine.posture,
                  time: formatNowTime(migrated.lang)
                }
              ];
        if (postureTimer) clearTimeout(postureTimer);
        if (secondaryPostureTimer) clearTimeout(secondaryPostureTimer);
        stopDuoPlayback();
        soundEngine.stopVoice();
        persist(
          {
            ...migrated,
            activeChars: migratedActive,
            charId: migratedActive[0],
            dialogueHistory: importedHistory
          },
          true
        );
        set({
          stageDuoMode: isDuo,
          activeSpeakerId: speakerId,
          duoScriptIdx: 0,
          duoTurnIdx: 0,
          duoAutoPlaying: false,
          pendingDuoStart: isDuo,
          activeLine: firstLine,
          activeCategory: "idle",
          dialogueNonce: s.dialogueNonce + 1,
          posture: isDuo && speakerId !== migratedActive[0] ? "default" : firstLine.posture,
          secondaryPosture: isDuo && speakerId === migratedActive[1] ? firstLine.posture : "default",
          activeTimer: migrated.activeTimer ?? null,
          reactionState: {
            pokeTimestamps: [],
            lastLineText: pickText(firstLine.text, migrated.lang),
            patCount: 0,
            idleTurn: 0
          }
        });
        syncBgmState(typeof document !== "undefined" ? document.hidden : false);
        get().showToast(COPY[migrated.lang].toastImported);
        return true;
      } catch {
        get().showToast(COPY[s.lang].toastImportErr);
        return false;
      }
    }
  };
});
