import { describe, expect, it } from "vitest";
import { CHARACTERS } from "../packs/manosaba";
import { STORY_LINES } from "../packs/storyLines";
import {
  classifyTouchZone,
  resolveAmbientLine,
  resolveReaction,
  type ReactionState
} from "./characterReactions";

const emptyState: ReactionState = {
  pokeTimestamps: [],
  lastLineText: "",
  patCount: 0,
  idleTurn: 0
};

describe("character hit-zone classification and reactions", () => {
  it("classifies headpat, face poke, and body zones accurately", () => {
    expect(classifyTouchZone(0.14, false)).toBe("head");
    expect(classifyTouchZone(0.32, true)).toBe("head");
    expect(classifyTouchZone(0.34, false)).toBe("face");
    expect(classifyTouchZone(0.68, false)).toBe("body");
  });

  it("alternates blush and smile on headpats", () => {
    const ch = CHARACTERS.hiro;
    const r1 = resolveReaction(ch, "head", emptyState, "clear", 1000, 14);
    expect(r1.category).toBe("headpat");
    expect(r1.line.posture).toBe("blush");
    expect(r1.sfx).toBe("touch_sparkle");

    const r2 = resolveReaction(ch, "head", r1.nextState, "clear", 2000, 14);
    expect(r2.line.posture).toBe("smile");
    expect(r2.line.text.hk).not.toBe(r1.line.text.hk);
  });

  it("escalates to angry on 3 rapid face pokes and resets after cooldown", () => {
    const ch = CHARACTERS.sherry;
    const p1 = resolveReaction(ch, "face", emptyState, "clear", 1000, 14);
    expect(p1.category).toBe("poke_surprised");
    expect(p1.line.posture).toBe("surprised");

    const p2 = resolveReaction(ch, "face", p1.nextState, "clear", 2200, 14);
    expect(p2.category).toBe("poke_surprised");
    expect(p2.line.posture).toBe("blush");

    const p3 = resolveReaction(ch, "face", p2.nextState, "clear", 3400, 14);
    expect(p3.category).toBe("poke_angry");
    expect(p3.line.posture).toBe("angry");
    expect(p3.sfx).toBe("touch_shock");
    expect(p3.nextState.pokeTimestamps).toHaveLength(0);

    const latePoke = resolveReaction(ch, "face", p1.nextState, "clear", 9500, 14);
    expect(latePoke.category).toBe("poke_surprised");
  });

  it("mixes weather-aware dialogue naturally every fourth body interaction", () => {
    const ch = CHARACTERS.meruru;
    let st = emptyState;
    let seenRain = false;
    for (let i = 0; i < 4; i++) {
      const r = resolveReaction(ch, "body", st, "rain", 1000 + i * 1000, 15);
      st = r.nextState;
      if (r.category === "rain") seenRain = true;
    }
    expect(seenRain).toBe(true);

    const fest = resolveReaction(ch, "body", emptyState, "clear", 1000, 14, "ja", true);
    expect(fest.category).toBe("festival");
  });

  it("adds story lines to the pool for body taps", () => {
    const ch = CHARACTERS.ema;
    const story = STORY_LINES.ema;
    const seen = new Set<string>();
    let st = emptyState;
    for (let i = 0; i < 60; i++) {
      const r = resolveReaction(ch, "body", st, "clear", 1000 + i * 9000, 14, "hk", false, story);
      st = r.nextState;
      if (r.category === "idle") seen.add(r.line.audio);
    }
    expect([...seen].some((audio) => audio.includes("/voice/story/"))).toBe(true);
    expect([...seen].some((audio) => !audio.includes("/voice/story/"))).toBe(true);
  });

  it("speaks unprompted from story, idle and seasonal lines without repeating", () => {
    const ch = CHARACTERS.hiro;
    const story = STORY_LINES.hiro;

    const idle = resolveAmbientLine(ch, emptyState, "clear", 14, "hk", false, story, 0.9, 0);
    expect(idle.category).toBe("idle");
    expect(idle.line.audio).toBe(story[0].audio);

    const again = resolveAmbientLine(ch, idle.nextState, "clear", 14, "hk", false, story, 0.9, 0);
    expect(again.line.text.hk).not.toBe(idle.line.text.hk);

    const rainy = resolveAmbientLine(ch, emptyState, "rain", 14, "ja", false, story, 0.1, 0.5);
    expect(rainy.category).toBe("rain");

    const festive = resolveAmbientLine(ch, emptyState, "rain", 14, "ja", true, story, 0, 0.5);
    expect(festive.category).toBe("festival");
    expect(festive.nextState.lastLineText).toBe(festive.line.text.ja);

    const afterGreeting = resolveAmbientLine(ch, festive.nextState, "clear", 14, "ja", true, story, 0, 0.5);
    expect(afterGreeting.line.text.ja).not.toBe(festive.line.text.ja);
  });

  it("ships a voiced clip path for every story line", () => {
    for (const [id, lines] of Object.entries(STORY_LINES)) {
      expect(lines.length).toBeGreaterThanOrEqual(5);
      for (const line of lines) {
        expect(line.audio.startsWith(`/assets/audio/voice/story/${id}_`)).toBe(true);
        expect(line.text.hk.length).toBeGreaterThan(0);
        expect(line.text.ja.length).toBeGreaterThan(0);
      }
    }
  });
});
