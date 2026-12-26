import { type FormEvent, useEffect, useState } from "react";
import { useArcanaStore } from "../../data/store";
import type { DurationMinutes, GoalCategory, TaskContext, TaskKind } from "../../data/types";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS } from "../../packs/manosaba";
import { SheetSubpage } from "../sheet/SheetSubpage";

type GoalFilter = "all" | "longterm" | "daily" | "repeat";
const TARGET_PRESETS = [4, 6, 8, 10, 12, 16, 20, 30];
const STEP_DURS: DurationMinutes[] = [5, 10, 15, 30];

export function GoalsSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const charId = useArcanaStore((s) => s.charId);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const goals = useArcanaStore((s) => s.goals);
  const tasks = useArcanaStore((s) => s.tasks);
  const moments = useArcanaStore((s) => s.moments);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const openSheet = useArcanaStore((s) => s.openSheet);
  const addGoal = useArcanaStore((s) => s.addGoal);
  const updateGoal = useArcanaStore((s) => s.updateGoal);
  const updateTask = useArcanaStore((s) => s.updateTask);
  const removeGoal = useArcanaStore((s) => s.removeGoal);
  const addGoalStep = useArcanaStore((s) => s.addGoalStep);
  const removeTask = useArcanaStore((s) => s.removeTask);
  const completeTask = useArcanaStore((s) => s.completeTask);
  const startFocusTimer = useArcanaStore((s) => s.startFocusTimer);
  const cycleDialogue = useArcanaStore((s) => s.cycleDialogue);

  const [tab, setTab] = useState<GoalFilter>("all");
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalCat, setNewGoalCat] = useState<GoalCategory>("longterm");
  const [newGoalErr, setNewGoalErr] = useState("");
  const [stepDrafts, setStepDrafts] = useState<Record<string, string>>({});
  const [stepDurs, setStepDurs] = useState<Record<string, DurationMinutes>>({});
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});

  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [goalDraftTitle, setGoalDraftTitle] = useState("");
  const [goalDraftCat, setGoalDraftCat] = useState<GoalCategory>("longterm");
  const [goalDraftTarget, setGoalDraftTarget] = useState<number>(8);
  const [goalEditErr, setGoalEditErr] = useState("");

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [taskDraftTitle, setTaskDraftTitle] = useState("");
  const [taskDraftDur, setTaskDraftDur] = useState<DurationMinutes>(10);
  const [taskDraftCtx, setTaskDraftCtx] = useState<TaskContext>("anywhere");
  const [taskDraftKind, setTaskDraftKind] = useState<TaskKind>("oneoff");
  const [taskEditErr, setTaskEditErr] = useState("");
  const [heldDone, setHeldDone] = useState<string[]>([]);

  const t = COPY[lang];
  const char = CHARACTERS[charId];
  const isOpen = activeSheet === "goals";
  const totalWins = goals.reduce((acc, g) => acc + g.winsThisMonth, 0);

  const closeSubpage = () => {
    setShowNewGoal(false);
    setEditingGoalId(null);
    setEditingTaskId(null);
    setNewGoalErr("");
    setGoalEditErr("");
    setTaskEditErr("");
  };

  useEffect(() => {
    if (isOpen) return;
    setHeldDone([]);
    setShowNewGoal(false);
    setEditingGoalId(null);
    setEditingTaskId(null);
  }, [isOpen]);

  const subpageOpen = showNewGoal || editingGoalId !== null || editingTaskId !== null;
  const subpageHeading = showNewGoal
    ? t.newGoalHeading
    : editingGoalId !== null
      ? t.editGoalHeading
      : t.editStepHeading;

  const filteredGoals = goals.filter((g) => {
    if (tab === "all") return true;
    if (tab === "longterm") return (g.category ?? "longterm") === "longterm";
    if (tab === "daily") return g.category === "daily";
    return tasks.some((st) => st.goalId === g.id && !st.done && st.kind === "repeat");
  });

  const handleNewGoalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) {
      setNewGoalErr(t.errEmptyGoal);
      return;
    }
    addGoal(newGoalTitle, newGoalCat);
    setNewGoalTitle("");
    setNewGoalErr("");
    setShowNewGoal(false);
  };

  const handleOpenGoalEdit = (goalId: string, title: string, category: GoalCategory, target: number) => {
    if (editingGoalId === goalId) {
      setEditingGoalId(null);
      setGoalEditErr("");
      return;
    }
    setEditingGoalId(goalId);
    setGoalDraftTitle(title);
    setGoalDraftCat(category);
    setGoalDraftTarget(target);
    setGoalEditErr("");
  };

  const handleSaveGoalEdit = (e: FormEvent, goalId: string) => {
    e.preventDefault();
    if (!goalDraftTitle.trim()) {
      setGoalEditErr(t.errEmptyGoal);
      return;
    }
    updateGoal(goalId, {
      title: goalDraftTitle,
      category: goalDraftCat,
      monthlyTarget: goalDraftTarget
    });
    setEditingGoalId(null);
    setGoalEditErr("");
  };

  const handleOpenTaskEdit = (
    taskId: string,
    title: string,
    dur: DurationMinutes,
    ctx: TaskContext,
    kind: TaskKind
  ) => {
    if (editingTaskId === taskId) {
      setEditingTaskId(null);
      setTaskEditErr("");
      return;
    }
    setEditingTaskId(taskId);
    setTaskDraftTitle(title);
    setTaskDraftDur(dur);
    setTaskDraftCtx(ctx);
    setTaskDraftKind(kind);
    setTaskEditErr("");
  };

  const handleSaveTaskEdit = (e: FormEvent, taskId: string) => {
    e.preventDefault();
    if (!taskDraftTitle.trim()) {
      setTaskEditErr(t.errEmptyStep);
      return;
    }
    updateTask(taskId, {
      title: taskDraftTitle,
      dur: taskDraftDur,
      ctx: taskDraftCtx,
      kind: taskDraftKind
    });
    setEditingTaskId(null);
    setTaskEditErr("");
  };

  const handleAddStep = (e: FormEvent, goalId: string) => {
    e.preventDefault();
    const val = (stepDrafts[goalId] ?? "").trim();
    if (!val) {
      setStepErrors((prev) => ({ ...prev, [goalId]: t.errEmptyStep }));
      return;
    }
    addGoalStep(goalId, val, stepDurs[goalId] ?? 10);
    setStepDrafts((prev) => ({ ...prev, [goalId]: "" }));
    setStepErrors((prev) => ({ ...prev, [goalId]: "" }));
  };

  const targetOptions = TARGET_PRESETS.includes(goalDraftTarget)
    ? TARGET_PRESETS
    : [...TARGET_PRESETS, goalDraftTarget].sort((a, b) => a - b);

  return (
    <section
      className={`sheet-panel${isOpen ? " is-open" : ""}`}
      id="sheetGoals"
      role="dialog"
      aria-modal="true"
      aria-labelledby="goalsHeading"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar" inert={subpageOpen}>
        <div className="sheet-title-ornate">
          <h2 className="sheet-title" id="goalsHeading">{t.goalsHeading}</h2>
        </div>
        <button
          type="button"
          className="sheet-close-sprite"
          aria-label={t.closeSheetLabel(t.goalsHeading)}
          onClick={closeSheets}
        />
      </div>

      <div className="sheet-body constellation-body" inert={subpageOpen}>
        <div className="goals-toolbar">
          <div className="book-tabs" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))", flex: 1, marginBottom: 0 }}>
            {(["all", "longterm", "daily", "repeat"] as GoalFilter[]).map((key) => {
              const label =
                key === "all"
                  ? t.goalsAll
                  : key === "longterm"
                    ? t.goalsLongterm
                    : key === "daily"
                      ? t.goalsDaily
                      : t.goalsRepeat;
              return (
                <button
                  key={key}
                  type="button"
                  className="book-tab-btn"
                  data-goal-tab={key}
                  aria-pressed={tab === key}
                  onClick={() => setTab(key)}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="arcana-btn arcana-btn-gold goals-new-btn"
            onClick={() => setShowNewGoal(true)}
          >
            {t.newGoal}
          </button>
        </div>

        {filteredGoals.length === 0 ? (
          <div className="empty-folio">
            <p className="empty-title">{t.goalsEmptyTabTitle}</p>
            <p className="empty-body">{t.goalsEmptyTabBody}</p>
          </div>
        ) : (
          filteredGoals.map((g, idx) => {
            const allGoalSteps = tasks.filter(
              (st) =>
                st.goalId === g.id &&
                (!st.done || heldDone.includes(st.id)) &&
                (tab !== "repeat" || st.kind === "repeat")
            );
            const openSteps = allGoalSteps.filter((st) => !st.done);
            const target = g.monthlyTarget ?? 8;
            const pct = Math.min(100, Math.round((g.winsThisMonth / target) * 100));
            const ringR = 22;
            const circ = 2 * Math.PI * ringR;
            const dashOff = circ - (circ * pct) / 100;
            const chNo = String(idx + 1).padStart(2, "0");
            const goalTitleText = pickText(g.title, lang);

            return (
              <div key={g.id}>
                <section className="star-chapter">
                  <div className="star-chapter-head">
                    <div className="star-chapter-meta">
                      <span className="star-chapter-num">{chNo}</span>
                      <div style={{ minWidth: 0 }}>
                        <h3 className="star-chapter-title">{goalTitleText}</h3>
                        <span className="star-chapter-sub">
                          {t.winsThisMonth(g.winsThisMonth)} / {target} · {t.stepCount(openSteps.length)}
                        </span>
                      </div>
                    </div>

                    <div className="star-head-right">
                      <div className="astrolabe-ring" aria-hidden="true">
                        <svg viewBox="0 0 56 56" width={54} height={54}>
                          <circle cx="28" cy="28" r={ringR} stroke="rgba(214,174,102,0.22)" strokeWidth="3" fill="none" />
                          <circle
                            cx="28"
                            cy="28"
                            r={ringR}
                            stroke="var(--gold-filigree)"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray={circ}
                            strokeDashoffset={dashOff}
                            strokeLinecap="round"
                            transform="rotate(-90 28 28)"
                          />
                        </svg>
                        <span className="astrolabe-pct">{pct}%</span>
                      </div>
                      <button
                        type="button"
                        className="star-mini-edit"
                        data-edit-goal={g.id}
                        aria-label={`${t.editBtn} ${goalTitleText}`}
                        onClick={() =>
                          handleOpenGoalEdit(g.id, goalTitleText, g.category ?? "longterm", target)
                        }
                      >
                        ✎
                      </button>
                      <button
                        type="button"
                        className="star-mini-del"
                        aria-label={`${t.deleteBtn} ${goalTitleText}`}
                        onClick={() => removeGoal(g.id)}
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  {allGoalSteps.length === 0 ? (
                    <div className="empty-folio" style={{ padding: "10px 4px" }}>
                      <p className="empty-body" style={{ margin: 0 }}>{t.noStepsHint}</p>
                    </div>
                  ) : (
                    <ol className="star-track">
                      {allGoalSteps.map((st) => {
                        const isNext = st.id === openSteps[0]?.id;
                        const stepTitleText = pickText(st.title, lang);
                        return (
                          <li
                            key={st.id}
                            className={`star-node${isNext ? " is-active" : ""}${st.done ? " is-done" : ""}`}
                          >
                            <span className="star-node-glyph" aria-hidden="true">
                              {isNext ? "✦" : "✧"}
                            </span>
                            <div className="star-node-copy">
                              <span className="star-node-title">
                                {stepTitleText}
                                {st.done && (
                                  <span className="sr-only">
                                    {lang === "en" ? ` (${t.done})` : `（${t.done}）`}
                                  </span>
                                )}
                              </span>
                              <span className="star-node-meta">
                                {st.dur}m · {st.ctx === "home" ? t.ctxHome : t.ctxAnywhere}
                                {st.kind === "repeat" ? ` · ${t.goalsRepeat}` : ""}
                              </span>
                              <div className="star-node-actions">
                                <button
                                  type="button"
                                  className={`star-action-btn${isNext ? " is-gold" : ""}`}
                                  disabled={st.done}
                                  onClick={() => startFocusTimer(st.id)}
                                >
                                  {t.stepRun}
                                </button>
                                <button
                                  type="button"
                                  className="star-action-btn"
                                  disabled={st.done}
                                  onClick={() => {
                                    setHeldDone((prev) => [...prev, st.id]);
                                    completeTask(st.id);
                                  }}
                                >
                                  {t.done}
                                </button>
                                <button
                                  type="button"
                                  className="star-mini-edit"
                                  data-edit-task={st.id}
                                  aria-label={`${t.editBtn} ${stepTitleText}`}
                                  disabled={st.done}
                                  onClick={() =>
                                    handleOpenTaskEdit(st.id, stepTitleText, st.dur, st.ctx, st.kind)
                                  }
                                >
                                  ✎
                                </button>
                                <button
                                  type="button"
                                  className="star-mini-del"
                                  aria-label={`${t.deleteBtn} ${stepTitleText}`}
                                  disabled={st.done}
                                  onClick={() => removeTask(st.id)}
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  )}

                  <form className="inline-step-form star-add-form" onSubmit={(e) => handleAddStep(e, g.id)} noValidate>
                    <label className="sr-only" htmlFor={`stepInput_${g.id}`}>{t.addStepPlaceholder}</label>
                    <input
                      type="text"
                      id={`stepInput_${g.id}`}
                      className="ink-input"
                      value={stepDrafts[g.id] ?? ""}
                      onChange={(e) =>
                        setStepDrafts((prev) => ({ ...prev, [g.id]: e.target.value }))
                      }
                      placeholder={t.addStepPlaceholder}
                      autoComplete="off"
                    />
                    <div className="star-add-row">
                      <select
                        aria-label={t.captureDur}
                        className="star-dur-select"
                        value={stepDurs[g.id] ?? 10}
                        onChange={(e) =>
                          setStepDurs((prev) => ({
                            ...prev,
                            [g.id]: Number(e.target.value) as DurationMinutes
                          }))
                        }
                      >
                        <option value={5}>5m</option>
                        <option value={10}>10m</option>
                        <option value={15}>15m</option>
                      </select>
                      <button type="submit" className="arcana-ribbon-primary star-add-submit">
                        {t.addStepBtn}
                      </button>
                    </div>
                    <p className="field-error" role="alert">{stepErrors[g.id] ?? ""}</p>
                  </form>
                </section>

                {idx < filteredGoals.length - 1 && <div className="ornate-divider" aria-hidden="true" />}
              </div>
            );
          })
        )}

        <div className="ornate-divider" aria-hidden="true" />
        <button type="button" className="companion-strip" onClick={cycleDialogue}>
          <img className="companion-strip-chibi" src={char.chibi} width={52} height={52} alt="" />
          <div className="companion-strip-copy">
            <span className="companion-strip-name">{pickText(char.name, lang)}</span>
            <span className="companion-strip-text">{t.encouragementNote(totalWins)}</span>
          </div>
        </button>

        <div className="ornate-divider" aria-hidden="true" />
        <button type="button" className="moments-banner-btn" onClick={() => openSheet("season", "dates")}>
          <span>{t.rescuedMoments}</span>
          <span>{moments.length}</span>
        </button>
      </div>

      <SheetSubpage
        open={subpageOpen}
        headingId="goalsSubpageHeading"
        heading={subpageHeading}
        closeLabel={t.cancelBtn}
        onClose={closeSubpage}
      >
        {showNewGoal ? (
          <form onSubmit={handleNewGoalSubmit} noValidate>
            <label className="cap-label" htmlFor="newGoalInput">{t.newGoalNameLabel}</label>
            <input
              type="text"
              id="newGoalInput"
              className="ink-input"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder={t.newGoalPlaceholder}
              autoComplete="off"
            />
            <div className="cap-group" style={{ marginTop: 10 }}>
              <span className="cap-label">{t.newGoalCatLabel}</span>
              <div className="weather-chip-grid">
                <button
                  type="button"
                  className="ink-tab"
                  aria-pressed={newGoalCat === "longterm"}
                  onClick={() => setNewGoalCat("longterm")}
                >
                  {t.goalsLongterm}
                </button>
                <button
                  type="button"
                  className="ink-tab"
                  aria-pressed={newGoalCat === "daily"}
                  onClick={() => setNewGoalCat("daily")}
                >
                  {t.goalsDaily}
                </button>
              </div>
            </div>
            <p className="field-error" role="alert">{newGoalErr}</p>
            <div className="rescue-scroll-actions" style={{ marginTop: 8 }}>
              <button type="button" className="arcana-btn arcana-btn-ghost" onClick={closeSubpage}>
                {t.cancelBtn}
              </button>
              <button type="submit" className="arcana-btn arcana-btn-primary">
                {t.saveGoalBtn}
              </button>
            </div>
          </form>
        ) : editingGoalId !== null ? (
          <form
            className="star-edit-form"
            style={{ margin: 0 }}
            onSubmit={(e) => handleSaveGoalEdit(e, editingGoalId)}
            noValidate
          >
            <label className="cap-label" htmlFor="editGoalTitle">{t.newGoalNameLabel}</label>
            <input
              type="text"
              id="editGoalTitle"
              className="ink-input"
              value={goalDraftTitle}
              onChange={(e) => setGoalDraftTitle(e.target.value)}
              autoComplete="off"
            />
            <div className="star-edit-grid">
              <div>
                <span className="cap-label">{t.newGoalCatLabel}</span>
                <div className="weather-chip-grid" style={{ marginTop: 4 }}>
                  <button
                    type="button"
                    className="ink-tab"
                    data-edit-goal-cat="longterm"
                    aria-pressed={goalDraftCat === "longterm"}
                    onClick={() => setGoalDraftCat("longterm")}
                  >
                    {t.goalsLongterm}
                  </button>
                  <button
                    type="button"
                    className="ink-tab"
                    data-edit-goal-cat="daily"
                    aria-pressed={goalDraftCat === "daily"}
                    onClick={() => setGoalDraftCat("daily")}
                  >
                    {t.goalsDaily}
                  </button>
                </div>
              </div>
              <div>
                <label className="cap-label" htmlFor="editGoalTarget">{t.monthlyTargetLabel}</label>
                <select
                  id="editGoalTarget"
                  className="star-dur-select"
                  value={goalDraftTarget}
                  onChange={(e) => setGoalDraftTarget(Number(e.target.value))}
                >
                  {targetOptions.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="field-error" role="alert">{goalEditErr}</p>
            <div className="star-edit-actions">
              <button type="button" className="arcana-btn arcana-btn-ghost arcana-btn-compact" onClick={closeSubpage}>
                {t.cancelBtn}
              </button>
              <button type="submit" className="arcana-btn arcana-btn-primary arcana-btn-compact">
                {t.saveChangesBtn}
              </button>
            </div>
          </form>
        ) : editingTaskId !== null ? (
          <form
            className="star-edit-form"
            style={{ margin: 0 }}
            onSubmit={(e) => handleSaveTaskEdit(e, editingTaskId)}
            noValidate
          >
            <label className="cap-label" htmlFor="editTaskTitle">{t.addStepPlaceholder}</label>
            <input
              type="text"
              id="editTaskTitle"
              className="ink-input"
              value={taskDraftTitle}
              onChange={(e) => setTaskDraftTitle(e.target.value)}
              autoComplete="off"
            />
            <div className="weather-chip-grid">
              {STEP_DURS.map((d) => (
                <button
                  key={d}
                  type="button"
                  className="ink-tab"
                  data-edit-task-dur={d}
                  aria-pressed={taskDraftDur === d}
                  onClick={() => setTaskDraftDur(d)}
                >
                  {d}m
                </button>
              ))}
            </div>
            <div className="weather-chip-grid">
              <button
                type="button"
                className="ink-tab"
                data-edit-task-ctx="anywhere"
                aria-pressed={taskDraftCtx === "anywhere"}
                onClick={() => setTaskDraftCtx("anywhere")}
              >
                {t.ctxAnywhere}
              </button>
              <button
                type="button"
                className="ink-tab"
                data-edit-task-ctx="home"
                aria-pressed={taskDraftCtx === "home"}
                onClick={() => setTaskDraftCtx("home")}
              >
                {t.ctxHome}
              </button>
            </div>
            <div className="weather-chip-grid">
              <button
                type="button"
                className="ink-tab"
                data-edit-task-kind="oneoff"
                aria-pressed={taskDraftKind === "oneoff"}
                onClick={() => setTaskDraftKind("oneoff")}
              >
                {t.kindOneoff}
              </button>
              <button
                type="button"
                className="ink-tab"
                data-edit-task-kind="repeat"
                aria-pressed={taskDraftKind === "repeat"}
                onClick={() => setTaskDraftKind("repeat")}
              >
                {t.kindRepeat}
              </button>
            </div>
            <p className="field-error" role="alert">{taskEditErr}</p>
            <div className="star-edit-actions">
              <button type="button" className="arcana-btn arcana-btn-ghost arcana-btn-compact" onClick={closeSubpage}>
                {t.cancelBtn}
              </button>
              <button type="submit" className="arcana-btn arcana-btn-primary arcana-btn-compact">
                {t.saveChangesBtn}
              </button>
            </div>
          </form>
        ) : null}
      </SheetSubpage>
    </section>
  );
}
