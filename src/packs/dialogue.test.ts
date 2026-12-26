import { describe, expect, it } from "vitest";
import {
  PAIR_CONVERSATIONS,
  getConversationsForPair,
  getPairSceneCount,
  pickPairSceneIndex
} from "./duoDialogues";
import { DUO_SCENES } from "./duoScenes";
import { CHARACTERS, CHARACTER_ORDER, EXTRA_IDLE_LINES } from "./manosaba";
import { SOLO_LINES } from "./soloLines";
import type { VoiceLine } from "./types";

const CLIPS = new Set(
  Object.keys(import.meta.glob("/public/assets/audio/voice/**/*.ogg")).map((path) => path.replace("/public", ""))
);

const pairs = CHARACTER_ORDER.flatMap((a, i) => CHARACTER_ORDER.slice(i + 1).map((b) => [a, b] as const));

describe("dialogue packs", () => {
  it("gives every pair at least three scenes of its own", () => {
    expect(pairs).toHaveLength(78);
    for (const [a, b] of pairs) {
      expect(getPairSceneCount(a, b), `${a}+${b}`).toBeGreaterThanOrEqual(3);
      expect(getPairSceneCount(b, a)).toBe(getPairSceneCount(a, b));
    }
  });

  it("opens a pair on one of its own scenes", () => {
    for (const [a, b] of pairs) {
      const scenes = getConversationsForPair(a, b);
      for (const roll of [0, 0.5, 0.9999, 1]) {
        expect(scenes[pickPairSceneIndex(a, b, roll)].id.startsWith("cross_")).toBe(false);
      }
    }
  });

  it("keeps scene ids unique and turns alternating between the pair", () => {
    const ids = PAIR_CONVERSATIONS.map((scene) => scene.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const scene of DUO_SCENES) {
      expect(scene.turns.length, scene.id).toBeGreaterThanOrEqual(3);
      scene.turns.forEach((turn, i) => {
        expect(scene.pair).toContain(turn.speaker);
        if (i > 0) expect(turn.speaker, scene.id).not.toBe(scene.turns[i - 1].speaker);
      });
    }
  });

  it("gives every character a wide idle pool without repeated lines", () => {
    for (const id of CHARACTER_ORDER) {
      const idle: VoiceLine[] = [...CHARACTERS[id].lines, ...EXTRA_IDLE_LINES[id]];
      expect(idle.length, id).toBeGreaterThanOrEqual(20);
      const extra = EXTRA_IDLE_LINES[id].map((line) => line.audio);
      expect(new Set(extra).size, id).toBe(extra.length);
    }
  });

  it("backs every line with one clip and one text", () => {
    const textByClip = new Map<string, string>();
    const rows = [
      ...DUO_SCENES.flatMap((scene) => scene.turns),
      ...Object.values(SOLO_LINES).flat()
    ];
    for (const row of rows) {
      expect(CLIPS.has(row.audio), row.audio).toBe(true);
      expect(row.text.hk.length).toBeGreaterThan(0);
      const shown = `${row.text.hk}|${row.text.ja}`;
      expect(textByClip.get(row.audio) ?? shown, row.audio).toBe(shown);
      textByClip.set(row.audio, shown);
    }
  });
});
