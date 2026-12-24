import { type ChangeEvent, useEffect, useRef, useState } from "react";
import { soundEngine } from "../../audio/soundEngine";
import { useArcanaStore } from "../../data/store";
import { resolveEffectiveWeather } from "../../data/weather";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS, ROOMS } from "../../packs/manosaba";
import { resolveHarmonyPalette } from "../../packs/themes";
import type { DialogueStyle, LangCode, ThemeHarmony, TouchVfxStyle } from "../../packs/types";
import { TouchVfxCanvas, type TouchVfxHandle } from "../lobby/TouchVfxCanvas";

const VFX_OPTIONS: TouchVfxStyle[] = ["petals", "ink_ripple", "starlight", "arcane_seal", "none"];
const DIALOGUE_OPTIONS: DialogueStyle[] = ["grimoire", "parchment", "inkstage"];
const HARMONY_OPTIONS: ThemeHarmony[] = ["auto_room", "auto_character", "auto_weather", "festival_gold"];
const LANG_OPTIONS: { code: LangCode; label: string }[] = [
  { code: "hk", label: "繁體中文（香港）" },
  { code: "ja", label: "日本語" }
];

export function SettingsSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const charId = useArcanaStore((s) => s.charId);
  const roomId = useArcanaStore((s) => s.roomId);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const audioEnabled = useArcanaStore((s) => s.audioEnabled);
  const voiceVolume = useArcanaStore((s) => s.voiceVolume);
  const touchSfx = useArcanaStore((s) => s.touchSfx);
  const seasonFx = useArcanaStore((s) => s.seasonFx);
  const postureSway = useArcanaStore((s) => s.postureSway);
  const touchVfx = useArcanaStore((s) => s.touchVfx);
  const dialogueStyle = useArcanaStore((s) => s.dialogueStyle);
  const activeLine = useArcanaStore((s) => s.activeLine);
  const themeHarmony = useArcanaStore((s) => s.themeHarmony);
  const weatherMode = useArcanaStore((s) => s.weatherMode);
  const weatherManual = useArcanaStore((s) => s.weatherManual);
  const weatherLive = useArcanaStore((s) => s.weatherLive);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const setLang = useArcanaStore((s) => s.setLang);
  const setAudioEnabled = useArcanaStore((s) => s.setAudioEnabled);
  const setVoiceVolume = useArcanaStore((s) => s.setVoiceVolume);
  const setTouchSfx = useArcanaStore((s) => s.setTouchSfx);
  const setSeasonFx = useArcanaStore((s) => s.setSeasonFx);
  const setPostureSway = useArcanaStore((s) => s.setPostureSway);
  const setTouchVfx = useArcanaStore((s) => s.setTouchVfx);
  const setDialogueStyle = useArcanaStore((s) => s.setDialogueStyle);
  const setThemeHarmony = useArcanaStore((s) => s.setThemeHarmony);
  const resetDemoData = useArcanaStore((s) => s.resetDemoData);
  const exportBackupJson = useArcanaStore((s) => s.exportBackupJson);
  const importBackupJson = useArcanaStore((s) => s.importBackupJson);

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [vfxActive, setVfxActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewVfxRef = useRef<TouchVfxHandle | null>(null);
  const ddRef = useRef<HTMLDivElement | null>(null);
  const vfxFadeTimerRef = useRef<number | null>(null);

  const t = COPY[lang];
  const isOpen = activeSheet === "settings";
  const eff = resolveEffectiveWeather(weatherMode, weatherManual, weatherLive, new Date());
  const palette = resolveHarmonyPalette(themeHarmony, roomId, charId, eff.condition);
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];
  const char = CHARACTERS[charId];
  const speakerName = pickText(char.name, lang);
  const previewLine = pickText(activeLine.text, lang);
  const harmonySourceLabel =
    themeHarmony === "auto_room"
      ? pickText(room.name, lang)
      : themeHarmony === "auto_character"
        ? speakerName
        : themeHarmony === "auto_weather"
          ? t.weatherConditions[eff.condition]
          : t.harmonyLabels.festival_gold;

  useEffect(() => {
    if (!isOpen) setLangMenuOpen(false);
  }, [isOpen]);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [langMenuOpen]);

  useEffect(() => {
    return () => {
      if (vfxFadeTimerRef.current) window.clearTimeout(vfxFadeTimerRef.current);
    };
  }, []);

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "koi-arcana-backup.json";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        importBackupJson(reader.result);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handlePreviewTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.detail === 0 ? rect.width * 0.5 : e.clientX - rect.left;
    const y = e.detail === 0 ? rect.height * 0.5 : e.clientY - rect.top;
    previewVfxRef.current?.burst(x, y, palette.crimsonSin, "sparkle");
    setVfxActive(true);
    if (vfxFadeTimerRef.current) window.clearTimeout(vfxFadeTimerRef.current);
    vfxFadeTimerRef.current = window.setTimeout(() => setVfxActive(false), 680);
    soundEngine.playSfx(
      touchVfx === "starlight" ? "touch_sparkle" : touchVfx === "arcane_seal" ? "notice" : "touch_soft",
      audioEnabled && touchSfx,
      voiceVolume
    );
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!langMenuOpen) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setLangMenuOpen(true);
      }
      return;
    }
    const curIdx = LANG_OPTIONS.findIndex((o) => o.code === lang);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setLang(LANG_OPTIONS[(curIdx + 1) % LANG_OPTIONS.length].code);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setLang(LANG_OPTIONS[(curIdx - 1 + LANG_OPTIONS.length) % LANG_OPTIONS.length].code);
    }
  };

  return (
    <section
      className={`sheet-panel is-modal-full${isOpen ? " is-open" : ""}`}
      id="sheetSettings"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settingsHeading"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar">
        <div className="sheet-title-ornate">
          <h2 className="sheet-title" id="settingsHeading">{t.settingsHeading}</h2>
        </div>
        <button
          type="button"
          className="sheet-close-sprite"
          aria-label={lang === "hk" ? "關閉設定" : "閉じる"}
          onClick={closeSheets}
        />
      </div>

      <div className="sheet-body">
        <div className="opt-row">
          <span className="opt-label" id="langSelectLabel">{t.settingLang}</span>
          <div className="mano-dropdown" ref={ddRef} onKeyDown={handleDropdownKeyDown}>
            <button
              type="button"
              className="mano-dd-trigger"
              id="langDropdownBtn"
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-labelledby="langSelectLabel langDropdownBtn"
              onClick={() => setLangMenuOpen((v) => !v)}
            >
              {t.langName}
            </button>
            {langMenuOpen && (
              <div className="mano-dd-list" role="listbox" aria-labelledby="langSelectLabel">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    className="mano-dd-option"
                    role="option"
                    data-lang-choice={opt.code}
                    aria-selected={lang === opt.code}
                    onClick={() => {
                      setLang(opt.code);
                      setLangMenuOpen(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="opt-row">
          <span className="opt-label">{t.settingDialogueStyle}</span>
          <div className="weather-chip-grid">
            {DIALOGUE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className="ink-tab"
                data-dialogue-opt={opt}
                aria-pressed={dialogueStyle === opt}
                onClick={() => setDialogueStyle(opt)}
              >
                {t.dialogueStyleLabels[opt]}
              </button>
            ))}
          </div>
          <div className="dlg-preview-stage" aria-hidden="true">
            <img className="dlg-preview-bg" src={room.bg} width={1440} height={720} alt="" />
            <div className="dlg-preview-scrim" />
            <div className={`dlg-preview-frame dlg-style-${dialogueStyle}`}>
              <div className="dlg-plate">
                {dialogueStyle === "grimoire" && (
                  <>
                    <span className="dlg-damask" />
                    <span className="dlg-inner-rule">
                      <span className="dlg-pin dlg-pin-tl" />
                      <span className="dlg-pin dlg-pin-tr" />
                      <span className="dlg-pin dlg-pin-bl" />
                      <span className="dlg-pin dlg-pin-br" />
                    </span>
                    <span className="dlg-filigree dlg-filigree-tr" />
                    <span className="dlg-filigree dlg-filigree-bl" />
                  </>
                )}

                {dialogueStyle === "parchment" && (
                  <>
                    <span className="dlg-inner-rule">
                      <span className="dlg-pin dlg-pin-tl" />
                      <span className="dlg-pin dlg-pin-tr" />
                      <span className="dlg-pin dlg-pin-bl" />
                      <span className="dlg-pin dlg-pin-br" />
                    </span>
                    <span className="dlg-filigree dlg-filigree-tr" />
                    <span className="dlg-filigree dlg-filigree-bl" />
                  </>
                )}

                {dialogueStyle === "inkstage" && (
                  <span className="dlg-filigree dlg-filigree-tr" />
                )}

                <div className="dlg-header">
                  <div className="dlg-speaker-cluster">
                    <span className="dlg-diamond-seal" />
                    <span className="dlg-speaker-name">{speakerName}</span>
                  </div>
                </div>
                <div className="dlg-preview-body">
                  <span className="dlg-text">{previewLine}</span>
                </div>
                {(dialogueStyle === "grimoire" || dialogueStyle === "inkstage") && (
                  <span className="dlg-bottom-rule" />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="opt-row">
          <span className="opt-label">{t.settingThemeHarmony}</span>
          <div className="weather-chip-grid">
            {HARMONY_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className="ink-tab"
                data-harmony-opt={opt}
                aria-pressed={themeHarmony === opt}
                onClick={() => setThemeHarmony(opt)}
              >
                {t.harmonyLabels[opt]}
              </button>
            ))}
          </div>
          <div className="harmony-preview-strip" aria-hidden="true">
            <span className="harmony-source-plate">{harmonySourceLabel}</span>
            <div className="harmony-swatches">
              <span className="harmony-gem" style={{ backgroundColor: palette.accent }} />
              <span className="harmony-gem" style={{ backgroundColor: palette.crimsonSin }} />
              <span className="harmony-gem" style={{ backgroundColor: palette.goldFiligree }} />
            </div>
          </div>
        </div>

        <div className="opt-row">
          <span className="opt-label">{t.settingTouchVfx}</span>
          <div className="weather-chip-grid">
            {VFX_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className="ink-tab"
                data-vfx-opt={opt}
                aria-pressed={touchVfx === opt}
                onClick={() => setTouchVfx(opt)}
              >
                {t.vfxLabels[opt]}
              </button>
            ))}
          </div>
          <div className={`vfx-preview-box${vfxActive ? " is-bursting" : ""}`}>
            <span className="vfx-inner-rule" aria-hidden="true" />
            <span className="vfx-reticle" aria-hidden="true" />
            <button
              type="button"
              className="vfx-preview-pad"
              id="vfxPreviewPad"
              onClick={handlePreviewTap}
            >
              <span className="vfx-preview-hint">{t.vfxPreviewHint}</span>
            </button>
            <TouchVfxCanvas
              ref={previewVfxRef}
              style={touchVfx}
              accentHex={palette.crimsonSin}
              className="vfx-preview-canvas"
            />
          </div>
        </div>

        <div className="opt-row opt-row-flex">
          <span className="opt-label">{t.settingPostureSway}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingPostureSway}>
            <button
              type="button"
              className="mano-toggle-half"
              data-sway-btn="on"
              aria-pressed={postureSway}
              onClick={() => setPostureSway(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              data-sway-btn="off"
              aria-pressed={!postureSway}
              onClick={() => setPostureSway(false)}
            >
              OFF
            </button>
          </div>
        </div>

        <div className="opt-row opt-row-flex">
          <span className="opt-label">{t.settingAudio}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingAudio}>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={audioEnabled}
              onClick={() => setAudioEnabled(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={!audioEnabled}
              onClick={() => setAudioEnabled(false)}
            >
              OFF
            </button>
          </div>
        </div>

        <div className="opt-row opt-row-flex">
          <span className="opt-label">{t.settingTouchSfx}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingTouchSfx}>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={touchSfx}
              onClick={() => setTouchSfx(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={!touchSfx}
              onClick={() => setTouchSfx(false)}
            >
              OFF
            </button>
          </div>
        </div>

        <div className="opt-row">
          <div className="opt-row-flex">
            <label className="opt-label" htmlFor="voiceVolRange">{t.settingVol}</label>
            <span className="scroll-meta">{voiceVolume}%</span>
          </div>
          <div className="mano-slider-wrap">
            <div className="mano-slider-track" aria-hidden="true">
              <div className="mano-slider-fill" style={{ width: `${voiceVolume}%` }} />
              <div className="mano-slider-knob" style={{ left: `${voiceVolume}%` }} />
            </div>
            <input
              type="range"
              id="voiceVolRange"
              className="mano-slider-native"
              min={0}
              max={100}
              value={voiceVolume}
              onChange={(e) => setVoiceVolume(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="opt-row opt-row-flex">
          <span className="opt-label">{t.settingSeasonFx}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingSeasonFx}>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={seasonFx}
              onClick={() => setSeasonFx(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={!seasonFx}
              onClick={() => setSeasonFx(false)}
            >
              OFF
            </button>
          </div>
        </div>

        <div className="opt-row opt-row-flex">
          <span className="opt-label">{t.settingBackup}</span>
          <div className="opt-btn-group">
            <button type="button" className="arcana-btn arcana-btn-ghost arcana-btn-compact" onClick={handleExport}>
              {t.exportBtn}
            </button>
            <button type="button" className="arcana-btn arcana-btn-ghost arcana-btn-compact" onClick={() => fileInputRef.current?.click()}>
              {t.importBtn}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="sr-only"
              onChange={handleImportFile}
            />
          </div>
        </div>

        <div className="opt-row opt-row-flex">
          <span className="opt-label">{t.settingReset}</span>
          <button type="button" className="arcana-btn arcana-btn-ghost arcana-btn-compact" onClick={resetDemoData}>
            {t.resetBtn}
          </button>
        </div>

        <div className="ornate-divider" aria-hidden="true" />
        <section className="colophon" aria-labelledby="aboutHeading">
          <h3 className="colophon-title" id="aboutHeading">{t.aboutHeading}</h3>
          <p className="colophon-copy">{t.aboutCopy}</p>
        </section>
      </div>
    </section>
  );
}
