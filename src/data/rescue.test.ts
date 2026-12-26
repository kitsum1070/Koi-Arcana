import { describe, expect, it, vi } from "vitest";
import { soundEngine } from "../audio/soundEngine";
import { CANONICAL_DUO_CONVERSATIONS, getConversationsForPair } from "../packs/duoDialogues";
import { COPY, pickText } from "../packs/i18n";
import { BGM_TRACKS, CHARACTERS, CHARACTER_ORDER, ROOMS, resolveBgmTrackId, resolveBgmUrl, resolveRoomBackground, resolveRoomBgm } from "../packs/manosaba";
import { CHARACTER_STATURE } from "../packs/stature";
import { CHARACTER_NAME_COLORS, resolveHarmonyPalette, splitManosabaName } from "../packs/themes";
import { createDefaultPersistedState, hasExampleData } from "./defaults";
import { FESTIVAL_DEFS } from "./festivals";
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

  it("migrates v1 persisted snapshots safely while preserving audio preference and defaulting sway off", () => {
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
    expect(migrated.audioEnabled).toBe(true);
    expect(migrated.dialogueStyle).toBe("grimoire");
    expect(migrated.touchVfx).toBe("petals");
    expect(migrated.customDates.length).toBeGreaterThan(0);

    const corrupt = migratePersistedState({
      lang: "invalid_lang",
      charId: "unknown_char",
      roomId: "bad_room",
      touchVfx: "laser_beams",
      voiceVolume: 999,
      audioEnabled: "yes" as unknown
    });
    expect(corrupt.lang).toBe("hk");
    expect(corrupt.charId).toBe("hiro");
    expect(corrupt.roomId).toBe("sakura_library");
    expect(corrupt.touchVfx).toBe("petals");
    expect(corrupt.voiceVolume).toBe(100);
    expect(corrupt.audioEnabled).toBe(false);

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
    expect(ROOMS).toHaveLength(15);
    for (const room of ROOMS) {
      expect(room.bg).toBe(`/assets/bgs/${room.id}.webp`);
      expect(migratePersistedState({ roomId: room.id }).roomId).toBe(room.id);
      expect(resolveRoomBackground(room, false)).toBe(room.bg);
      expect(resolveRoomBackground(room, true)).toBe(room.nightBg ? `/assets/bgs/${room.id}_night.webp` : room.bg);
      expect(room.name.hk.length).toBeGreaterThan(0);
      expect(room.name.ja.length).toBeGreaterThan(0);
    }
  });

  it("provides voiced canonical and fallback duo conversations for all 78 character pairs", () => {
    expect(CANONICAL_DUO_CONVERSATIONS.length).toBeGreaterThanOrEqual(30);
    let pairCount = 0;
    for (let i = 0; i < CHARACTER_ORDER.length; i += 1) {
      for (let j = i + 1; j < CHARACTER_ORDER.length; j += 1) {
        const a = CHARACTER_ORDER[i];
        const b = CHARACTER_ORDER[j];
        const convs = getConversationsForPair(a, b);
        expect(convs.length).toBeGreaterThan(0);
        for (const conv of convs) {
          expect(conv.turns.length).toBeGreaterThanOrEqual(3);
          for (let tIdx = 0; tIdx < conv.turns.length; tIdx += 1) {
            const turn = conv.turns[tIdx];
            expect([a, b]).toContain(turn.speaker);
            expect(turn.audio.startsWith("/assets/audio/voice/")).toBe(true);
            expect(turn.audio.endsWith(".ogg")).toBe(true);
            expect(turn.text.hk.length).toBeGreaterThan(0);
            expect(turn.text.ja.length).toBeGreaterThan(0);
            if (tIdx > 0) {
              expect(turn.speaker).not.toBe(conv.turns[tIdx - 1].speaker);
            }
          }
        }
        pairCount += 1;
      }
    }
    expect(pairCount).toBe(78);
  });

  it("clamps character scale, handles random modes, and alternates duo dialogue speakers", () => {
    const migrated = migratePersistedState({
      activeChars: ["sherry", "sherry", "margo", "ema"],
      randomCharacter: true,
      randomRoom: true,
      characterScale: 240,
      roomId: "rainbow_meadow"
    });
    expect(migrated.activeChars).toEqual(["sherry", "margo"]);
    expect(migrated.charId).toBe("sherry");
    expect(migrated.randomCharacter).toBe(true);
    expect(migrated.randomRoom).toBe(true);
    expect(migrated.characterScale).toBe(130);
    expect(migrated.roomId).toBe("rainbow_meadow");

    const lowScale = migratePersistedState({ characterScale: 10 });
    expect(lowScale.characterScale).toBe(70);
    expect(lowScale.characterFraming).toBe("full");
    expect(migratePersistedState({ characterFraming: "height" }).characterFraming).toBe("height");
    expect(migratePersistedState({ characterFraming: "tall" }).characterFraming).toBe("full");

    const store = useArcanaStore.getState();
    store.resetDemoData();

    store.setCharacterScale(145);
    expect(useArcanaStore.getState().characterScale).toBe(130);
    store.setCharacterScale(80);
    expect(useArcanaStore.getState().characterScale).toBe(80);
    store.setCharacterFraming("height");
    expect(useArcanaStore.getState().characterFraming).toBe("height");
    expect(Object.keys(CHARACTER_STATURE).sort()).toEqual([...CHARACTER_ORDER].sort());
    expect(CHARACTER_STATURE.hanna).toBeLessThan(CHARACTER_STATURE.ema);
    expect(CHARACTER_STATURE.leia).toBeGreaterThan(CHARACTER_STATURE.ema);

    store.rollRandomRoom();
    expect(useArcanaStore.getState().randomRoom).toBe(true);
    store.selectRoom("atelier_studio");
    expect(useArcanaStore.getState().roomId).toBe("atelier_studio");
    expect(useArcanaStore.getState().randomRoom).toBe(false);

    store.rollRandomCharacter();
    expect(useArcanaStore.getState().randomCharacter).toBe(true);

    store.setStageCharCount(1);
    store.selectCharacter("sherry");
    expect(useArcanaStore.getState().activeChars).toEqual(["sherry"]);
    expect(useArcanaStore.getState().randomCharacter).toBe(false);

    store.setStageCharCount(2);
    expect(useArcanaStore.getState().activeChars).toEqual(["sherry", "margo"]);
    const firstSpeaker = useArcanaStore.getState().activeSpeakerId;
    expect(["sherry", "margo"]).toContain(firstSpeaker);
    store.advanceDuoDialogue();
    expect(useArcanaStore.getState().activeSpeakerId).toBe(firstSpeaker === "sherry" ? "margo" : "sherry");

    store.selectCharacter("ema");
    expect(useArcanaStore.getState().activeChars).toEqual(["sherry", "ema"]);
    expect(["sherry", "ema"]).toContain(useArcanaStore.getState().activeSpeakerId);

    store.setStageCharCount(1);
    expect(useArcanaStore.getState().activeChars).toHaveLength(1);
    store.resetDemoData();
  });

  it("validates and switches duo front-layer mode", () => {
    expect(migratePersistedState({ duoFrontMode: "slot0" }).duoFrontMode).toBe("slot0");
    expect(migratePersistedState({ duoFrontMode: "slot1" }).duoFrontMode).toBe("slot1");
    expect(migratePersistedState({ duoFrontMode: "speaker" }).duoFrontMode).toBe("speaker");
    expect(migratePersistedState({ duoFrontMode: "invalid" as unknown }).duoFrontMode).toBe("speaker");

    const store = useArcanaStore.getState();
    store.resetDemoData();
    expect(useArcanaStore.getState().duoFrontMode).toBe("speaker");

    store.setDuoFrontMode("slot1");
    expect(useArcanaStore.getState().duoFrontMode).toBe("slot1");

    store.setDuoFrontMode("slot0");
    expect(useArcanaStore.getState().duoFrontMode).toBe("slot0");

    store.setDuoFrontMode("speaker");
    expect(useArcanaStore.getState().duoFrontMode).toBe("speaker");

    store.resetDemoData();
  });

  it("auto-plays continuous alternating duo turns and stops cleanly at end or on headpat", () => {
    vi.useFakeTimers();
    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    try {
      const store = useArcanaStore.getState();
      store.resetDemoData();
      store.openSheet("stage");
      store.selectCharacter("sherry");
      store.setStageCharCount(2);
      expect(useArcanaStore.getState().pendingDuoStart).toBe(true);
      expect(useArcanaStore.getState().duoAutoPlaying).toBe(false);

      store.closeSheets();
      expect(useArcanaStore.getState().activeChars).toEqual(["sherry", "margo"]);
      expect(useArcanaStore.getState().activeSpeakerId).toBe("sherry");
      expect(useArcanaStore.getState().duoAutoPlaying).toBe(true);

      vi.advanceTimersByTime(2500);
      expect(useArcanaStore.getState().duoTurnIdx).toBe(1);
      expect(useArcanaStore.getState().activeSpeakerId).toBe("margo");

      vi.advanceTimersByTime(4000);
      expect(useArcanaStore.getState().duoTurnIdx).toBe(2);
      expect(useArcanaStore.getState().activeSpeakerId).toBe("sherry");

      vi.advanceTimersByTime(2600);
      expect(useArcanaStore.getState().duoTurnIdx).toBe(3);
      expect(useArcanaStore.getState().activeSpeakerId).toBe("margo");
      expect(useArcanaStore.getState().duoAutoPlaying).toBe(false);

      vi.advanceTimersByTime(10000);
      expect(useArcanaStore.getState().duoTurnIdx).toBe(3);

      // Torso tap starts the next continuous exchange; head tap stops auto-play for a solo reaction.
      store.interactWithCharacter("body", "sherry");
      expect(useArcanaStore.getState().duoTurnIdx).toBe(0);
      expect(useArcanaStore.getState().duoAutoPlaying).toBe(true);

      store.interactWithCharacter("head", "margo");
      expect(useArcanaStore.getState().duoAutoPlaying).toBe(false);
      expect(useArcanaStore.getState().activeSpeakerId).toBe("margo");

      store.resetDemoData();
    } finally {
      random.mockRestore();
      vi.useRealTimers();
    }
  });

  it("lets a long voiced turn finish before the next one starts", () => {
    vi.useFakeTimers();
    const random = vi.spyOn(Math, "random").mockReturnValue(0);
    const playVoice = vi.spyOn(soundEngine, "playVoice").mockImplementation(() => {});
    const remaining = vi.spyOn(soundEngine, "voiceRemainingMs").mockReturnValue(6000);
    const store = useArcanaStore.getState();
    try {
      store.resetDemoData();
      store.setAudioEnabled(true);
      store.selectCharacter("sherry");
      store.setStageCharCount(2);
      expect(useArcanaStore.getState().duoAutoPlaying).toBe(true);

      vi.advanceTimersByTime(12000);
      expect(useArcanaStore.getState().duoTurnIdx).toBe(0);

      vi.advanceTimersByTime(2600);
      expect(useArcanaStore.getState().duoTurnIdx).toBe(1);
    } finally {
      store.resetDemoData();
      remaining.mockRestore();
      playVoice.mockRestore();
      random.mockRestore();
      vi.useRealTimers();
    }
  });

  it("supports unselecting duo slots cleanly without breaking duo selection mode", () => {
    const store = useArcanaStore.getState();
    store.resetDemoData();
    store.openSheet("stage");
    store.selectCharacter("sherry");
    store.setStageCharCount(2);
    expect(useArcanaStore.getState().stageDuoMode).toBe(true);
    expect(useArcanaStore.getState().activeChars).toEqual(["sherry", "margo"]);

    // Unselect slot 0 via clicking selected character -> leaves margo and empty slot 2.
    store.selectCharacter("sherry");
    expect(useArcanaStore.getState().stageDuoMode).toBe(true);
    expect(useArcanaStore.getState().activeChars).toEqual(["margo"]);
    expect(useArcanaStore.getState().pendingDuoStart).toBe(false);

    // Pick ema -> fills slot 2 cleanly, dossier focuses newly chosen ema while sheet is open.
    store.selectCharacter("ema");
    expect(useArcanaStore.getState().activeChars).toEqual(["margo", "ema"]);
    expect(useArcanaStore.getState().activeSpeakerId).toBe("ema");
    expect(useArcanaStore.getState().pendingDuoStart).toBe(true);

    // Replace slot 2 cleanly while preserving slot 1.
    store.selectCharacter("hiro");
    expect(useArcanaStore.getState().activeChars).toEqual(["margo", "hiro"]);

    // Unselect slot 1 via explicit remove button action, then close sheet -> exits duo mode cleanly.
    store.unselectStageCharacter("hiro");
    expect(useArcanaStore.getState().activeChars).toEqual(["margo"]);
    expect(useArcanaStore.getState().stageDuoMode).toBe(true);
    store.closeSheets();
    expect(useArcanaStore.getState().stageDuoMode).toBe(false);

    store.resetDemoData();
  });

  it("configures BGM tracks, room mapping, migration, and volume clamping", () => {
    expect(BGM_TRACKS).toHaveLength(6);
    for (const track of BGM_TRACKS) {
      expect(track.url).toBe(`/assets/audio/bgm/${track.id}.ogg`);
      expect(track.name.hk.length).toBeGreaterThan(0);
      expect(track.name.ja.length).toBeGreaterThan(0);
    }
    for (const room of ROOMS) {
      const id = resolveRoomBgm(room.id);
      expect(BGM_TRACKS.some((t) => t.id === id)).toBe(true);
      expect(resolveBgmUrl("auto", room.id)).toBe(`/assets/audio/bgm/${id}.ogg`);
    }
    expect(resolveBgmUrl("quiet_piano", "sakura_library")).toBe("/assets/audio/bgm/quiet_piano.ogg");
    expect(resolveBgmTrackId("random", "sakura_library", "moonlit_harp")).toBe("moonlit_harp");
    expect(resolveBgmUrl("random", "sakura_library", "moonlit_harp")).toBe("/assets/audio/bgm/moonlit_harp.ogg");

    const migrated = migratePersistedState({ bgmEnabled: false, bgmVolume: 180, bgmTrack: "moonlit_harp" });
    expect(migrated.bgmEnabled).toBe(false);
    expect(migrated.bgmVolume).toBe(100);
    expect(migrated.bgmTrack).toBe("moonlit_harp");
    expect(migratePersistedState({ bgmTrack: "random" }).bgmTrack).toBe("random");

    const invalid = migratePersistedState({ bgmVolume: -12, bgmTrack: "invalid" as unknown });
    expect(invalid.bgmVolume).toBe(0);
    expect(invalid.bgmTrack).toBe("auto");

    const store = useArcanaStore.getState();
    store.resetDemoData();
    store.setBgmVolume(48);
    store.setBgmTrack("starlit_guitar");
    store.setBgmEnabled(false);
    expect(useArcanaStore.getState().bgmVolume).toBe(48);
    expect(useArcanaStore.getState().bgmTrack).toBe("starlit_guitar");
    expect(useArcanaStore.getState().bgmEnabled).toBe(false);

    store.setBgmTrack("random");
    const firstRandom = useArcanaStore.getState().randomBgmTrackId;
    expect(useArcanaStore.getState().bgmTrack).toBe("random");
    expect(BGM_TRACKS.some((t) => t.id === firstRandom)).toBe(true);
    expect(firstRandom).not.toBe("starlit_guitar");

    store.setBgmTrack("random");
    const secondRandom = useArcanaStore.getState().randomBgmTrackId;
    expect(BGM_TRACKS.some((t) => t.id === secondRandom)).toBe(true);
    expect(secondRandom).not.toBe(firstRandom);

    store.resetDemoData();
  });

  it("splits Manosaba names and assigns bespoke palettes and signature colours to all 13 characters", () => {
    expect(splitManosabaName("沢渡ココ", "ココ")).toEqual({ initial: "沢", rest: "渡 ココ" });
    expect(splitManosabaName("二階堂希羅", "希羅")).toEqual({ initial: "二", rest: "階堂 希羅" });
    expect(splitManosabaName("橘雪莉", "雪莉")).toEqual({ initial: "橘", rest: "雪莉" });

    for (const id of CHARACTER_ORDER) {
      expect(CHARACTER_NAME_COLORS[id].onDark).toMatch(/^#[0-9a-f]{6}$/i);
      expect(CHARACTER_NAME_COLORS[id].onLight).toMatch(/^#[0-9a-f]{6}$/i);
      const pal = resolveHarmonyPalette("auto_character", "sakura_library", id, "clear");
      expect(pal.crimsonSin.toLowerCase()).toBe(CHARACTER_NAME_COLORS[id].onDark.toLowerCase());
    }

    expect(CHARACTER_NAME_COLORS.hiro.onDark).toBe("#f45f6f");
    expect(CHARACTER_NAME_COLORS.leia.onDark).toBe("#ebcb7a");
    expect(CHARACTER_NAME_COLORS.sherry.onDark).toBe("#76c2f5");
    expect(CHARACTER_NAME_COLORS.margo.onDark).toBe("#c69cf2");
    expect(CHARACTER_NAME_COLORS.hanna.onDark).toBe("#88d48c");
    expect(CHARACTER_NAME_COLORS.coco.onDark).toBe("#f59c5b");
    expect(CHARACTER_NAME_COLORS.hiro.onDark).not.toBe(CHARACTER_NAME_COLORS.leia.onDark);
  });

  it("persists all configurable settings across migration, store writes, and backup imports", () => {
    const fullConfig = {
      ...createDefaultPersistedState(),
      lang: "ja" as const,
      charId: "ema" as const,
      activeChars: ["ema", "hiro"] as ["ema", "hiro"],
      duoFrontMode: "slot1" as const,
      randomCharacter: true,
      randomRoom: true,
      characterScale: 115,
      characterFraming: "height" as const,
      roomId: "atelier_studio" as const,
      audioEnabled: true,
      voiceVolume: 64,
      bgmEnabled: false,
      bgmVolume: 22,
      bgmTrack: "quiet_piano" as const,
      seasonFx: false,
      postureSway: true,
      touchVfx: "arcane_seal" as const,
      touchSfx: false,
      idleSpeech: false,
      festiveDecor: false,
      dialogueStyle: "parchment" as const,
      themeHarmony: "festival_gold" as const,
      weatherMode: "live" as const,
      weatherManual: "rain" as const,
      weatherLive: {
        city: "Tokyo",
        tempC: 18,
        condition: "cloudy" as const,
        fetchedAt: Date.now()
      },
      filterDur: 30 as const,
      filterCtx: "home" as const
    };

    const migrated = migratePersistedState(fullConfig);
    expect(migrated.lang).toBe("ja");
    expect(migrated.charId).toBe("ema");
    expect(migrated.activeChars).toEqual(["ema", "hiro"]);
    expect(migrated.duoFrontMode).toBe("slot1");
    expect(migrated.randomCharacter).toBe(true);
    expect(migrated.randomRoom).toBe(true);
    expect(migrated.characterScale).toBe(115);
    expect(migrated.characterFraming).toBe("height");
    expect(migrated.roomId).toBe("atelier_studio");
    expect(migrated.audioEnabled).toBe(true);
    expect(migrated.voiceVolume).toBe(64);
    expect(migrated.bgmEnabled).toBe(false);
    expect(migrated.bgmVolume).toBe(22);
    expect(migrated.bgmTrack).toBe("quiet_piano");
    expect(migrated.seasonFx).toBe(false);
    expect(migrated.postureSway).toBe(true);
    expect(migrated.touchVfx).toBe("arcane_seal");
    expect(migrated.touchSfx).toBe(false);
    expect(migrated.idleSpeech).toBe(false);
    expect(migrated.festiveDecor).toBe(false);
    expect(migrated.dialogueStyle).toBe("parchment");
    expect(migrated.themeHarmony).toBe("festival_gold");
    expect(migrated.weatherMode).toBe("live");
    expect(migrated.weatherManual).toBe("rain");
    expect(migrated.weatherLive).toEqual(fullConfig.weatherLive);
    expect(migrated.filterDur).toBe(30);
    expect(migrated.filterCtx).toBe("home");

    const storageMap = new Map<string, string>();
    const prevWindow = (globalThis as { window?: unknown }).window;
    const prevDocument = (globalThis as { document?: unknown }).document;
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      writable: true,
      value: {
        localStorage: {
          getItem: (k: string) => storageMap.get(k) ?? null,
          setItem: (k: string, v: string) => {
            storageMap.set(k, v);
          },
          removeItem: (k: string) => {
            storageMap.delete(k);
          }
        }
      }
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      writable: true,
      value: { hidden: false }
    });

    try {
      const store = useArcanaStore.getState();
      store.resetDemoData();
      store.setAudioEnabled(true);
      expect(useArcanaStore.getState().audioEnabled).toBe(true);

      const savedRaw = storageMap.get("koi_arcana_state_v2");
      expect(savedRaw).toBeTruthy();
      expect(migratePersistedState(JSON.parse(savedRaw!)).audioEnabled).toBe(true);

      store.toggleAudio();
      expect(useArcanaStore.getState().audioEnabled).toBe(false);
      expect(migratePersistedState(JSON.parse(storageMap.get("koi_arcana_state_v2")!)).audioEnabled).toBe(false);

      // Importing a minimal backup without dialogueHistory restores audioEnabled: true cleanly.
      const backupNoHistory: Record<string, unknown> = {
        ...createDefaultPersistedState(),
        audioEnabled: true
      };
      delete backupNoHistory.dialogueHistory;
      expect(store.importBackupJson(JSON.stringify(backupNoHistory))).toBe(true);
      expect(useArcanaStore.getState().audioEnabled).toBe(true);
      expect(useArcanaStore.getState().dialogueHistory.length).toBeGreaterThan(0);

      // Importing a backup with audioEnabled: false overrides current true state.
      const backupMuted: Record<string, unknown> = {
        ...createDefaultPersistedState(),
        audioEnabled: false
      };
      delete backupMuted.dialogueHistory;
      expect(store.importBackupJson(JSON.stringify(backupMuted))).toBe(true);
      expect(useArcanaStore.getState().audioEnabled).toBe(false);
      expect(useArcanaStore.getState().dialogueHistory.length).toBeGreaterThan(0);

      store.resetDemoData();
    } finally {
      Object.defineProperty(globalThis, "window", {
        configurable: true,
        writable: true,
        value: prevWindow
      });
      Object.defineProperty(globalThis, "document", {
        configurable: true,
        writable: true,
        value: prevDocument
      });
    }
  });

  it("retries blocked BGM playback on first user gesture unless paused before gesture", async () => {
    const listeners = new Map<string, Set<() => void>>();
    const playCalls: number[] = [];
    let rejectNext = true;

    class MockAudio {
      src: string;
      loop = false;
      preload = "";
      volume = 1;
      paused = true;
      constructor(src: string) {
        this.src = src;
      }
      play() {
        playCalls.push(Date.now());
        if (rejectNext) {
          rejectNext = false;
          this.paused = true;
          return Promise.reject(new Error("NotAllowedError"));
        }
        this.paused = false;
        return Promise.resolve();
      }
      pause() {
        this.paused = true;
      }
    }

    const prevWindow = (globalThis as { window?: unknown }).window;
    const prevDocument = (globalThis as { document?: unknown }).document;
    const prevAudio = (globalThis as { Audio?: unknown }).Audio;

    Object.defineProperty(globalThis, "window", {
      configurable: true,
      writable: true,
      value: {
        addEventListener: (type: string, fn: () => void) => {
          let set = listeners.get(type);
          if (!set) {
            set = new Set();
            listeners.set(type, set);
          }
          set.add(fn);
        },
        removeEventListener: (type: string, fn: () => void) => {
          listeners.get(type)?.delete(fn);
        }
      }
    });
    Object.defineProperty(globalThis, "document", {
      configurable: true,
      writable: true,
      value: { hidden: false }
    });
    Object.defineProperty(globalThis, "Audio", {
      configurable: true,
      writable: true,
      value: MockAudio
    });

    const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

    try {
      // Blocked initial play arms gesture listeners and retries on click.
      soundEngine.syncBgm("/assets/audio/bgm/manor_box.ogg", true, 35);
      await flush();
      expect(playCalls).toHaveLength(1);
      expect(listeners.get("click")?.size ?? 0).toBe(1);

      for (const fn of [...(listeners.get("click") ?? [])]) fn();
      await flush();
      expect(playCalls).toHaveLength(2);
      expect(listeners.get("click")?.size ?? 0).toBe(0);

      // Pause before gesture cancels any queued retry so muting never causes a blip.
      soundEngine.pauseBgm();
      rejectNext = true;
      soundEngine.syncBgm("/assets/audio/bgm/sunny_parlour.ogg", true, 35);
      await flush();
      expect(playCalls).toHaveLength(3);
      expect(listeners.get("click")?.size ?? 0).toBe(1);

      soundEngine.syncBgm("/assets/audio/bgm/sunny_parlour.ogg", false, 35);
      expect(listeners.get("click")?.size ?? 0).toBe(0);
      for (const fn of [...(listeners.get("click") ?? [])]) fn();
      await flush();
      expect(playCalls).toHaveLength(3);
    } finally {
      soundEngine.pauseBgm();
      Object.defineProperty(globalThis, "window", {
        configurable: true,
        writable: true,
        value: prevWindow
      });
      Object.defineProperty(globalThis, "document", {
        configurable: true,
        writable: true,
        value: prevDocument
      });
      Object.defineProperty(globalThis, "Audio", {
        configurable: true,
        writable: true,
        value: prevAudio
      });
    }
  });

  it("clears example data cleanly, preserves user items and preferences, and supports undo", () => {
    const store = useArcanaStore.getState();
    store.resetDemoData();
    store.setLang("ja");
    store.selectRoom("atelier_studio");
    store.setAudioEnabled(true);

    // Fresh demo state reports example data present and clears all collections plus demo timer.
    expect(hasExampleData(useArcanaStore.getState())).toBe(true);
    store.startFocusTimer("t1");
    expect(useArcanaStore.getState().activeTimer?.taskId).toBe("t1");

    store.clearDemoData();
    const cleared = useArcanaStore.getState();
    expect(cleared.goals).toHaveLength(0);
    expect(cleared.tasks).toHaveLength(0);
    expect(cleared.shelf).toHaveLength(0);
    expect(cleared.moments).toHaveLength(0);
    expect(cleared.customDates).toHaveLength(0);
    expect(cleared.activeTimer).toBeNull();
    expect(cleared.cardOffset).toBe(0);
    expect(cleared.lang).toBe("ja");
    expect(cleared.roomId).toBe("atelier_studio");
    expect(cleared.audioEnabled).toBe(true);
    expect(hasExampleData(cleared)).toBe(false);

    // Undo restores all cleared example data and the demo timer.
    store.runUndo();
    const undone = useArcanaStore.getState();
    expect(undone.goals.length).toBeGreaterThan(0);
    expect(undone.tasks.length).toBeGreaterThan(0);
    expect(undone.shelf.length).toBeGreaterThan(0);
    expect(undone.moments.length).toBeGreaterThan(0);
    expect(undone.customDates.length).toBeGreaterThan(0);
    expect(undone.activeTimer?.taskId).toBe("t1");
    expect(hasExampleData(undone)).toBe(true);

    // Clear again and verify empty arrays survive export + migration without restoring defaults.
    store.clearDemoData();
    const reloaded = migratePersistedState(JSON.parse(store.exportBackupJson()));
    expect(reloaded.goals).toHaveLength(0);
    expect(reloaded.tasks).toHaveLength(0);
    expect(reloaded.shelf).toHaveLength(0);
    expect(reloaded.moments).toHaveLength(0);
    expect(reloaded.customDates).toHaveLength(0);
    expect(hasExampleData(reloaded)).toBe(false);

    // Restore demo data via reset for mixed-data check.
    store.resetDemoData();

    // Mixed user and example data: keep user items, unlink demo goal refs, remove demo-shelf task.
    store.sendShelfToNow("s2");
    const userGoalId = "u_goal_1";
    const userTaskOnDemoGoalId = "u_task_demo_goal";
    const userTaskOnUserGoalId = "u_task_user_goal";
    const userShelfId = "u_shelf_1";
    const userDateId = "u_date_1";
    useArcanaStore.setState((s) => ({
      goals: [
        ...s.goals,
        { id: userGoalId, title: { hk: "自訂目標", ja: "自作目標" }, winsThisMonth: 1, category: "longterm" }
      ],
      tasks: [
        ...s.tasks,
        {
          id: userTaskOnDemoGoalId,
          title: { hk: "連向示範目標", ja: "サンプル目標に紐づく" },
          dur: 10,
          ctx: "anywhere",
          kind: "oneoff",
          goalId: "g_english",
          done: false
        },
        {
          id: userTaskOnUserGoalId,
          title: { hk: "連向自訂目標", ja: "自作目標に紐づく" },
          dur: 15,
          ctx: "home",
          kind: "oneoff",
          goalId: userGoalId,
          done: false
        }
      ],
      shelf: [
        ...s.shelf,
        {
          id: userShelfId,
          kind: "shortcut",
          title: { hk: "自訂捷徑", ja: "自作リンク" },
          note: "example.com",
          url: "https://example.com"
        }
      ],
      customDates: [
        ...s.customDates,
        { id: userDateId, label: { hk: "自訂日子", ja: "大切な日" }, date: "06/15" }
      ]
    }));
    store.startFocusTimer(userTaskOnUserGoalId);

    store.clearDemoData();
    const mixed = useArcanaStore.getState();
    expect(mixed.goals.map((g) => g.id)).toEqual([userGoalId]);
    expect(mixed.tasks.map((t) => t.id).sort()).toEqual([userTaskOnDemoGoalId, userTaskOnUserGoalId].sort());
    expect(mixed.tasks.find((t) => t.id === userTaskOnDemoGoalId)?.goalId).toBeNull();
    expect(mixed.tasks.find((t) => t.id === userTaskOnUserGoalId)?.goalId).toBe(userGoalId);
    expect(mixed.shelf.map((s) => s.id)).toEqual([userShelfId]);
    expect(mixed.moments).toHaveLength(0);
    expect(mixed.customDates.map((d) => d.id)).toEqual([userDateId]);
    expect(mixed.activeTimer?.taskId).toBe(userTaskOnUserGoalId);
    expect(hasExampleData(mixed)).toBe(false);

    store.resetDemoData();
  });

  it("supports English UI with clean fallbacks for untranslated character names and lines", () => {
    expect(migratePersistedState({ lang: "en" }).lang).toBe("en");
    expect(COPY.en.htmlLang).toBe("en");
    expect(COPY.en.langName).toBe("English");
    expect(COPY.en.stageHeading.length).toBeGreaterThan(0);
    expect(COPY.en.settingsHeading.length).toBeGreaterThan(0);
    expect(COPY.en.clearDemoBtn.length).toBeGreaterThan(0);

    for (const room of ROOMS) {
      expect(pickText(room.name, "en")).toBe(room.name.en);
    }
    for (const track of BGM_TRACKS) {
      expect(pickText(track.name, "en")).toBe(track.name.en);
    }
    for (const def of FESTIVAL_DEFS) {
      expect(pickText(def.name, "en")).toBe(def.name.en);
      expect(pickText(def.note, "en")).toBe(def.note.en);
      expect(pickText(def.greeting, "en")).toBe(def.greeting.en);
      expect(pickText(def.step, "en")).toBe(def.step.en);
      expect(pickText(def.seal, "en")).toBe(def.seal.hk);
    }
    const defaults = createDefaultPersistedState();
    expect(pickText(defaults.goals[0].title, "en")).toBe(defaults.goals[0].title.en);
    expect(pickText(CHARACTERS.hiro.name, "en")).toBe(CHARACTERS.hiro.name.hk);
    expect(pickText(CHARACTERS.hiro.lines[0].text, "en")).toBe(CHARACTERS.hiro.lines[0].text.hk);

    const store = useArcanaStore.getState();
    store.resetDemoData();
    store.setLang("en");
    expect(useArcanaStore.getState().lang).toBe("en");
    store.interactWithCharacter("body");
    store.setStageCharCount(2);
    store.advanceDuoDialogue();
    expect(useArcanaStore.getState().activeChars).toHaveLength(2);

    store.setLang("hk");
    store.resetDemoData();
  });
});
