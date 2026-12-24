import { useArcanaStore } from "../../data/store";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS, CHARACTER_ORDER, ROOMS } from "../../packs/manosaba";

const EXPRESSIONS = ["default", "smile", "blush", "angry", "surprised", "pensive"] as const;

export function StageSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const charId = useArcanaStore((s) => s.charId);
  const roomId = useArcanaStore((s) => s.roomId);
  const posture = useArcanaStore((s) => s.posture);
  const activeLine = useArcanaStore((s) => s.activeLine);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const selectCharacter = useArcanaStore((s) => s.selectCharacter);
  const selectRoom = useArcanaStore((s) => s.selectRoom);
  const previewExpression = useArcanaStore((s) => s.previewExpression);

  const t = COPY[lang];
  const cur = CHARACTERS[charId];
  const isOpen = activeSheet === "stage";
  const previewPosture = posture === "blink" ? "default" : posture;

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

        <h3 className="section-kicker">{t.expressionPreviewLabel}</h3>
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

        <div className="chibi-strip">
          {CHARACTER_ORDER.map((id) => {
            const ch = CHARACTERS[id];
            return (
              <button
                key={id}
                type="button"
                className="chibi-pick-btn"
                data-pick-char={id}
                aria-pressed={charId === id}
                onClick={() => selectCharacter(id)}
              >
                <img className="chibi-pick-img" src={ch.chibi} width={180} height={180} alt="" />
                <span className="chibi-pick-label">{pickText(ch.shortName, lang)}</span>
              </button>
            );
          })}
        </div>

        <div className="ornate-divider" aria-hidden="true" />

        <h3 className="section-kicker">{t.roomsSec}</h3>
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
