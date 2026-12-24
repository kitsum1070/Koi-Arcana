export type LangCode = "hk" | "ja";

export interface LocalizedText {
  hk: string;
  ja: string;
}

export type PostureId =
  | "default"
  | "blink"
  | "smile"
  | "thinking"
  | "greet"
  | "guide"
  | "blush"
  | "angry"
  | "surprised"
  | "pensive";

export type ReactionCategory =
  | "idle"
  | "headpat"
  | "poke_surprised"
  | "poke_angry"
  | "rain"
  | "cold"
  | "night"
  | "morning"
  | "clear"
  | "festival";

export interface VoiceLine {
  posture: Exclude<PostureId, "blink">;
  audio: string;
  text: LocalizedText;
  category?: ReactionCategory;
}

export type CharacterId =
  | "ema"
  | "hiro"
  | "anan"
  | "noah"
  | "leia"
  | "miria"
  | "margo"
  | "nanoka"
  | "alisa"
  | "sherry"
  | "hanna"
  | "coco"
  | "meruru";

export interface CharacterPack {
  id: CharacterId;
  prisonerNo: string;
  name: LocalizedText;
  shortName: LocalizedText;
  sin: LocalizedText;
  width: number;
  height: number;
  avatar: string;
  chibi: string;
  postureUrl: (posture: PostureId) => string;
  lines: VoiceLine[];
  reactionLines: Record<Exclude<ReactionCategory, "idle">, VoiceLine[]>;
  doneLineIdx: number;
  swapLineIdx: number;
  captureLineIdx: number;
}

export type RoomId = "sakura_library" | "warm_cabin" | "moonlit_attic" | "stained_cloister";

export interface RoomPack {
  id: RoomId;
  bg: string;
  name: LocalizedText;
  particleRgb: string;
}

export interface FestivalEntry {
  date: string;
  label: LocalizedText;
}

export type TouchVfxStyle = "petals" | "ink_ripple" | "starlight" | "arcane_seal" | "none";
export type DialogueStyle = "grimoire" | "parchment" | "inkstage";
export type ThemeHarmony = "auto_room" | "auto_character" | "auto_weather" | "festival_gold";
export type WeatherCondition = "clear" | "cloudy" | "rain" | "storm" | "snow" | "night";
export type WeatherMode = "auto" | "manual" | "live";
export type SeasonId = "spring" | "summer" | "autumn" | "winter";
