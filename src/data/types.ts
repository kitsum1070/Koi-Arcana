import type {
  BgmSelection,
  CharacterFraming,
  CharacterId,
  DialogueStyle,
  LangCode,
  LocalizedText,
  PostureId,
  RoomId,
  ThemeHarmony,
  TouchVfxStyle,
  WeatherCondition,
  WeatherMode
} from "../packs/types";

export type DurationMinutes = 5 | 10 | 15 | 30;
export type FilterDuration = 5 | 10 | 15 | 30;
export type TaskContext = "anywhere" | "home";
export type TaskKind = "oneoff" | "repeat";
export type TaskEnergy = "light" | "focus";
export type GoalCategory = "longterm" | "daily";
export type ShelfKind = "read" | "shortcut";
export type DuoFrontMode = "speaker" | "slot0" | "slot1";

export interface Goal {
  id: string;
  title: LocalizedText;
  winsThisMonth: number;
  winsMonthKey?: string;
  category?: GoalCategory;
  monthlyTarget?: number;
}

export interface MomentTask {
  id: string;
  title: LocalizedText;
  dur: DurationMinutes;
  ctx: TaskContext;
  kind: TaskKind;
  energy?: TaskEnergy;
  goalId: string | null;
  shelfId?: string | null;
  fromShelf?: boolean;
  done: boolean;
}

export interface ShelfItem {
  id: string;
  kind: ShelfKind;
  title: LocalizedText;
  note: string;
  url: string;
  inNow?: boolean;
  read?: boolean;
}

export interface RescuedMoment {
  id: string;
  title: LocalizedText;
  tag: LocalizedText;
  time: string;
}

export interface CustomDateEntry {
  id: string;
  label: LocalizedText;
  date: string;
}

export interface LiveWeatherSnapshot {
  city: string;
  tempC: number;
  condition: WeatherCondition;
  fetchedAt: number;
}

export interface DialogueLogEntry {
  id: string;
  charId: CharacterId;
  speaker: LocalizedText;
  text: LocalizedText;
  audio?: string | null;
  posture: Exclude<PostureId, "blink">;
  time: string;
}

export interface ActiveFocusTimer {
  taskId: string;
  totalSec: number;
  remainingSec: number;
  endsAt: number | null;
  running: boolean;
}

export interface PersistedArcanaState {
  version: number;
  lang: LangCode;
  charId: CharacterId;
  activeChars?: CharacterId[];
  duoFrontMode?: DuoFrontMode;
  randomCharacter?: boolean;
  randomRoom?: boolean;
  characterScale?: number;
  characterFraming?: CharacterFraming;
  roomId: RoomId;
  audioEnabled: boolean;
  voiceVolume: number;
  bgmEnabled?: boolean;
  bgmVolume?: number;
  bgmTrack?: BgmSelection;
  seasonFx: boolean;
  postureSway: boolean;
  touchVfx: TouchVfxStyle;
  touchSfx: boolean;
  idleSpeech: boolean;
  festiveDecor: boolean;
  festivalStamps: string[];
  dialogueStyle: DialogueStyle;
  themeHarmony: ThemeHarmony;
  weatherMode: WeatherMode;
  weatherManual: WeatherCondition;
  weatherLive: LiveWeatherSnapshot | null;
  filterDur: FilterDuration;
  filterCtx: TaskContext;
  lineIdx: number;
  cardOffset: number;
  goals: Goal[];
  tasks: MomentTask[];
  shelf: ShelfItem[];
  moments: RescuedMoment[];
  customDates: CustomDateEntry[];
  dialogueHistory?: DialogueLogEntry[];
  activeTimer?: ActiveFocusTimer | null;
}

export interface SharePayload {
  title: string;
  url: string;
}
