import { useEffect, useRef, useState } from "react";
import { filterMatchingTasks, pickCurrentTask } from "../../data/rescue";
import { useArcanaStore } from "../../data/store";
import type { FilterDuration } from "../../data/types";
import { COPY, pickText } from "../../packs/i18n";
import { ArcanaEmblem, pickArcanaEmblem } from "./ArcanaEmblem";

const DURATIONS: FilterDuration[] = [5, 10, 15, 30];
const ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function RescueDrawer() {
  const lang = useArcanaStore((s) => s.lang);
  const rescueOpen = useArcanaStore((s) => s.rescueOpen);
  const filterDur = useArcanaStore((s) => s.filterDur);
  const filterCtx = useArcanaStore((s) => s.filterCtx);
  const tasks = useArcanaStore((s) => s.tasks);
  const goals = useArcanaStore((s) => s.goals);
  const cardOffset = useArcanaStore((s) => s.cardOffset);
  const activeTimer = useArcanaStore((s) => s.activeTimer);

  const setFilterDur = useArcanaStore((s) => s.setFilterDur);
  const setFilterCtx = useArcanaStore((s) => s.setFilterCtx);
  const setRescueOpen = useArcanaStore((s) => s.setRescueOpen);
  const widenFilters = useArcanaStore((s) => s.widenFilters);
  const openSheet = useArcanaStore((s) => s.openSheet);
  const swapCard = useArcanaStore((s) => s.swapCard);
  const startFocusTimer = useArcanaStore((s) => s.startFocusTimer);
  const toggleFocusTimer = useArcanaStore((s) => s.toggleFocusTimer);
  const clearFocusTimer = useArcanaStore((s) => s.clearFocusTimer);
  const completeTask = useArcanaStore((s) => s.completeTask);

  const [flipping, setFlipping] = useState(false);
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const t = COPY[lang];
  const matches = filterMatchingTasks(tasks, filterDur, filterCtx);
  const timerTask = activeTimer ? tasks.find((tk) => tk.id === activeTimer.taskId && !tk.done) ?? null : null;
  const picked = timerTask
    ? { task: timerTask, index: Math.max(0, matches.findIndex((m) => m.id === timerTask.id)) }
    : pickCurrentTask(matches, cardOffset);

  const linkedGoal = picked?.task.goalId
    ? goals.find((g) => g.id === picked.task.goalId) ?? null
    : null;
  const tagLabel = picked
    ? linkedGoal
      ? pickText(linkedGoal.title, lang)
      : picked.task.fromShelf
        ? t.shelfTag
        : t.generalTag
    : "";

  const isRunningThisCard = Boolean(activeTimer && picked && activeTimer.taskId === picked.task.id);
  const roman = picked ? ROMANS[picked.index % ROMANS.length] : "IV";
  const energyText = picked?.task.energy === "focus" ? t.energyFocus : t.energyLight;
  const titleText = picked ? pickText(picked.task.title, lang) : "";
  const emblemKind = isRunningThisCard
    ? "hourglass"
    : pickArcanaEmblem(titleText, picked?.task.goalId ?? null, picked?.task.fromShelf);

  const handleSwap = () => {
    if (matches.length <= 1) return;
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    setFlipping(true);
    swapTimerRef.current = window.setTimeout(() => {
      swapCard(matches.length);
    }, 140);
    endTimerRef.current = window.setTimeout(() => {
      setFlipping(false);
    }, 360);
  };

  return (
    <section
      className={`rescue-drawer${rescueOpen ? " is-open" : ""}`}
      id="rescueDrawer"
      aria-label={t.rescueTrigger}
      aria-hidden={!rescueOpen}
      inert={!rescueOpen}
    >
      <div className="rescue-bar">
        <div className="rescue-filter-rows">
          <div className="rescue-row-dur">
            {DURATIONS.map((dur) => (
              <button
                key={dur}
                type="button"
                className="ink-tab rescue-chip-btn"
                data-dur={dur}
                aria-pressed={filterDur === dur}
                onClick={() => setFilterDur(dur)}
              >
                {dur}m
              </button>
            ))}
          </div>
          <div className="rescue-row-ctx">
            <button
              type="button"
              className="ink-tab rescue-chip-btn"
              data-ctx="anywhere"
              aria-pressed={filterCtx === "anywhere"}
              onClick={() => setFilterCtx("anywhere")}
            >
              {t.ctxAnywhere}
            </button>
            <button
              type="button"
              className="ink-tab rescue-chip-btn"
              data-ctx="home"
              aria-pressed={filterCtx === "home"}
              onClick={() => setFilterCtx("home")}
            >
              {t.ctxHome}
            </button>
          </div>
        </div>
        <button
          type="button"
          className="sheet-close-sprite"
          id="closeRescueBtn"
          aria-label={lang === "hk" ? "收起抽卡面板" : "閉じる"}
          onClick={() => setRescueOpen(false)}
        />
      </div>

      {!picked ? (
        <div className="rescue-scroll">
          <div className="empty-folio" style={{ padding: "8px 6px" }}>
            <p className="empty-title">{t.noMatchTitle}</p>
            <p className="empty-body">{t.noMatchBody}</p>
            <div className="rescue-scroll-actions">
              <button type="button" className="arcana-btn arcana-btn-ghost" onClick={widenFilters}>
                {t.widenFilter}
              </button>
              <button
                type="button"
                className="arcana-btn arcana-btn-primary"
                onClick={() => openSheet("capture")}
              >
                {t.openCaptureAction}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="arcana-stage">
          <article className={`arcana-card${flipping ? " is-flipping" : ""}`}>
            <span className="arcana-corner ac-tl" aria-hidden="true" />
            <span className="arcana-corner ac-tr" aria-hidden="true" />
            <span className="arcana-corner ac-bl" aria-hidden="true" />
            <span className="arcana-corner ac-br" aria-hidden="true" />

            <div className="arcana-head-row">
              <span className="arcana-numeral">{roman}</span>
              <span className="arcana-count">
                {matches.length > 0 ? `${picked.index + 1}/${matches.length}` : "1/1"}
              </span>
            </div>

            <div className="arcana-emblem-wrap">
              <ArcanaEmblem kind={emblemKind} />
            </div>

            {isRunningThisCard && activeTimer ? (
              <div className="arcana-timer-readout" role="timer" aria-live="off">
                {formatClock(activeTimer.remainingSec)}
              </div>
            ) : (
              <div className="arcana-timer-readout is-idle" aria-hidden="true">
                {formatClock(picked.task.dur * 60)}
              </div>
            )}

            <p className="arcana-title">{titleText}</p>
            <p className="arcana-meta">
              {picked.task.dur}m · {energyText} · {picked.task.ctx === "home" ? t.ctxHome : t.ctxAnywhere}
            </p>
            <span className="arcana-footer-seal">{tagLabel}</span>
          </article>

          <div className="arcana-actions">
            {isRunningThisCard && activeTimer ? (
              <>
                <button
                  type="button"
                  className="arcana-btn arcana-btn-ghost"
                  id="timerToggleBtn"
                  disabled={activeTimer.remainingSec <= 0}
                  onClick={toggleFocusTimer}
                >
                  {activeTimer.running ? t.pauseFocus : t.resumeFocus}
                </button>
                <button
                  type="button"
                  className="arcana-btn arcana-btn-primary"
                  id="cardDoneBtn"
                  onClick={() => completeTask(picked.task.id)}
                >
                  {t.done}
                </button>
                <button
                  type="button"
                  className="arcana-ribbon-ghost arcana-action-wide"
                  id="timerCancelBtn"
                  onClick={clearFocusTimer}
                >
                  {t.cancelFocus}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="arcana-btn arcana-btn-gold"
                  id="cardStartBtn"
                  onClick={() => startFocusTimer(picked.task.id)}
                >
                  {t.startFocus}
                </button>
                <button
                  type="button"
                  className="arcana-btn arcana-btn-primary"
                  id="cardDoneBtn"
                  onClick={() => completeTask(picked.task.id)}
                >
                  {t.done}
                </button>
                <button
                  type="button"
                  className="arcana-ribbon-ghost arcana-action-wide"
                  id="cardAnotherBtn"
                  disabled={matches.length <= 1}
                  onClick={handleSwap}
                >
                  {t.another}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
