import { type CSSProperties, useEffect, useRef, useState } from "react";
import { classifyTouchZone } from "../../data/characterReactions";
import { useArcanaStore } from "../../data/store";
import { resolveEffectiveWeather } from "../../data/weather";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS, ROOMS, resolveRoomBackground } from "../../packs/manosaba";
import { CHARACTER_STATURE } from "../../packs/stature";
import { resolveHarmonyPalette } from "../../packs/themes";
import type { CharacterId, LangCode, PostureId } from "../../packs/types";
import { RescueDrawer } from "../rescue/RescueDrawer";
import { DialogueBox } from "./DialogueBox";
import { SeasonCanvas } from "./SeasonCanvas";
import { approachingFestival, resolveTodayFestival } from "../../data/festivals";
import { FestivalTitleCard } from "./FestivalTitleCard";
import { FestiveGarland } from "./FestiveGarland";
import { useIdleSpeech } from "./useIdleSpeech";
import { TouchVfxCanvas, type TouchVfxHandle } from "./TouchVfxCanvas";

function formatHudDate(now: Date): string {
  return `${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")}`;
}

function formatTimerClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface StageActorProps {
  charId: CharacterId;
  slotIndex: 0 | 1;
  isDuo: boolean;
  isFront: boolean;
  posture: PostureId;
  blinking: boolean;
  postureSway: boolean;
  lang: LangCode;
  onInteract: (zone: ReturnType<typeof classifyTouchZone>, charId: CharacterId, clientX: number, clientY: number) => void;
  onTrail: (clientX: number, clientY: number) => void;
}

function StageActor({
  charId,
  slotIndex,
  isDuo,
  isFront,
  posture,
  blinking,
  postureSway,
  lang,
  onInteract,
  onTrail
}: StageActorProps) {
  const char = CHARACTERS[charId];
  const effectivePosture: PostureId = blinking && posture === "default" ? "blink" : posture;
  const frontSrc = char.postureUrl(effectivePosture);

  const [backSrc, setBackSrc] = useState<string>(frontSrc);
  const [fadingBack, setFadingBack] = useState(false);
  const [enteringFront, setEnteringFront] = useState(false);
  const [shifting, setShifting] = useState(false);

  const prevUrlRef = useRef<string>(frontSrc);
  const prevPostureRef = useRef<PostureId>(effectivePosture);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    moved: boolean;
    trailX: number;
    trailY: number;
  } | null>(null);
  const rubEndedAtRef = useRef<number>(-1000);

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

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      trailX: e.clientX,
      trailY: e.clientY
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = Math.abs(e.clientX - drag.startX);
    const dy = Math.abs(e.clientY - drag.startY);
    if (dx >= 24 && dx > dy * 1.5) {
      drag.moved = true;
    }
    if (drag.moved && Math.hypot(e.clientX - drag.trailX, e.clientY - drag.trailY) >= 16) {
      drag.trailX = e.clientX;
      drag.trailY = e.clientY;
      onTrail(e.clientX, e.clientY);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.moved) return;
    rubEndedAtRef.current = e.timeStamp;
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    onInteract(classifyTouchZone(relY, true), charId, e.clientX, e.clientY);
  };

  const handlePointerCancel = () => {
    dragRef.current = null;
  };

  const handleCharClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    dragRef.current = null;
    if (e.timeStamp - rubEndedAtRef.current < 400) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const isKeyboard = e.detail === 0;
    const clientX = isKeyboard ? rect.left + rect.width * 0.5 : e.clientX;
    const clientY = isKeyboard ? rect.top + rect.height * 0.45 : e.clientY;
    const relY = isKeyboard ? 0.55 : Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    onInteract(isKeyboard ? "body" : classifyTouchZone(relY, false), charId, clientX, clientY);
  };

  const charLabel = COPY[lang].interactCharLabel(pickText(char.name, lang));
  const hitStyle = { "--char-stature": String(CHARACTER_STATURE[charId]) } as CSSProperties;
  const hitClasses = [
    "character-hit",
    isDuo ? `is-slot-${slotIndex}` : "",
    isDuo ? (isFront ? "is-front" : "is-back") : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={hitClasses}
      style={hitStyle}
      id={slotIndex === 0 ? "characterTapBtn" : "characterTapBtnSecondary"}
      data-char-slot={slotIndex}
      aria-label={charLabel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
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
          draggable={false}
        />
        <img
          id={slotIndex === 0 ? "characterImg" : "characterImgSecondary"}
          className={`character-img character-img-front${enteringFront ? " is-entering" : ""}`}
          src={frontSrc}
          width={char.width}
          height={char.height}
          fetchPriority={slotIndex === 0 ? "high" : "auto"}
          alt={pickText(char.name, lang)}
          draggable={false}
        />
      </span>
    </button>
  );
}

export function LobbyStage() {
  const lang = useArcanaStore((s) => s.lang);
  const charId = useArcanaStore((s) => s.charId);
  const activeChars = useArcanaStore((s) => s.activeChars);
  const duoFrontMode = useArcanaStore((s) => s.duoFrontMode);
  const activeSpeakerId = useArcanaStore((s) => s.activeSpeakerId);
  const secondaryPosture = useArcanaStore((s) => s.secondaryPosture);
  const characterScale = useArcanaStore((s) => s.characterScale);
  const characterFraming = useArcanaStore((s) => s.characterFraming);
  const roomId = useArcanaStore((s) => s.roomId);
  const themeHarmony = useArcanaStore((s) => s.themeHarmony);
  const posture = useArcanaStore((s) => s.posture);
  const postureSway = useArcanaStore((s) => s.postureSway);
  const touchVfx = useArcanaStore((s) => s.touchVfx);
  const audioEnabled = useArcanaStore((s) => s.audioEnabled);
  const seasonFx = useArcanaStore((s) => s.seasonFx);
  const festiveDecor = useArcanaStore((s) => s.festiveDecor);
  const customDates = useArcanaStore((s) => s.customDates);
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
  const startDuoAutoPlay = useArcanaStore((s) => s.startDuoAutoPlay);
  const advanceDuoDialogue = useArcanaStore((s) => s.advanceDuoDialogue);
  const setPosture = useArcanaStore((s) => s.setPosture);

  useEffect(() => {
    const s = useArcanaStore.getState();
    if (s.activeChars.length === 2 && s.activeSheet === null && !s.rescueOpen && s.duoTurnIdx === 0 && !s.duoAutoPlaying) {
      startDuoAutoPlay();
    }
  }, [startDuoAutoPlay]);

  useIdleSpeech();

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
  const isDuo = activeChars.length === 2;
  const char = CHARACTERS[charId];
  const partnerChar = isDuo ? CHARACTERS[activeChars[1]] : null;
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];
  const effWeather = resolveEffectiveWeather(weatherMode, weatherManual, weatherLive, now);
  const palette = resolveHarmonyPalette(themeHarmony, roomId, activeSpeakerId, effWeather.condition);
  const todayFestival = resolveTodayFestival(customDates, now);
  const nextFestival = todayFestival ? null : approachingFestival(now);
  const festiveMotif = festiveDecor && todayFestival ? todayFestival.motif : null;

  const [blinking, setBlinking] = useState(false);
  const vfxRef = useRef<TouchVfxHandle | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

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
    if (isDuo) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      const s = useArcanaStore.getState();
      if (
        s.activeChars.length === 1 &&
        !s.activeSheet &&
        !s.rescueOpen &&
        (s.posture === "default" || s.posture === "guide" || s.posture === "pensive")
      ) {
        const calmTarget: PostureId =
          effWeather.condition === "rain" || effWeather.condition === "storm" || effWeather.condition === "night"
            ? "pensive"
            : "guide";
        setPosture(s.posture === "default" ? calmTarget : "default", 0);
      }
    }, 15500);
    return () => window.clearInterval(timer);
  }, [setPosture, effWeather.condition, isDuo]);

  const emitBurstAt = (clientX: number, clientY: number, mood: "blush" | "sparkle" | "anger" | "calm") => {
    const stageEl = stageRef.current;
    if (!stageEl || !vfxRef.current) return;
    const sr = stageEl.getBoundingClientRect();
    vfxRef.current.burst(clientX - sr.left, clientY - sr.top, palette.crimsonSin, mood);
  };

  const emitTrailAt = (clientX: number, clientY: number) => {
    const stageEl = stageRef.current;
    if (!stageEl || !vfxRef.current) return;
    const sr = stageEl.getBoundingClientRect();
    vfxRef.current.trail(clientX - sr.left, clientY - sr.top, palette.crimsonSin);
  };

  const handleActorInteract = (
    zone: ReturnType<typeof classifyTouchZone>,
    targetId: CharacterId,
    clientX: number,
    clientY: number
  ) => {
    const mood = interactWithCharacter(zone, targetId);
    emitBurstAt(clientX, clientY, mood);
  };

  const handleDialogueAdvance = (clientX: number, clientY: number) => {
    if (isDuo) {
      advanceDuoDialogue();
      emitBurstAt(clientX, clientY, "sparkle");
      return;
    }
    const mood = interactWithCharacter("body");
    emitBurstAt(clientX, clientY, mood);
  };

  const ctxText = filterCtx === "home" ? t.ctxHome : t.ctxAnywhere;
  const audioLabel = audioEnabled ? t.audioMuteLabel : t.audioUnmuteLabel;
  const weatherLabel = t.weatherConditions[effWeather.condition];
  const dateBadgeSub = effWeather.tempC !== null ? `${effWeather.tempC}°C` : weatherLabel;
  const stageStyle = {
    "--char-scale": String(characterScale / 100),
    "--stage-stature": String(CHARACTER_STATURE[charId])
  } as CSSProperties;
  const viewportClasses = `lobby-viewport${isDuo ? " is-duo" : ""}${characterFraming === "height" ? " is-height-framed" : ""}`;

  return (
    <div className={viewportClasses} ref={stageRef} style={stageStyle} data-festive={festiveMotif ?? undefined}>
      <div className="stage-bg-wrap" aria-hidden="true">
        <img className="stage-bg" src={resolveRoomBackground(room, effWeather.isNight)} width={1440} height={720} alt="" />
        <div className={`stage-bg-scrim scrim-${effWeather.condition}`} />
        <img className="stage-ink-bottom" src="/assets/ui/bottom_ink.webp" width={960} height={220} alt="" />
      </div>

      <SeasonCanvas
        enabled={seasonFx}
        paused={activeSheet !== null}
        particleRgb={palette.particleRgb}
        weather={effWeather.condition}
        season={effWeather.season}
        festive={todayFestival?.motif ?? null}
      />

      <div
        className={`character-stage${isDuo ? " is-duo" : ""}${loadingStage ? " is-loading" : ""}`}
      >
        {activeChars.map((slotId, idx) => {
          const isFront = !isDuo
            ? true
            : duoFrontMode === "slot0"
              ? idx === 0
              : duoFrontMode === "slot1"
                ? idx === 1
                : activeSpeakerId === slotId;
          return (
            <StageActor
              key={`${idx}_${slotId}`}
              charId={slotId}
              slotIndex={idx === 0 ? 0 : 1}
              isDuo={isDuo}
              isFront={isFront}
              posture={idx === 0 ? posture : secondaryPosture}
              blinking={blinking && (!isDuo || activeSpeakerId === slotId)}
              postureSway={postureSway}
              lang={lang}
              onInteract={handleActorInteract}
              onTrail={emitTrailAt}
            />
          );
        })}
      </div>

      {festiveMotif && <FestiveGarland motif={festiveMotif} paused={activeSheet !== null} />}

      <TouchVfxCanvas ref={vfxRef} style={touchVfx} accentHex={palette.crimsonSin} />

      {festiveDecor && todayFestival && (
        <FestivalTitleCard key={todayFestival.id} festival={todayFestival} lang={lang} />
      )}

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

        {todayFestival && (
          <button
            type="button"
            className="hud-festival-banner is-today"
            id="festivalBanner"
            data-festival={todayFestival.id}
            onClick={() => openSheet("season", "dates")}
          >
            <span className="hud-festival-name">{pickText(todayFestival.name, lang)}</span>
            <span className="sr-only">{t.seasonHeading}</span>
          </button>
        )}

        {nextFestival && (
          <button
            type="button"
            className="hud-festival-banner is-upcoming"
            id="festivalCountdown"
            data-festival={nextFestival.def.id}
            aria-label={`${t.festivalComing(pickText(nextFestival.def.name, lang), nextFestival.daysUntil)}${lang === "en" ? ", " : "，"}${t.seasonHeading}`}
            onClick={() => openSheet("season", "dates")}
          >
            <span className="hud-festival-name" aria-hidden="true">{pickText(nextFestival.def.name, lang)}</span>
            <span className="hud-festival-count" aria-hidden="true">{t.festivalCountShort(nextFestival.daysUntil)}</span>
          </button>
        )}

        <button
          type="button"
          className="hud-settings-corner"
          id="openSettingsBtn"
          aria-label={t.settingsHeading}
          onClick={() => openSheet("settings")}
        >
          <img
            className="hud-settings-flourish"
            src="/assets/ui/menu_corner_flourish.webp"
            width={260}
            height={264}
            alt=""
            aria-hidden="true"
          />
          <img
            className="hud-settings-gears"
            src="/assets/ui/menu_btn.webp"
            width={178}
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
          {isDuo && partnerChar ? (
            <span className="hud-chibi-duo" aria-hidden="true">
              <img className="hud-chibi-mini is-a" src={char.chibi} width={180} height={180} alt="" />
              <img className="hud-chibi-mini is-b" src={partnerChar.chibi} width={180} height={180} alt="" />
            </span>
          ) : (
            <img
              className="hud-chibi-thumb"
              src={char.chibi}
              width={180}
              height={180}
              alt=""
              aria-hidden="true"
            />
          )}
        </button>

        <DialogueBox onAdvance={handleDialogueAdvance} />

        <button
          type="button"
          className="hud-sq hud-capture-btn"
          id="openCaptureBtn"
          aria-label={t.captureHeading}
          onClick={() => openSheet("capture")}
        >
          <svg
            className="hud-plus-glyph"
            viewBox="0 0 16 16"
            width="16"
            height="16"
            aria-hidden="true"
          >
            <path
              d="M8 2V14M2 8H14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="square"
            />
          </svg>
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
