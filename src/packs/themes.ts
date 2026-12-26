import type { CharacterId, RoomId, ThemeHarmony, WeatherCondition } from "./types";

export type FiligreeVariant = "crimson" | "gold" | "silver" | "rose";

export interface CharacterNameColors {
  onDark: string;
  onLight: string;
}

export interface HarmonyPalette {
  accent: string;
  accentDeep: string;
  accentSoft: string;
  accentBorder: string;
  crimsonSin: string;
  goldFiligree: string;
  stageTint: string;
  filigreeVariant: FiligreeVariant;
  plateFilter: string;
  particleRgb: string;
}

export const CHARACTER_NAME_COLORS: Record<CharacterId, CharacterNameColors> = {
  ema: { onDark: "#f29db5", onLight: "#8f2848" },
  hiro: { onDark: "#f45f6f", onLight: "#941b2b" },
  anan: { onDark: "#95b3f0", onLight: "#2c4982" },
  noah: { onDark: "#6fd9e6", onLight: "#145663" },
  leia: { onDark: "#ebcb7a", onLight: "#66480c" },
  miria: { onDark: "#f2c480", onLight: "#73450e" },
  margo: { onDark: "#c69cf2", onLight: "#5d2d8a" },
  nanoka: { onDark: "#b4c4d4", onLight: "#37495c" },
  alisa: { onDark: "#f5725f", onLight: "#942416" },
  sherry: { onDark: "#76c2f5", onLight: "#17507d" },
  hanna: { onDark: "#88d48c", onLight: "#1f5927" },
  coco: { onDark: "#f59c5b", onLight: "#8a3f0d" },
  meruru: { onDark: "#cddff2", onLight: "#3b5470" }
};

export function getCharacterNameColors(charId: CharacterId): CharacterNameColors {
  return CHARACTER_NAME_COLORS[charId];
}

export function splitManosabaName(fullName: string, shortName: string): { initial: string; rest: string } {
  const chars = Array.from(fullName.trim());
  if (chars.length === 0) return { initial: "", rest: "" };
  const initial = chars[0];
  const tail = chars.slice(1).join("");
  if (shortName && tail.endsWith(shortName)) {
    const surnameTail = tail.slice(0, tail.length - shortName.length);
    return {
      initial,
      rest: surnameTail ? `${surnameTail} ${shortName}` : shortName
    };
  }
  return { initial, rest: tail };
}

const CHARACTER_PALETTES: Record<CharacterId, HarmonyPalette> = {
  ema: {
    accent: "#a84262",
    accentDeep: "#6c2139",
    accentSoft: "#f2b8c9",
    accentBorder: "#e087a4",
    crimsonSin: "#f29db5",
    goldFiligree: "#e5c3ce",
    stageTint: "rgba(24, 10, 16, 0.24)",
    filigreeVariant: "rose",
    plateFilter: "hue-rotate(-10deg) saturate(1.06)",
    particleRgb: "246, 214, 226"
  },
  hiro: {
    accent: "#a62639",
    accentDeep: "#661220",
    accentSoft: "#f099a6",
    accentBorder: "#df6878",
    crimsonSin: "#f45f6f",
    goldFiligree: "#d6ae66",
    stageTint: "rgba(22, 9, 12, 0.24)",
    filigreeVariant: "crimson",
    plateFilter: "none",
    particleRgb: "246, 214, 220"
  },
  anan: {
    accent: "#4c66a8",
    accentDeep: "#283966",
    accentSoft: "#b9caf2",
    accentBorder: "#8aa4e0",
    crimsonSin: "#95b3f0",
    goldFiligree: "#c6d3ed",
    stageTint: "rgba(10, 14, 28, 0.28)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(228deg) saturate(1.02)",
    particleRgb: "214, 224, 250"
  },
  noah: {
    accent: "#2b8394",
    accentDeep: "#144f5c",
    accentSoft: "#a6e2eb",
    accentBorder: "#68c2cf",
    crimsonSin: "#6fd9e6",
    goldFiligree: "#b8dce0",
    stageTint: "rgba(8, 19, 24, 0.26)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(190deg) saturate(1.12)",
    particleRgb: "200, 240, 246"
  },
  leia: {
    accent: "#a68232",
    accentDeep: "#664d14",
    accentSoft: "#f0dca4",
    accentBorder: "#dec173",
    crimsonSin: "#ebcb7a",
    goldFiligree: "#e8cb82",
    stageTint: "rgba(24, 18, 9, 0.23)",
    filigreeVariant: "gold",
    plateFilter: "hue-rotate(42deg) saturate(1.08)",
    particleRgb: "250, 232, 186"
  },
  miria: {
    accent: "#b57b34",
    accentDeep: "#704716",
    accentSoft: "#f2d6ab",
    accentBorder: "#e0b675",
    crimsonSin: "#f2c480",
    goldFiligree: "#e6c792",
    stageTint: "rgba(26, 17, 10, 0.22)",
    filigreeVariant: "gold",
    plateFilter: "hue-rotate(34deg) saturate(1.1)",
    particleRgb: "252, 228, 192"
  },
  margo: {
    accent: "#7344a6",
    accentDeep: "#432266",
    accentSoft: "#dac2f2",
    accentBorder: "#b185e0",
    crimsonSin: "#c69cf2",
    goldFiligree: "#d4c0e8",
    stageTint: "rgba(18, 10, 28, 0.27)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(272deg) saturate(1.06)",
    particleRgb: "228, 210, 248"
  },
  nanoka: {
    accent: "#4f6378",
    accentDeep: "#2c3947",
    accentSoft: "#c7d4e0",
    accentBorder: "#96aac0",
    crimsonSin: "#b4c4d4",
    goldFiligree: "#c6cfd8",
    stageTint: "rgba(12, 15, 20, 0.3)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(210deg) saturate(0.58)",
    particleRgb: "212, 222, 232"
  },
  alisa: {
    accent: "#b03628",
    accentDeep: "#6b1c14",
    accentSoft: "#f2ada3",
    accentBorder: "#e07a6c",
    crimsonSin: "#f5725f",
    goldFiligree: "#ddb696",
    stageTint: "rgba(26, 10, 8, 0.24)",
    filigreeVariant: "crimson",
    plateFilter: "hue-rotate(8deg) saturate(1.18)",
    particleRgb: "248, 208, 198"
  },
  sherry: {
    accent: "#3274ad",
    accentDeep: "#1b456b",
    accentSoft: "#b3d7f5",
    accentBorder: "#72b0e6",
    crimsonSin: "#76c2f5",
    goldFiligree: "#b8d2ea",
    stageTint: "rgba(8, 16, 28, 0.26)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(208deg) saturate(1.16)",
    particleRgb: "204, 230, 252"
  },
  hanna: {
    accent: "#3c8048",
    accentDeep: "#1f4d27",
    accentSoft: "#b8e6bc",
    accentBorder: "#7ac482",
    crimsonSin: "#88d48c",
    goldFiligree: "#c6dbbf",
    stageTint: "rgba(10, 22, 12, 0.25)",
    filigreeVariant: "gold",
    plateFilter: "hue-rotate(116deg) saturate(0.95)",
    particleRgb: "208, 240, 212"
  },
  coco: {
    accent: "#ba5d22",
    accentDeep: "#73330c",
    accentSoft: "#f5c29e",
    accentBorder: "#e6925c",
    crimsonSin: "#f59c5b",
    goldFiligree: "#e8be8c",
    stageTint: "rgba(28, 14, 7, 0.23)",
    filigreeVariant: "gold",
    plateFilter: "hue-rotate(22deg) saturate(1.24)",
    particleRgb: "252, 222, 192"
  },
  meruru: {
    accent: "#5e7a99",
    accentDeep: "#36495e",
    accentSoft: "#d4e3f2",
    accentBorder: "#a2bdd9",
    crimsonSin: "#cddff2",
    goldFiligree: "#d6e0eb",
    stageTint: "rgba(12, 18, 26, 0.26)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(214deg) saturate(0.72) brightness(1.06)",
    particleRgb: "228, 238, 250"
  }
};

const PALETTES: Record<string, HarmonyPalette> = {
  crimson: {
    accent: "#9b3247",
    accentDeep: "#6b1d2e",
    accentSoft: "#d48b99",
    accentBorder: "#d0808f",
    crimsonSin: "#e86375",
    goldFiligree: "#d6ae66",
    stageTint: "rgba(20, 11, 16, 0.24)",
    filigreeVariant: "crimson",
    plateFilter: "none",
    particleRgb: "246, 224, 228"
  },
  gold: {
    accent: "#a6672b",
    accentDeep: "#6e3f16",
    accentSoft: "#e2be86",
    accentBorder: "#daa872",
    crimsonSin: "#e6a260",
    goldFiligree: "#e0be78",
    stageTint: "rgba(26, 16, 9, 0.22)",
    filigreeVariant: "gold",
    plateFilter: "hue-rotate(30deg) saturate(1.08)",
    particleRgb: "250, 224, 174"
  },
  silver: {
    accent: "#4c6f9c",
    accentDeep: "#294163",
    accentSoft: "#b3cae6",
    accentBorder: "#96b5dd",
    crimsonSin: "#93bce8",
    goldFiligree: "#c6d6ea",
    stageTint: "rgba(9, 15, 27, 0.28)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(218deg) saturate(0.95)",
    particleRgb: "226, 236, 250"
  },
  rose: {
    accent: "#a33c5a",
    accentDeep: "#691f38",
    accentSoft: "#e6adc0",
    accentBorder: "#d98298",
    crimsonSin: "#eb7892",
    goldFiligree: "#e4c2a2",
    stageTint: "rgba(22, 9, 15, 0.24)",
    filigreeVariant: "rose",
    plateFilter: "hue-rotate(-8deg) saturate(1.08)",
    particleRgb: "246, 214, 226"
  },
  rain_slate: {
    accent: "#3d6e7a",
    accentDeep: "#20404a",
    accentSoft: "#a4cad4",
    accentBorder: "#80b4c2",
    crimsonSin: "#86c4d4",
    goldFiligree: "#b8cfd6",
    stageTint: "rgba(10, 18, 24, 0.3)",
    filigreeVariant: "silver",
    plateFilter: "hue-rotate(196deg) saturate(0.85)",
    particleRgb: "204, 224, 238"
  },
  festival: {
    accent: "#a8333a",
    accentDeep: "#6e1a20",
    accentSoft: "#f0c98a",
    accentBorder: "#e4b26e",
    crimsonSin: "#eb9e60",
    goldFiligree: "#e8c474",
    stageTint: "rgba(28, 12, 12, 0.22)",
    filigreeVariant: "gold",
    plateFilter: "hue-rotate(14deg) saturate(1.15)",
    particleRgb: "250, 220, 148"
  }
};

export function resolveHarmonyPalette(
  harmony: ThemeHarmony,
  roomId: RoomId,
  charId: CharacterId,
  weather: WeatherCondition
): HarmonyPalette {
  if (harmony === "festival_gold") {
    return PALETTES.festival;
  }

  if (harmony === "auto_character") {
    return CHARACTER_PALETTES[charId];
  }

  if (harmony === "auto_weather") {
    switch (weather) {
      case "rain":
      case "storm":
        return PALETTES.rain_slate;
      case "snow":
      case "cloudy":
        return PALETTES.silver;
      case "clear":
        return PALETTES.gold;
      case "night":
        return PALETTES.crimson;
    }
  }

  switch (roomId) {
    case "warm_cabin":
    case "portrait_stairs":
    case "dining_hall":
      return PALETTES.gold;
    case "moonlit_attic":
    case "atelier_studio":
    case "manor_front":
      return PALETTES.silver;
    case "stained_cloister":
    case "rainbow_meadow":
    case "witch_court":
      return PALETTES.rose;
    case "fountain_courtyard":
    case "emerald_pond":
    case "guest_cabins":
      return PALETTES.rain_slate;
    case "velvet_parlour":
    case "chandelier_lounge":
    case "sakura_library":
    default:
      return PALETTES.crimson;
  }
}

export function applyPaletteToDocument(palette: HarmonyPalette): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement.style;
  root.setProperty("--accent", palette.accent);
  root.setProperty("--accent-deep", palette.accentDeep);
  root.setProperty("--accent-soft", palette.accentSoft);
  root.setProperty("--accent-border", palette.accentBorder);
  root.setProperty("--crimson-sin", palette.crimsonSin);
  root.setProperty("--gold-filigree", palette.goldFiligree);
  root.setProperty("--stage-tint", palette.stageTint);
  root.setProperty("--plate-filter", palette.plateFilter);
  root.setProperty("--filigree-1", `url("/assets/ui/printer_grass_1_${palette.filigreeVariant}.webp")`);
  root.setProperty("--filigree-2", `url("/assets/ui/printer_grass_2_${palette.filigreeVariant}.webp")`);
}
