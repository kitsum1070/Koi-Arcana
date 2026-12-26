import { type ChangeEvent, type CSSProperties, useEffect, useRef, useState } from "react";
import { soundEngine } from "../../audio/soundEngine";
import { hasExampleData } from "../../data/defaults";
import { useArcanaStore } from "../../data/store";
import { resolveEffectiveWeather } from "../../data/weather";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS, ROOMS, BGM_TRACKS, resolveBgmTrackId } from "../../packs/manosaba";
import { getCharacterNameColors, resolveHarmonyPalette, splitManosabaName } from "../../packs/themes";
import type { BgmSelection, DialogueStyle, LangCode, ThemeHarmony, TouchVfxStyle } from "../../packs/types";
import { TouchVfxCanvas, type TouchMood, type TouchVfxHandle } from "../lobby/TouchVfxCanvas";

const VFX_OPTIONS: TouchVfxStyle[] = ["petals", "ink_ripple", "starlight", "arcane_seal", "none"];
const PREVIEW_MOODS: TouchMood[] = ["calm", "blush", "sparkle", "anger"];
const DIALOGUE_OPTIONS: DialogueStyle[] = ["grimoire", "parchment", "inkstage"];
const HARMONY_OPTIONS: ThemeHarmony[] = ["auto_room", "auto_character", "auto_weather", "festival_gold"];
const LANG_OPTIONS: { code: LangCode; label: string }[] = [
  { code: "hk", label: "繁體中文" },
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" }
];

export function SettingsSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const activeSpeakerId = useArcanaStore((s) => s.activeSpeakerId);
  const roomId = useArcanaStore((s) => s.roomId);
  const randomRoom = useArcanaStore((s) => s.randomRoom);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const audioEnabled = useArcanaStore((s) => s.audioEnabled);
  const voiceVolume = useArcanaStore((s) => s.voiceVolume);
  const bgmEnabled = useArcanaStore((s) => s.bgmEnabled);
  const bgmVolume = useArcanaStore((s) => s.bgmVolume);
  const bgmTrack = useArcanaStore((s) => s.bgmTrack);
  const randomBgmTrackId = useArcanaStore((s) => s.randomBgmTrackId);
  const touchSfx = useArcanaStore((s) => s.touchSfx);
  const idleSpeech = useArcanaStore((s) => s.idleSpeech);
  const seasonFx = useArcanaStore((s) => s.seasonFx);
  const festiveDecor = useArcanaStore((s) => s.festiveDecor);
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
  const setBgmEnabled = useArcanaStore((s) => s.setBgmEnabled);
  const setBgmVolume = useArcanaStore((s) => s.setBgmVolume);
  const setBgmTrack = useArcanaStore((s) => s.setBgmTrack);
  const setTouchSfx = useArcanaStore((s) => s.setTouchSfx);
  const setIdleSpeech = useArcanaStore((s) => s.setIdleSpeech);
  const setSeasonFx = useArcanaStore((s) => s.setSeasonFx);
  const setFestiveDecor = useArcanaStore((s) => s.setFestiveDecor);
  const setPostureSway = useArcanaStore((s) => s.setPostureSway);
  const setTouchVfx = useArcanaStore((s) => s.setTouchVfx);
  const setDialogueStyle = useArcanaStore((s) => s.setDialogueStyle);
  const setThemeHarmony = useArcanaStore((s) => s.setThemeHarmony);
  const selectRoom = useArcanaStore((s) => s.selectRoom);
  const rollRandomRoom = useArcanaStore((s) => s.rollRandomRoom);
  const hasDemo = useArcanaStore(hasExampleData);
  const clearDemoData = useArcanaStore((s) => s.clearDemoData);
  const resetDemoData = useArcanaStore((s) => s.resetDemoData);
  const exportBackupJson = useArcanaStore((s) => s.exportBackupJson);
  const importBackupJson = useArcanaStore((s) => s.importBackupJson);

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [vfxActive, setVfxActive] = useState(false);
  const [vfxStatus, setVfxStatus] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewVfxRef = useRef<TouchVfxHandle | null>(null);
  const ddRef = useRef<HTMLDivElement | null>(null);
  const vfxFadeTimerRef = useRef<number | null>(null);
  const vfxStatusTimerRef = useRef<number | null>(null);
  const vfxBoxRef = useRef<HTMLDivElement | null>(null);
  const vfxMoodIndexRef = useRef(0);
  const shownVfxRef = useRef<TouchVfxStyle>(touchVfx);

  const t = COPY[lang];
  const isOpen = activeSheet === "settings";
  const eff = resolveEffectiveWeather(weatherMode, weatherManual, weatherLive, new Date());
  const palette = resolveHarmonyPalette(themeHarmony, roomId, activeSpeakerId, eff.condition);
  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];
  const activeBgmTrackId = resolveBgmTrackId(bgmTrack, roomId, randomBgmTrackId);
  const activeBgmTrack = BGM_TRACKS.find((track) => track.id === activeBgmTrackId) ?? BGM_TRACKS[0];
  const char = CHARACTERS[activeSpeakerId];
  const speakerName = pickText(char.name, lang);
  const speakerShortName = pickText(char.shortName, lang);
  const { initial: speakerInitial, rest: speakerRest } = splitManosabaName(speakerName, speakerShortName);
  const speakerNameColors = getCharacterNameColors(activeSpeakerId);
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
      if (vfxStatusTimerRef.current) window.clearTimeout(vfxStatusTimerRef.current);
    };
  }, []);

  const playPreview = (x: number, y: number, mood: TouchMood) => {
    previewVfxRef.current?.burst(x, y, palette.crimsonSin, mood);
    setVfxActive(true);
    if (vfxFadeTimerRef.current) window.clearTimeout(vfxFadeTimerRef.current);
    vfxFadeTimerRef.current = window.setTimeout(() => setVfxActive(false), touchVfx === "arcane_seal" ? 900 : 680);
  };

  useEffect(() => {
    if (shownVfxRef.current === touchVfx) return;
    shownVfxRef.current = touchVfx;
    vfxMoodIndexRef.current = 0;
    setVfxStatus("");
    const box = vfxBoxRef.current;
    if (!isOpen || touchVfx === "none" || !box) return;
    playPreview(box.clientWidth * 0.5, box.clientHeight * 0.5, "calm");
  }, [touchVfx, isOpen]);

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
    const mood = PREVIEW_MOODS[vfxMoodIndexRef.current % PREVIEW_MOODS.length];
    vfxMoodIndexRef.current += 1;
    playPreview(x, y, mood);
    setVfxStatus("");
    if (vfxStatusTimerRef.current) window.clearTimeout(vfxStatusTimerRef.current);
    vfxStatusTimerRef.current = window.setTimeout(
      () => setVfxStatus(t.vfxPreviewPlayed(t.vfxLabels[touchVfx])),
      80
    );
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
          aria-label={t.closeSheetLabel(t.settingsHeading)}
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
                    <span
                      className="dlg-speaker-name"
                      style={{ "--speaker-initial-color": speakerNameColors.onDark } as CSSProperties}
                    >
                      <span className="dlg-name-crest">
                        <span className="dlg-name-initial">{speakerInitial}</span>
                      </span>
                      <span className="dlg-name-rest">{speakerRest}</span>
                    </span>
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
          <div className="opt-row-flex opt-row-head">
            <span className="opt-label" id="roomsSecLabel">{t.roomsSec}</span>
            <button
              type="button"
              className={`arcana-btn arcana-btn-compact${randomRoom ? " arcana-btn-gold" : " arcana-btn-ghost"}`}
              id="randomRoomBtn"
              aria-pressed={randomRoom}
              onClick={rollRandomRoom}
            >
              {t.randomRoomBtn}
            </button>
          </div>
          <div className="room-gallery" role="group" aria-labelledby="roomsSecLabel">
            {ROOMS.map((rm) => (
              <button
                key={rm.id}
                type="button"
                className="room-plate"
                data-pick-room={rm.id}
                aria-pressed={roomId === rm.id}
                onClick={() => selectRoom(rm.id)}
              >
                <img className="room-plate-bg" src={rm.bg} width={1440} height={720} alt="" />
                <span className="room-plate-scrim" aria-hidden="true" />
                <span className="room-plate-label">{pickText(rm.name, lang)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="opt-row">
          <span className="opt-label" id="touchVfxLabel">{t.settingTouchVfx}</span>
          <div className="weather-chip-grid" role="group" aria-labelledby="touchVfxLabel">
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
          <div className={`vfx-preview-box${vfxActive ? " is-bursting" : ""}`} ref={vfxBoxRef}>
            <span className="vfx-inner-rule" aria-hidden="true" />
            {touchVfx === "none" ? (
              <p className="vfx-preview-off">{t.vfxPreviewOff}</p>
            ) : (
              <button
                type="button"
                className="vfx-preview-pad"
                id="vfxPreviewPad"
                onClick={handlePreviewTap}
              >
                <span className="vfx-reticle" aria-hidden="true" />
                <span className="vfx-preview-hint">{t.vfxPreviewHint}</span>
              </button>
            )}
            <TouchVfxCanvas
              ref={previewVfxRef}
              style={touchVfx}
              accentHex={palette.crimsonSin}
              className="vfx-preview-canvas"
            />
          </div>
          <span className="sr-only" role="status">{vfxStatus}</span>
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
          <span className="opt-label">{t.settingIdleSpeech}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingIdleSpeech}>
            <button
              type="button"
              className="mano-toggle-half"
              data-idle-speech-btn="on"
              aria-pressed={idleSpeech}
              onClick={() => setIdleSpeech(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              data-idle-speech-btn="off"
              aria-pressed={!idleSpeech}
              onClick={() => setIdleSpeech(false)}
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
          <span className="opt-label">{t.settingBgm}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingBgm}>
            <button
              type="button"
              className="mano-toggle-half"
              data-bgm-btn="on"
              aria-pressed={bgmEnabled}
              onClick={() => setBgmEnabled(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              data-bgm-btn="off"
              aria-pressed={!bgmEnabled}
              onClick={() => setBgmEnabled(false)}
            >
              OFF
            </button>
          </div>
        </div>

        <div className="opt-row">
          <div className="opt-row-flex">
            <label className="opt-label" htmlFor="bgmVolRange">{t.settingBgmVol}</label>
            <span className="scroll-meta">{bgmVolume}%</span>
          </div>
          <div className="mano-slider-wrap">
            <div className="mano-slider-track" aria-hidden="true">
              <div className="mano-slider-fill" style={{ width: `${bgmVolume}%` }} />
              <div className="mano-slider-knob" style={{ left: `${bgmVolume}%` }} />
            </div>
            <input
              type="range"
              id="bgmVolRange"
              className="mano-slider-native"
              min={0}
              max={100}
              value={bgmVolume}
              onChange={(e) => setBgmVolume(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="opt-row">
          <div className="opt-row-flex">
            <span className="opt-label" id="bgmTrackLabel">{t.settingBgmTrack}</span>
            <span className="scroll-meta" id="bgmCurrentTrack">{pickText(activeBgmTrack.name, lang)}</span>
          </div>
          <div className="weather-chip-grid" role="group" aria-labelledby="bgmTrackLabel">
            <button
              type="button"
              className="ink-tab"
              data-bgm-track="auto"
              aria-pressed={bgmTrack === "auto"}
              onClick={() => setBgmTrack("auto")}
            >
              {t.bgmAutoLabel}
            </button>
            <button
              type="button"
              className="ink-tab"
              data-bgm-track="random"
              aria-pressed={bgmTrack === "random"}
              onClick={() => setBgmTrack("random")}
            >
              {t.bgmRandomLabel}
            </button>
            {BGM_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                className="ink-tab"
                data-bgm-track={track.id}
                aria-pressed={bgmTrack === (track.id as BgmSelection)}
                onClick={() => setBgmTrack(track.id)}
              >
                {pickText(track.name, lang)}
              </button>
            ))}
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
          <span className="opt-label">{t.settingFestiveDecor}</span>
          <div className="mano-toggle" role="group" aria-label={t.settingFestiveDecor} id="festiveDecorToggle">
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={festiveDecor}
              onClick={() => setFestiveDecor(true)}
            >
              ON
            </button>
            <button
              type="button"
              className="mano-toggle-half"
              aria-pressed={!festiveDecor}
              onClick={() => setFestiveDecor(false)}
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
          <div className="opt-btn-group">
            <button
              type="button"
              id="clearDemoBtn"
              className="arcana-btn arcana-btn-ghost arcana-btn-compact"
              disabled={!hasDemo}
              onClick={clearDemoData}
            >
              {t.clearDemoBtn}
            </button>
            <button
              type="button"
              id="resetDemoBtn"
              className="arcana-btn arcana-btn-ghost arcana-btn-compact"
              onClick={resetDemoData}
            >
              {t.resetBtn}
            </button>
          </div>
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
