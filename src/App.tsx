import { useEffect } from "react";
import { parseShareTargetParams } from "./data/rescue";
import { useArcanaStore } from "./data/store";
import { resolveEffectiveWeather } from "./data/weather";
import { CaptureSheet } from "./features/capture/CaptureSheet";
import { GoalsSheet } from "./features/goals/GoalsSheet";
import { LobbyStage } from "./features/lobby/LobbyStage";
import { SeasonSheet } from "./features/season/SeasonSheet";
import { SettingsSheet } from "./features/settings/SettingsSheet";
import { ShelfSheet } from "./features/shelf/ShelfSheet";
import { StageSheet } from "./features/stage/StageSheet";
import { COPY } from "./packs/i18n";
import { applyPaletteToDocument, resolveHarmonyPalette } from "./packs/themes";

export function App() {
  const lang = useArcanaStore((s) => s.lang);
  const roomId = useArcanaStore((s) => s.roomId);
  const activeSpeakerId = useArcanaStore((s) => s.activeSpeakerId);
  const themeHarmony = useArcanaStore((s) => s.themeHarmony);
  const dialogueStyle = useArcanaStore((s) => s.dialogueStyle);
  const weatherMode = useArcanaStore((s) => s.weatherMode);
  const weatherManual = useArcanaStore((s) => s.weatherManual);
  const weatherLive = useArcanaStore((s) => s.weatherLive);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const rescueOpen = useArcanaStore((s) => s.rescueOpen);
  const activeTimer = useArcanaStore((s) => s.activeTimer);
  const loadingStage = useArcanaStore((s) => s.loadingStage);
  const toastText = useArcanaStore((s) => s.toastText);
  const toastVisible = useArcanaStore((s) => s.toastVisible);
  const undoLabel = useArcanaStore((s) => s.undoLabel);

  const openSheet = useArcanaStore((s) => s.openSheet);
  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const setRescueOpen = useArcanaStore((s) => s.setRescueOpen);
  const prefillCapture = useArcanaStore((s) => s.prefillCapture);
  const tickFocusTimer = useArcanaStore((s) => s.tickFocusTimer);
  const runUndo = useArcanaStore((s) => s.runUndo);
  const syncBgmPlayback = useArcanaStore((s) => s.syncBgmPlayback);

  const t = COPY[lang];

  useEffect(() => {
    const syncPalette = () => {
      document.body.setAttribute("data-theme", roomId);
      document.body.setAttribute("data-harmony", themeHarmony);
      document.body.setAttribute("data-dialogue", dialogueStyle);
      const eff = resolveEffectiveWeather(weatherMode, weatherManual, weatherLive, new Date());
      const palette = resolveHarmonyPalette(themeHarmony, roomId, activeSpeakerId, eff.condition);
      applyPaletteToDocument(palette);
    };
    syncPalette();
    const id = window.setInterval(syncPalette, 60000);
    document.addEventListener("visibilitychange", syncPalette);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", syncPalette);
    };
  }, [roomId, activeSpeakerId, themeHarmony, dialogueStyle, weatherMode, weatherManual, weatherLive]);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  useEffect(() => {
    if (!activeTimer?.running) return;
    tickFocusTimer();
    const id = window.setInterval(() => {
      tickFocusTimer();
    }, 500);
    return () => window.clearInterval(id);
  }, [activeTimer?.running, tickFocusTimer]);

  useEffect(() => {
    const shared = parseShareTargetParams(window.location.search);
    if (shared) {
      prefillCapture(shared.title, shared.url);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [prefillCapture]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (activeSheet) {
        closeSheets();
      } else if (rescueOpen) {
        setRescueOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSheet, rescueOpen, closeSheets, setRescueOpen]);

  useEffect(() => {
    const onVisibility = () => syncBgmPlayback(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [syncBgmPlayback]);

  const activeDock = activeSheet === "goals" ? "goals" : activeSheet === "shelf" ? "shelf" : "now";

  return (
    <div className="game-shell" id="appShell">
      <h1 className="sr-only">Koi-Arcana</h1>

      <div
        className={`stage-loader${loadingStage ? " is-active" : ""}`}
        role={loadingStage ? "status" : undefined}
        aria-live={loadingStage ? "polite" : undefined}
        aria-label={loadingStage ? (lang === "hk" ? "載入中" : "読み込み中") : undefined}
      />
      <div className={`toast-banner${toastVisible ? " is-visible" : ""}`} role="status" aria-live="polite">
        <span>{toastText}</span>
        {undoLabel && (
          <button type="button" className="toast-undo-btn" onClick={runUndo}>
            {undoLabel}
          </button>
        )}
      </div>

      <LobbyStage />

      <div
        className={`sheet-backdrop${activeSheet ? " is-open" : ""}`}
        onClick={closeSheets}
        aria-hidden="true"
      />

      <GoalsSheet />
      <ShelfSheet />
      <CaptureSheet />
      <StageSheet />
      <SeasonSheet />
      <SettingsSheet />

      <nav className="bottom-dock" aria-label={lang === "hk" ? "主導覽" : "メインナビゲーション"}>
        <button
          type="button"
          className="dock-btn"
          id="tabNowBtn"
          aria-current={activeDock === "now" ? "page" : undefined}
          onClick={() => {
            closeSheets();
            if (rescueOpen) setRescueOpen(false);
          }}
        >
          <img className="dock-crest" src="/assets/ui/gauge_deco.webp" width={96} height={96} alt="" aria-hidden="true" />
          <span>{t.tabNow}</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          id="tabGoalsBtn"
          aria-current={activeDock === "goals" ? "page" : undefined}
          onClick={() => openSheet("goals")}
        >
          <img className="dock-crest" src="/assets/ui/gauge_deco.webp" width={96} height={96} alt="" aria-hidden="true" />
          <span>{t.tabGoals}</span>
        </button>
        <button
          type="button"
          className="dock-btn"
          id="tabShelfBtn"
          aria-current={activeDock === "shelf" ? "page" : undefined}
          onClick={() => openSheet("shelf")}
        >
          <img className="dock-crest" src="/assets/ui/gauge_deco.webp" width={96} height={96} alt="" aria-hidden="true" />
          <span>{t.tabShelf}</span>
        </button>
      </nav>
    </div>
  );
}
