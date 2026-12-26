export type LangCode = "hk" | "ja" | "en";

export interface LocalizedText {
  hk: string;
  ja: string;
  en?: string;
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

export interface DuoTurn {
  speaker: CharacterId;
  posture: Exclude<PostureId, "blink">;
  audio: string;
  text: LocalizedText;
}

export interface DuoConversation {
  id: string;
  pair: [CharacterId, CharacterId];
  turns: DuoTurn[];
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

export type RoomId =
  | "sakura_library"
  | "warm_cabin"
  | "moonlit_attic"
  | "stained_cloister"
  | "velvet_parlour"
  | "chandelier_lounge"
  | "portrait_stairs"
  | "atelier_studio"
  | "fountain_courtyard"
  | "manor_front"
  | "emerald_pond"
  | "rainbow_meadow"
  | "dining_hall"
  | "guest_cabins"
  | "witch_court";

export interface RoomPack {
  id: RoomId;
  bg: string;
  nightBg?: string;
  name: LocalizedText;
  particleRgb: string;
}

export type TouchVfxStyle = "petals" | "ink_ripple" | "starlight" | "arcane_seal" | "none";
export type CharacterFraming = "full" | "height";
export type DialogueStyle = "grimoire" | "parchment" | "inkstage";
export type ThemeHarmony = "auto_room" | "auto_character" | "auto_weather" | "festival_gold";
export type WeatherCondition = "clear" | "cloudy" | "rain" | "storm" | "snow" | "night";
export type WeatherMode = "auto" | "manual" | "live";
export type SeasonId = "spring" | "summer" | "autumn" | "winter";

export type BgmTrackId =
  | "manor_box"
  | "sunny_parlour"
  | "afternoon_tea"
  | "quiet_piano"
  | "starlit_guitar"
  | "moonlit_harp";

export type BgmSelection = "auto" | "random" | BgmTrackId;

export interface BgmTrackPack {
  id: BgmTrackId;
  url: string;
  name: LocalizedText;
}
