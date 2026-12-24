import { describe, expect, it } from "vitest";
import { CHARACTERS, CHARACTER_ORDER, ROOMS } from "../packs/manosaba";
import { createDefaultPersistedState } from "./defaults";
import {
  filterMatchingTasks,
  isValidHttpUrl,
  parseShareTargetParams,
  pickCurrentTask
} from "./rescue";
import { migratePersistedState, useArcanaStore } from "./store";

describe("spare-time rescue filtering", () => {
  it("filters out home-only tasks when user is anywhere", () => {
    const { tasks } = createDefaultPersistedState();
    const matches = filterMatchingTasks(tasks, 15, "anywhere");
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.every((t) => t.ctx === "anywhere" && t.dur <= 15)).toBe(true);
    expect(matches.some((t) => t.id === "t5")).toBe(false);
  });

  it("supports 10m filter duration cleanly", () => {
    const { tasks } = createDefaultPersistedState();
    const matches = filterMatchingTasks(tasks, 10, "home");
    expect(matches.every((t) => t.dur <= 10)).toBe(true);
    expect(matches.some((t) => t.id === "t5")).toBe(true);
    expect(matches.some((t) => t.id === "t4")).toBe(false);
  });

  it("excludes completed tasks and handles wrap-around card offsets", () => {
    const { tasks } = createDefaultPersistedState();
    const completed = tasks.map((t) => (t.id === "t1" ? { ...t, done: true } : t));
    const matches = filterMatchingTasks(completed, 5, "anywhere");
    expect(matches).toHaveLength(0);
    expect(pickCurrentTask(matches, 0)).toBeNull();

    const home5 = filterMatchingTasks(tasks, 5, "home");
    const wrapped = pickCurrentTask(home5, home5.length + 1);
    expect(wrapped?.index).toBe(1 % home5.length);
  });
});

describe("web share target, URL validation, and v1 migration", () => {
  it("extracts title and url from Android share_target query parameters", () => {
    const parsed = parseShareTargetParams("?share_title=Read+later&share_url=https%3A%2F%2Fexample.com%2Fpost");
    expect(parsed).toEqual({
      title: "Read later",
      url: "https://example.com/post"
    });
  });

  it("extracts embedded URL from share_text when share_url is empty", () => {
    const parsed = parseShareTargetParams("?share_text=Great+note+https%3A%2F%2Fthreads.net%2F%40abc");
    expect(parsed).toEqual({
      title: "Great note",
      url: "https://threads.net/@abc"
    });
  });

  it("validates http and https URLs", () => {
    expect(isValidHttpUrl("")).toBe(true);
    expect(isValidHttpUrl("https://manosaba.com/#character")).toBe(true);
    expect(isValidHttpUrl("javascript:alert(1)")).toBe(false);
  });

  it("migrates v1 persisted snapshots safely with muted audio and sway disabled", () => {
    const legacy = {
      version: 1,
      lang: "ja",
      charId: "ema",
      roomId: "warm_cabin",
      audioEnabled: true,
      goals: [{ id: "g1", title: { hk: "測試", ja: "テスト" }, winsThisMonth: 1 }],
      tasks: [],
      shelf: [],
      moments: []
    };
    const migrated = migratePersistedState(legacy);
    expect(migrated.lang).toBe("ja");
    expect(migrated.charId).toBe("ema");
    expect(migrated.postureSway).toBe(false);
    expect(migrated.audioEnabled).toBe(false);
    expect(migrated.dialogueStyle).toBe("grimoire");
    expect(migrated.touchVfx).toBe("petals");
    expect(migrated.customDates.length).toBeGreaterThan(0);

    const corrupt = migratePersistedState({
      lang: "invalid_lang",
      charId: "unknown_char",
      roomId: "bad_room",
      touchVfx: "laser_beams",
      voiceVolume: 999
    });
    expect(corrupt.lang).toBe("hk");
    expect(corrupt.charId).toBe("hiro");
    expect(corrupt.roomId).toBe("sakura_library");
    expect(corrupt.touchVfx).toBe("petals");
    expect(corrupt.voiceVolume).toBe(100);

    const legacyBalloon = migratePersistedState({ dialogueStyle: "balloon" });
    const legacyDossier = migratePersistedState({ dialogueStyle: "dossier" });
    expect(legacyBalloon.dialogueStyle).toBe("parchment");
    expect(legacyDossier.dialogueStyle).toBe("inkstage");

    const goalTargetCheck = migratePersistedState({
      goals: [
        { id: "g_ok", title: { hk: "有效", ja: "有効" }, winsThisMonth: 2, monthlyTarget: 12.4 },
        { id: "g_hi", title: { hk: "過大", ja: "過大" }, winsThisMonth: 0, monthlyTarget: 99 },
        { id: "g_bad", title: { hk: "無效", ja: "無効" }, winsThisMonth: 0, monthlyTarget: 0 }
      ]
    });
    expect(goalTargetCheck.goals[0].monthlyTarget).toBe(12);
    expect(goalTargetCheck.goals[1].monthlyTarget).toBeUndefined();
    expect(goalTargetCheck.goals[2].monthlyTarget).toBeUndefined();
  });

  it("updates goals and steps inline with safe bilingual fields and target clamping", () => {
    const store = useArcanaStore.getState();
    store.resetDemoData();
    const initialGoal = useArcanaStore.getState().goals[0];
    const initialTask = useArcanaStore.getState().tasks.find((t) => t.goalId === initialGoal.id)!;

    store.updateGoal(initialGoal.id, {
      title: "  精進英文口說  ",
      category: "daily",
      monthlyTarget: 40
    });
    const editedGoal = useArcanaStore.getState().goals.find((g) => g.id === initialGoal.id)!;
    expect(editedGoal.title.hk).toBe("精進英文口說");
    expect(editedGoal.category).toBe("daily");
    expect(editedGoal.monthlyTarget).toBe(31);

    store.updateTask(initialTask.id, {
      title: "  跟讀 2 分鐘短片  ",
      dur: 15,
      ctx: "home",
      kind: "oneoff"
    });
    const editedTask = useArcanaStore.getState().tasks.find((t) => t.id === initialTask.id)!;
    expect(editedTask.title.hk).toBe("跟讀 2 分鐘短片");
    expect(editedTask.dur).toBe(15);
    expect(editedTask.ctx).toBe("home");
    expect(editedTask.kind).toBe("oneoff");

    store.resetDemoData();
  });
});

describe("Manosaba v2 character and room pack integrity", () => {
  it("provides all 13 navigators with official 原罪 titles, 10 postures, and voiced lines", () => {
    expect(CHARACTER_ORDER).toHaveLength(13);
    for (const id of CHARACTER_ORDER) {
      const ch = CHARACTERS[id];
      expect(ch.sin.hk.length).toBeGreaterThan(0);
      expect(ch.sin.ja.length).toBeGreaterThan(0);
      expect(ch.lines).toHaveLength(6);
      expect(ch.avatar).toBe(`/assets/chars/${id}_avatar.webp`);
      expect(ch.chibi).toBe(`/assets/chars/${id}_chibi.webp`);
      for (const posture of [
        "default",
        "blink",
        "smile",
        "thinking",
        "greet",
        "guide",
        "blush",
        "angry",
        "surprised",
        "pensive"
      ] as const) {
        expect(ch.postureUrl(posture)).toBe(`/assets/chars/${id}_${posture}.webp`);
      }
      for (const line of ch.lines) {
        expect(line.audio.startsWith("/assets/audio/voice/")).toBe(true);
        expect(line.audio.endsWith(".ogg")).toBe(true);
      }
      for (const pool of Object.values(ch.reactionLines)) {
        expect(pool.length).toBeGreaterThan(0);
        for (const line of pool) {
          expect(line.audio.startsWith("/assets/audio/voice/")).toBe(true);
          expect(line.audio.endsWith(".ogg")).toBe(true);
        }
      }
    }
    expect(ROOMS).toHaveLength(4);
  });
});
