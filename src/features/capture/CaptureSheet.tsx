import { type FormEvent, useEffect, useRef, useState } from "react";
import { useArcanaStore } from "../../data/store";
import type { DurationMinutes, TaskContext, TaskEnergy, TaskKind } from "../../data/types";
import { COPY, pickText } from "../../packs/i18n";

const DURATIONS: DurationMinutes[] = [5, 10, 15, 30];

export function CaptureSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const goals = useArcanaStore((s) => s.goals);
  const captureDraftTitle = useArcanaStore((s) => s.captureDraftTitle);
  const captureDraftUrl = useArcanaStore((s) => s.captureDraftUrl);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const clearCaptureDraft = useArcanaStore((s) => s.clearCaptureDraft);
  const addTask = useArcanaStore((s) => s.addTask);

  const [title, setTitle] = useState("");
  const [dur, setDur] = useState<DurationMinutes>(10);
  const [ctx, setCtx] = useState<TaskContext>("home");
  const [kind, setKind] = useState<TaskKind>("oneoff");
  const [energy, setEnergy] = useState<TaskEnergy>("light");
  const [goalId, setGoalId] = useState("");
  const [err, setErr] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const t = COPY[lang];
  const isOpen = activeSheet === "capture";

  useEffect(() => {
    if (isOpen) {
      if (captureDraftTitle) {
        setTitle(captureDraftTitle);
      }
      setErr("");
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, captureDraftTitle]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErr(t.errEmptyTask);
      inputRef.current?.focus();
      return;
    }
    addTask({
      title,
      dur,
      ctx,
      kind,
      energy,
      goalId: goalId || null,
      attachShareUrl: captureDraftUrl || undefined
    });
    setTitle("");
    setErr("");
  };

  return (
    <section
      className={`sheet-panel is-modal-full${isOpen ? " is-open" : ""}`}
      id="sheetCapture"
      role="dialog"
      aria-modal="true"
      aria-labelledby="captureHeading"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar">
        <div className="sheet-title-ornate">
          <h2 className="sheet-title" id="captureHeading">{t.captureHeading}</h2>
        </div>
        <button
          type="button"
          className="sheet-close-sprite"
          aria-label={t.closeSheetLabel(t.captureHeading)}
          onClick={closeSheets}
        />
      </div>

      <div className="sheet-body">
        <form id="captureForm" onSubmit={handleSubmit} noValidate>
          <div className="cap-group">
            <label className="cap-label" htmlFor="captureTitleInput">{t.capturePrompt}</label>
            <input
              ref={inputRef}
              type="text"
              id="captureTitleInput"
              className="ink-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.capturePlaceholder}
              autoComplete="off"
            />
            <p className="field-error" id="captureError" role="alert">{err}</p>
          </div>

          {captureDraftUrl && (
            <div className="share-draft-chip">
              <div className="share-draft-copy">
                <span className="cap-label" style={{ marginBottom: 2 }}>{t.shareAttachedLabel}</span>
                <span className="share-draft-url">{captureDraftUrl}</span>
              </div>
              <button
                type="button"
                className="star-mini-del"
                aria-label={t.removeShareLabel}
                onClick={clearCaptureDraft}
              >
                ×
              </button>
            </div>
          )}

          <div className="cap-group">
            <span className="cap-label">{t.captureDur}</span>
            <div className="weather-chip-grid">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  className="ink-tab"
                  aria-pressed={dur === d}
                  onClick={() => setDur(d)}
                >
                  {d}m
                </button>
              ))}
            </div>
          </div>

          <div className="cap-group">
            <span className="cap-label">{t.captureCtx}</span>
            <div className="weather-chip-grid">
              <button
                type="button"
                className="ink-tab"
                aria-pressed={ctx === "anywhere"}
                onClick={() => setCtx("anywhere")}
              >
                {t.capCtxAnywhere}
              </button>
              <button
                type="button"
                className="ink-tab"
                aria-pressed={ctx === "home"}
                onClick={() => setCtx("home")}
              >
                {t.capCtxHome}
              </button>
            </div>
          </div>

          <div className="cap-group">
            <span className="cap-label">{t.captureEnergy}</span>
            <div className="weather-chip-grid">
              <button
                type="button"
                className="ink-tab"
                aria-pressed={energy === "light"}
                onClick={() => setEnergy("light")}
              >
                {t.energyLight}
              </button>
              <button
                type="button"
                className="ink-tab"
                aria-pressed={energy === "focus"}
                onClick={() => setEnergy("focus")}
              >
                {t.energyFocus}
              </button>
            </div>
          </div>

          <div className="cap-group">
            <span className="cap-label">{t.captureKind}</span>
            <div className="weather-chip-grid">
              <button
                type="button"
                className="ink-tab"
                aria-pressed={kind === "oneoff"}
                onClick={() => setKind("oneoff")}
              >
                {t.kindOneoff}
              </button>
              <button
                type="button"
                className="ink-tab"
                aria-pressed={kind === "repeat"}
                onClick={() => setKind("repeat")}
              >
                {t.kindRepeat}
              </button>
            </div>
          </div>

          <div className="cap-group">
            <label className="cap-label" htmlFor="captureGoalSelect">{t.captureGoal}</label>
            <select
              id="captureGoalSelect"
              className="cap-select"
              value={goalId}
              onChange={(e) => setGoalId(e.target.value)}
            >
              <option value="">{t.noGoalLink}</option>
              {goals.map((g) => (
                <option key={g.id} value={g.id}>
                  {pickText(g.title, lang)}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" id="captureSubmitBtn" className="arcana-ribbon-primary capture-submit-btn">
            {t.saveCapture}
          </button>
        </form>
      </div>
    </section>
  );
}
