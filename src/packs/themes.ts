import type { CharacterId, RoomId, ThemeHarmony, WeatherCondition } from "./types";

export type FiligreeVariant = "crimson" | "gold" | "silver" | "rose";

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
    switch (charId) {
      case "hiro":
      case "alisa":
        return PALETTES.crimson;
      case "leia":
        return PALETTES.festival;
      case "ema":
      case "anan":
      case "noah":
        return PALETTES.rose;
      case "sherry":
      case "miria":
      case "hanna":
      case "coco":
        return PALETTES.gold;
      case "nanoka":
        return PALETTES.rain_slate;
      case "meruru":
      case "margo":
        return PALETTES.silver;
    }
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
      return PALETTES.gold;
    case "moonlit_attic":
      return PALETTES.silver;
    case "stained_cloister":
      return PALETTES.rose;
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
