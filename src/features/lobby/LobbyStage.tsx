import { useEffect, useRef, useState } from "react";
import { classifyTouchZone } from "../../data/characterReactions";
import { useArcanaStore } from "../../data/store";
import { resolveEffectiveWeather } from "../../data/weather";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS, ROOMS } from "../../packs/manosaba";
import { resolveHarmonyPalette } from "../../packs/themes";
import type { PostureId } from "../../packs/types";
import { RescueDrawer } from "../rescue/RescueDrawer";
import { DialogueBox } from "./DialogueBox";
import { SeasonCanvas } from "./SeasonCanvas";
import { TouchVfxCanvas, type TouchVfxHandle } from "./TouchVfxCanvas";

function formatHudDate(now: Date): string {
  return `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;
}

function formatTimerClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function LobbyStage() {
  const lang = useArcanaStore((s) => s.lang);
  const charId = useArcanaStore((s) => s.charId);
  const roomId = useArcanaStore((s) => s.roomId);
  const themeHarmony = useArcanaStore((s) => s.themeHarmony);
  const posture = useArcanaStore((s) => s.posture);
  const postureSway = useArcanaStore((s) => s.postureSway);
  const touchVfx = useArcanaStore((s) => s.touchVfx);
  const audioEnabled = useArcanaStore((s) => s.audioEnabled);
  const seasonFx = useArcanaStore((s) => s.seasonFx);
  const weatherMode = useArcanaStore((s) => s.weatherMode);
  const weatherManual = useArcanaStore((s) => s.weatherManual);
  const weatherLive = useArcanaStore((s) => s.weatherLive);
  const loadingStage = useArcanaStore((s) => s.loadingStage);
  const filterDur = useArcanaStore((s) => s.filterDur);
  const filterCtx = useArcanaStore((s) => s.filterCtx);
  const rescueOpen = useArcanaStore((s) => s.rescueOpen);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const activeTimer = useArcanaStore((s) => s.activeTimer);

  const openSheet = useArcanaStore((s) => s.openSheet);
  const setRescueOpen = useArcanaStore((s) => s.setRescueOpen);
  const toggleAudio = useArcanaStore((s) => s.toggleAudio);
  const interactWithCharacter = useArcanaStore((s) => s.interactWithCharacter);
  const setPosture = useArcanaStore((s) => s.setPosture);

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const syncNow = () => setNow(new Date());
    const id = window.setInterval(syncNow, 60000);
    document.addEventListener("visibilitychange", syncNow);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", syncNow);
    };
  }, []);

  const t = COPY[lang];
  const char = CHARACTERS[charId];
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];
  const effWeather = resolveEffectiveWeather(weatherMode, weatherManual, weatherLive, now);
  const palette = resolveHarmonyPalette(themeHarmony, roomId, charId, effWeather.condition);

  const [blinking, setBlinking] = useState(false);
  const [backSrc, setBackSrc] = useState<string>(char.postureUrl(posture === "blink" ? "default" : posture));
  const [fadingBack, setFadingBack] = useState(false);
  const [enteringFront, setEnteringFront] = useState(false);
  const [shifting, setShifting] = useState(false);

  const vfxRef = useRef<TouchVfxHandle | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ startX: number; startY: number; moved: boolean } | null>(null);

  const effectivePosture: PostureId = blinking && posture === "default" ? "blink" : posture;
  const frontSrc = char.postureUrl(effectivePosture);
  const prevUrlRef = useRef<string>(frontSrc);
  const prevPostureRef = useRef<PostureId>(effectivePosture);

  useEffect(() => {
    const prevUrl = prevUrlRef.current;
    const prevPosture = prevPostureRef.current;
    prevUrlRef.current = frontSrc;
    prevPostureRef.current = effectivePosture;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isBlinkOnly = effectivePosture === "blink" || prevPosture === "blink";
    if (prevUrl === frontSrc || isBlinkOnly || prefersReduced) return;

    setBackSrc(prevUrl);
    setFadingBack(true);
    setEnteringFront(true);
    if (postureSway) setShifting(true);

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setEnteringFront(false);
        setFadingBack(false);
      });
    });
    const shiftTimer = window.setTimeout(() => setShifting(false), 260);
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(shiftTimer);
    };
  }, [frontSrc, effectivePosture, postureSway]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let outerTimer = 0;
    let innerTimer = 0;
    const loop = () => {
      outerTimer = window.setTimeout(() => {
        if (!document.hidden && !activeSheet && posture === "default") {
          setBlinking(true);
          innerTimer = window.setTimeout(() => {
            setBlinking(false);
            loop();
          }, 130);
        } else {
          loop();
        }
      }, 3900 + Math.random() * 2900);
    };
    loop();
    return () => {
      window.clearTimeout(outerTimer);
      window.clearTimeout(innerTimer);
    };
  }, [activeSheet, posture]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const s = useArcanaStore.getState();
      if (!s.activeSheet && !s.rescueOpen && (s.posture === "default" || s.posture === "guide" || s.posture === "pensive")) {
        const calmTarget: PostureId =
          effWeather.condition === "rain" || effWeather.condition === "storm" || effWeather.condition === "night"
            ? "pensive"
            : "guide";
        setPosture(s.posture === "default" ? calmTarget : "default", 0);
      }
    }, 15500);
    return () => window.clearInterval(timer);
  }, [setPosture, effWeather.condition]);

  const emitBurstAt = (clientX: number, clientY: number, mood: "blush" | "sparkle" | "anger" | "calm") => {
    const stageEl = stageRef.current;
    if (!stageEl || !vfxRef.current) return;
    const sr = stageEl.getBoundingClientRect();
    vfxRef.current.burst(clientX - sr.left, clientY - sr.top, palette.crimsonSin, mood);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragRef.current = { startX: e.clientX, startY: e.clientY, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current) return;
    const dx = Math.abs(e.clientX - dragRef.current.startX);
    const dy = Math.abs(e.clientY - dragRef.current.startY);
    if (dx >= 24 && dx > dy * 1.5) {
      dragRef.current.moved = true;
    }
  };

  const handlePointerCancel = () => {
    dragRef.current = null;
  };

  const handleCharClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isKeyboard = e.detail === 0;
    const clientX = isKeyboard ? rect.left + rect.width * 0.5 : e.clientX;
    const clientY = isKeyboard ? rect.top + rect.height * 0.45 : e.clientY;
    const relY = isKeyboard ? 0.55 : Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const isRub = Boolean(dragRef.current?.moved);
    dragRef.current = null;

    const zone = isKeyboard ? "body" : classifyTouchZone(relY, isRub);
    const mood = interactWithCharacter(zone);
    emitBurstAt(clientX, clientY, mood);
  };

  const handleDialogueAdvance = (clientX: number, clientY: number) => {
    const mood = interactWithCharacter("body");
    emitBurstAt(clientX, clientY, mood);
  };

  const ctxText = filterCtx === "home" ? t.ctxHome : t.ctxAnywhere;
  const charLabel = lang === "hk" ? `與${pickText(char.name, lang)}互動` : `${pickText(char.name, lang)}と話す`;
  const audioLabel = audioEnabled
    ? (lang === "hk" ? "靜音語音與音效" : "音声をミュート")
    : (lang === "hk" ? "開啟語音與音效" : "音声をオンにする");
  const weatherLabel = t.weatherConditions[effWeather.condition];
  const dateBadgeSub = effWeather.tempC !== null ? `${effWeather.tempC}°C` : weatherLabel;

  return (
    <div className="lobby-viewport" ref={stageRef}>
      <div className="stage-bg-wrap" aria-hidden="true">
        <img className="stage-bg" src={room.bg} width={1440} height={720} alt="" />
        <div className={`stage-bg-scrim scrim-${effWeather.condition}`} />
        <img className="stage-ink-bottom" src="/assets/ui/bottom_ink.webp" width={960} height={220} alt="" />
      </div>

      <SeasonCanvas
        enabled={seasonFx}
        paused={activeSheet !== null}
        particleRgb={palette.particleRgb}
        weather={effWeather.condition}
        season={effWeather.season}
      />

      <div className={`character-stage${loadingStage ? " is-loading" : ""}`}>
        <button
          type="button"
          className="character-hit"
          id="characterTapBtn"
          aria-label={charLabel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerCancel={handlePointerCancel}
          onClick={handleCharClick}
        >
          <span
            className={`character-stack${postureSway && shifting ? " is-shifting" : ""}`}
            data-sway={postureSway ? "on" : "off"}
          >
            <img
              className={`character-img character-img-back${fadingBack ? " is-fading" : ""}`}
              src={backSrc}
              width={char.width}
              height={char.height}
              alt=""
              aria-hidden="true"
            />
            <img
              id="characterImg"
              className={`character-img character-img-front${enteringFront ? " is-entering" : ""}`}
              src={frontSrc}
              width={char.width}
              height={char.height}
              fetchPriority="high"
              alt={pickText(char.name, lang)}
            />
          </span>
        </button>
      </div>

      <TouchVfxCanvas ref={vfxRef} style={touchVfx} accentHex={palette.crimsonSin} />

      <main className="hud-layer" id="lobbyMain">
        <button
          type="button"
          className="hud-sq hud-date"
          id="openSeasonBtn"
          aria-label={t.seasonHeading}
          onClick={() => openSheet("season", "dates")}
        >
          <span className="hud-date-num">{formatHudDate(now)}</span>
          <span className="hud-date-season">{dateBadgeSub}</span>
          <span className="hud-corner-dot" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="hud-sq hud-settings-btn"
          id="openSettingsBtn"
          aria-label={t.settingsHeading}
          onClick={() => openSheet("settings")}
        >
          <img
            className="hud-sprite-icon hud-gear-icon"
            src="/assets/ui/menu_btn.webp"
            width={180}
            height={180}
            alt=""
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          className="hud-sq hud-stage-btn"
          id="openStageBtn"
          aria-label={t.stageHeading}
          onClick={() => openSheet("stage")}
        >
          <img
            className="hud-chibi-thumb"
            src={char.chibi}
            width={180}
            height={180}
            alt=""
            aria-hidden="true"
          />
        </button>

        <DialogueBox onAdvance={handleDialogueAdvance} />

        <button
          type="button"
          className="hud-sq hud-capture-btn"
          id="openCaptureBtn"
          aria-label={t.captureHeading}
          onClick={() => openSheet("capture")}
        >
          <span className="hud-plus-glyph" aria-hidden="true">+</span>
        </button>

        <button
          type="button"
          className="hud-sq hud-audio-btn"
          id="toggleAudioBtn"
          aria-pressed={audioEnabled}
          aria-label={audioLabel}
          onClick={toggleAudio}
        >
          <img
            className="hud-sprite-icon"
            src="/assets/ui/voice_btn.webp"
            width={120}
            height={120}
            alt=""
            aria-hidden="true"
          />
          {!audioEnabled && <span className="hud-audio-slash" aria-hidden="true" />}
          <span className="hud-audio-state" aria-hidden="true" />
        </button>

        {activeTimer && !rescueOpen && (
          <button
            type="button"
            className="hud-timer-chip"
            id="activeTimerChip"
            onClick={() => setRescueOpen(true)}
          >
            <span className="hud-timer-glyph" aria-hidden="true">✦</span>
            <span>{formatTimerClock(activeTimer.remainingSec)}</span>
          </button>
        )}

        <button
          type="button"
          className={`hud-rescue-trigger${rescueOpen ? " is-hidden" : ""}`}
          id="openRescueBtn"
          aria-expanded={rescueOpen}
          aria-controls="rescueDrawer"
          onClick={() => setRescueOpen(true)}
        >
          <span className="rescue-trig-meta">{filterDur}m · {ctxText}</span>
          <span className="rescue-trig-main">{t.rescueTrigger}</span>
        </button>

        <RescueDrawer />
      </main>
    </div>
  );
}
