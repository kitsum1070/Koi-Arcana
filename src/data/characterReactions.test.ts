import { describe, expect, it } from "vitest";
import { CHARACTERS } from "../packs/manosaba";
import {
  classifyTouchZone,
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
});
