import { useArcanaStore } from "../../data/store";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS, CHARACTER_ORDER, ROOMS } from "../../packs/manosaba";

const EXPRESSIONS = ["default", "smile", "blush", "angry", "surprised", "pensive"] as const;

export function StageSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const activeChars = useArcanaStore((s) => s.activeChars);
  const stageDuoMode = useArcanaStore((s) => s.stageDuoMode);
  const duoFrontMode = useArcanaStore((s) => s.duoFrontMode);
  const activeSpeakerId = useArcanaStore((s) => s.activeSpeakerId);
  const randomCharacter = useArcanaStore((s) => s.randomCharacter);
  const randomRoom = useArcanaStore((s) => s.randomRoom);
  const characterScale = useArcanaStore((s) => s.characterScale);
  const characterFraming = useArcanaStore((s) => s.characterFraming);
  const roomId = useArcanaStore((s) => s.roomId);
  const posture = useArcanaStore((s) => s.posture);
  const secondaryPosture = useArcanaStore((s) => s.secondaryPosture);
  const activeLine = useArcanaStore((s) => s.activeLine);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const setStageCharCount = useArcanaStore((s) => s.setStageCharCount);
  const setDuoFrontMode = useArcanaStore((s) => s.setDuoFrontMode);
  const focusStageCharacter = useArcanaStore((s) => s.focusStageCharacter);
  const selectCharacter = useArcanaStore((s) => s.selectCharacter);
  const rollRandomCharacter = useArcanaStore((s) => s.rollRandomCharacter);
  const selectRoom = useArcanaStore((s) => s.selectRoom);
  const rollRandomRoom = useArcanaStore((s) => s.rollRandomRoom);
  const setCharacterScale = useArcanaStore((s) => s.setCharacterScale);
  const setCharacterFraming = useArcanaStore((s) => s.setCharacterFraming);
  const previewExpression = useArcanaStore((s) => s.previewExpression);

  const t = COPY[lang];
  const isDuo = activeChars.length === 2;
  const focusId = activeChars.includes(activeSpeakerId) ? activeSpeakerId : activeChars[0];
  const otherId = isDuo ? activeChars.find((id) => id !== focusId) : undefined;
  const focusSlot = activeChars[1] === focusId ? 1 : 0;
  const cur = CHARACTERS[focusId];
  const isOpen = activeSheet === "stage";
  const focusPosture = focusSlot === 1 ? secondaryPosture : posture;
  const previewPosture = focusPosture === "blink" ? "default" : focusPosture;
  const scalePct = ((characterScale - 70) / 60) * 100;

  return (
    <section
      className={`sheet-panel is-modal-full${isOpen ? " is-open" : ""}`}
      id="sheetStage"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stageHeading"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar">
        <div className="sheet-title-ornate">
          <h2 className="sheet-title" id="stageHeading">{t.stageHeading}</h2>
        </div>
        <button
          type="button"
          className="sheet-close-sprite"
          aria-label={lang === "hk" ? "關閉書齋與同伴" : "閉じる"}
          onClick={closeSheets}
        />
      </div>

      <div className="sheet-body">
        <section className="sin-dossier" aria-label={pickText(cur.name, lang)}>
          <div>
            <p className="sin-dossier-no">{cur.prisonerNo}</p>
            <h3 className="sin-dossier-name">{pickText(cur.name, lang)}</h3>
            <span className="sin-label">{t.sinHeading}</span>
            <span className="sin-value">{pickText(cur.sin, lang)}</span>
          </div>
          <div className="sin-portrait-frame">
            <img
              className="sin-portrait-img is-bust"
              id="stagePreviewBust"
              src={cur.postureUrl(previewPosture)}
              width={cur.width}
              height={cur.height}
              alt={pickText(cur.name, lang)}
            />
          </div>
        </section>

        <div className="expr-preview-head">
          <h3 className="section-kicker">{t.expressionPreviewLabel}</h3>
          {otherId && (
            <button
              type="button"
              className="ink-text-action"
              id="stageFocusSwapBtn"
              onClick={() => focusStageCharacter(otherId)}
            >
              {t.stageFocusSwap(pickText(CHARACTERS[otherId].shortName, lang))}
            </button>
          )}
        </div>
        <div className="expr-preview-row">
          {EXPRESSIONS.map((ex) => (
            <button
              key={ex}
              type="button"
              className="ink-tab"
              data-preview-expr={ex}
              aria-pressed={previewPosture === ex}
              onClick={() => previewExpression(ex)}
            >
              {t.expressionLabels[ex]}
            </button>
          ))}
        </div>
        <p className="expr-preview-caption" id="exprPreviewCaption" aria-live="polite">
          {pickText(activeLine.text, lang)}
        </p>

        <div className="ornate-divider" aria-hidden="true" />

        <div className="char-size-head">
          <label className="section-kicker char-size-label" htmlFor="charSizeRange">
            {t.charSizeLabel}
          </label>
          <div className="char-size-meta">
            <span className="char-size-value" id="charSizeValue">{characterScale}%</span>
            {characterScale !== 100 && (
              <button
                type="button"
                className="ink-text-action"
                id="charSizeResetBtn"
                onClick={() => setCharacterScale(100)}
              >
                {t.charSizeReset}
              </button>
            )}
          </div>
        </div>
        <div className="mano-slider-wrap char-size-row">
          <div className="mano-slider-track" aria-hidden="true">
            <div className="mano-slider-fill" style={{ width: `${scalePct}%` }} />
            <div className="mano-slider-knob" style={{ left: `${scalePct}%` }} />
          </div>
          <input
            type="range"
            className="mano-slider-native"
            id="charSizeRange"
            min={70}
            max={130}
            step={5}
            value={characterScale}
            onChange={(e) => setCharacterScale(Number(e.target.value))}
          />
        </div>
        <div className="stage-mode-row char-framing-row" role="group" aria-label={t.charFramingLabel}>
          <button
            type="button"
            className="ink-tab"
            data-char-framing="full"
            aria-pressed={characterFraming === "full"}
            onClick={() => setCharacterFraming("full")}
          >
            {t.charFramingFull}
          </button>
          <button
            type="button"
            className="ink-tab"
            data-char-framing="height"
            aria-pressed={characterFraming === "height"}
            onClick={() => setCharacterFraming("height")}
          >
            {t.charFramingHeight}
          </button>
        </div>

        <div className="ornate-divider" aria-hidden="true" />

        <div className="stage-row-head">
          <h3 className="section-kicker">{t.stageCharsSec}</h3>
          <button
            type="button"
            className={`arcana-btn arcana-btn-compact${randomCharacter ? " arcana-btn-gold" : " arcana-btn-ghost"}`}
            id="randomCharBtn"
            aria-pressed={randomCharacter}
            onClick={rollRandomCharacter}
          >
            {t.randomCharBtn}
          </button>
        </div>

        <div className="stage-mode-row">
          <button
            type="button"
            className="ink-tab"
            id="stageModeSingleBtn"
            aria-pressed={!stageDuoMode}
            onClick={() => setStageCharCount(1)}
          >
            {t.stageModeSingle}
          </button>
          <button
            type="button"
            className="ink-tab"
            id="stageModeDuoBtn"
            aria-pressed={stageDuoMode}
            onClick={() => setStageCharCount(2)}
          >
            {t.stageModeDuo}
          </button>
        </div>

        <div className="duo-front-box">
          <div className="duo-front-head">
            <span className="duo-front-label" id="duoFrontLabel">{t.duoFrontLabel}</span>
            <span className="duo-front-hint" id="duoFrontHint" aria-live="polite">
              {stageDuoMode && !isDuo ? t.duoSlotEmpty : ""}
            </span>
          </div>
          <div className="duo-front-row" role="group" aria-labelledby="duoFrontLabel">
            <button
              type="button"
              className="ink-tab"
              id="duoFrontSpeakerBtn"
              aria-pressed={duoFrontMode === "speaker"}
              disabled={!isDuo}
              onClick={() => setDuoFrontMode("speaker")}
            >
              {t.duoFrontSpeaker}
            </button>
            <button
              type="button"
              className="ink-tab"
              id="duoFrontSlot0Btn"
              aria-pressed={duoFrontMode === "slot0"}
              disabled={!isDuo}
              onClick={() => setDuoFrontMode("slot0")}
            >
              {`1 · ${pickText(CHARACTERS[activeChars[0]].shortName, lang)}`}
            </button>
            <button
              type="button"
              className="ink-tab"
              id="duoFrontSlot1Btn"
              aria-pressed={duoFrontMode === "slot1"}
              disabled={!isDuo}
              onClick={() => setDuoFrontMode("slot1")}
            >
              {`2 · ${isDuo ? pickText(CHARACTERS[activeChars[1]].shortName, lang) : t.duoSlotUnset}`}
            </button>
          </div>
        </div>

        <div className="chibi-strip">
          {CHARACTER_ORDER.map((id) => {
            const ch = CHARACTERS[id];
            const slotIdx = activeChars.indexOf(id);
            const selected = slotIdx !== -1;
            return (
              <button
                key={id}
                type="button"
                className="chibi-pick-btn"
                data-pick-char={id}
                aria-pressed={selected}
                onClick={() => selectCharacter(id)}
              >
                {stageDuoMode && selected && (
                  <span className="chibi-slot-badge" aria-hidden="true">
                    {slotIdx + 1}
                  </span>
                )}
                <img className="chibi-pick-img" src={ch.chibi} width={180} height={180} alt="" />
                <span className="chibi-pick-label">{pickText(ch.shortName, lang)}</span>
              </button>
            );
          })}
        </div>

        <div className="ornate-divider" aria-hidden="true" />

        <div className="stage-row-head">
          <h3 className="section-kicker">{t.roomsSec}</h3>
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
        <div className="room-gallery">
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
    </section>
  );
}
