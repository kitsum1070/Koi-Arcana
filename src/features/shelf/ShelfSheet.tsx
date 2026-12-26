import { type FormEvent, useEffect, useState } from "react";
import { isValidHttpUrl } from "../../data/rescue";
import { useArcanaStore } from "../../data/store";
import type { ShelfKind } from "../../data/types";
import { COPY, pickText } from "../../packs/i18n";
import { SheetSubpage } from "../sheet/SheetSubpage";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function ShelfSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const shelf = useArcanaStore((s) => s.shelf);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const addShelfItem = useArcanaStore((s) => s.addShelfItem);
  const removeShelfItem = useArcanaStore((s) => s.removeShelfItem);
  const sendShelfToNow = useArcanaStore((s) => s.sendShelfToNow);
  const markShelfRead = useArcanaStore((s) => s.markShelfRead);

  const [filter, setFilter] = useState<"all" | ShelfKind>("all");
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [kind, setKind] = useState<ShelfKind>("read");
  const [err, setErr] = useState("");
  const [heldRead, setHeldRead] = useState<string[]>([]);

  const t = COPY[lang];
  const isOpen = activeSheet === "shelf";

  useEffect(() => {
    if (isOpen) return;
    setHeldRead([]);
    setShowAdd(false);
  }, [isOpen]);

  const closeAdd = () => {
    setShowAdd(false);
    setErr("");
  };

  const reads = shelf.filter((item) => item.kind === "read" && (!item.read || heldRead.includes(item.id)));
  const unreadCount = reads.filter((item) => !item.read).length;
  const shortcuts = shelf.filter((item) => item.kind === "shortcut");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErr(t.errEmptyShelf);
      return;
    }
    if (!isValidHttpUrl(url)) {
      setErr(t.errBadUrl);
      return;
    }
    addShelfItem({ title, url, kind });
    setTitle("");
    setUrl("");
    setErr("");
    setShowAdd(false);
  };

  return (
    <section
      className={`sheet-panel${isOpen ? " is-open" : ""}`}
      id="sheetShelf"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shelfHeading"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar" inert={showAdd}>
        <div className="sheet-title-ornate">
          <h2 className="sheet-title" id="shelfHeading">{t.shelfHeading}</h2>
        </div>
        <div className="sheet-actions-inline">
          <button
            type="button"
            className="arcana-btn arcana-btn-gold arcana-btn-compact"
            onClick={() => setShowAdd(true)}
          >
            {t.newShelf}
          </button>
          <button
            type="button"
            className="sheet-close-sprite"
            aria-label={t.closeSheetLabel(t.shelfHeading)}
            onClick={closeSheets}
          />
        </div>
      </div>

      <div className="sheet-body" inert={showAdd}>
        <div className="book-tabs">
          <button
            type="button"
            className="book-tab-btn"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            {t.shelfAll}
          </button>
          <button
            type="button"
            className="book-tab-btn"
            aria-pressed={filter === "read"}
            onClick={() => setFilter("read")}
          >
            {t.shelfRead}
          </button>
          <button
            type="button"
            className="book-tab-btn"
            aria-pressed={filter === "shortcut"}
            onClick={() => setFilter("shortcut")}
          >
            {t.shelfShortcut}
          </button>
        </div>

        {(filter === "all" || filter === "read") && (
          <>
            <h3 className="section-kicker">{t.shelfRead} ({unreadCount})</h3>
            {reads.length === 0 ? (
              <div className="empty-folio">
                <p className="empty-title">{t.shelfEmptyTitle}</p>
                <p className="empty-body">{t.shelfEmptyBody}</p>
              </div>
            ) : (
              reads.map((item, idx) => (
                <article key={item.id} className={`folio-entry${item.read ? " is-read" : ""}`}>
                  <span className="folio-numeral" aria-hidden="true">
                    {ROMAN[idx] ?? String(idx + 1)}
                  </span>
                  <div className="folio-body">
                    <h4 className="folio-title">
                      {pickText(item.title, lang)}
                      {item.read && (
                        <span className="sr-only">
                          {lang === "en" ? ` (${t.markRead})` : `（${t.markRead}）`}
                        </span>
                      )}
                    </h4>
                    <p className="folio-note">
                      {item.note}
                      {item.inNow ? ` · ${t.sentToNowBadge}` : ""}
                    </p>
                    <div className="folio-links">
                      <button
                        type="button"
                        className="ink-text-action ink-text-action-accent"
                        disabled={item.inNow || item.read}
                        onClick={() => sendShelfToNow(item.id)}
                      >
                        {t.sendToNow}
                      </button>
                      <button
                        type="button"
                        className="ink-text-action"
                        disabled={item.read}
                        onClick={() => {
                          setHeldRead((prev) => [...prev, item.id]);
                          markShelfRead(item.id);
                        }}
                      >
                        {t.markRead}
                      </button>
                      <button
                        type="button"
                        className="ink-text-action"
                        disabled={item.read}
                        onClick={() => removeShelfItem(item.id)}
                      >
                        {t.deleteBtn}
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </>
        )}

        {(filter === "all" || filter === "shortcut") && (
          <>
            {filter === "all" && <div className="ornate-divider" aria-hidden="true" />}
            <h3 className="section-kicker">{t.shelfShortcut}</h3>
            {shortcuts.length === 0 ? (
              <div className="empty-folio">
                <p className="empty-title">{t.shelfEmptyTitle}</p>
                <p className="empty-body">{t.shelfEmptyBody}</p>
              </div>
            ) : (
              <div className="ribbon-list">
                {shortcuts.map((sc) => (
                  <div key={sc.id} className="shortcut-row">
                    {sc.url ? (
                      <a
                        className="shortcut-ribbon"
                        href={sc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="shortcut-ribbon-name">{pickText(sc.title, lang)}</span>
                        <span className="shortcut-ribbon-note">{sc.note}</span>
                      </a>
                    ) : (
                      <div className="shortcut-ribbon">
                        <span className="shortcut-ribbon-name">{pickText(sc.title, lang)}</span>
                        <span className="shortcut-ribbon-note">{sc.note}</span>
                      </div>
                    )}
                    <button
                      type="button"
                      className="star-mini-del"
                      aria-label={`${t.deleteBtn} ${pickText(sc.title, lang)}`}
                      onClick={() => removeShelfItem(sc.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <SheetSubpage
        open={showAdd}
        headingId="shelfSubpageHeading"
        heading={t.newShelfHeading}
        closeLabel={t.cancelBtn}
        onClose={closeAdd}
      >
        <form onSubmit={handleSubmit} noValidate>
          <div className="cap-group">
            <label className="cap-label" htmlFor="shelfTitleIn">{t.shelfAddTitleLabel}</label>
            <input
              type="text"
              id="shelfTitleIn"
              className="ink-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.shelfAddTitlePh}
              autoComplete="off"
            />
          </div>
          <div className="cap-group">
            <label className="cap-label" htmlFor="shelfUrlIn">{t.shelfAddUrlLabel}</label>
            <input
              type="url"
              id="shelfUrlIn"
              className="ink-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              autoComplete="off"
            />
          </div>
          <div className="cap-group">
            <label className="cap-label" htmlFor="shelfKindIn">{t.shelfAddKindLabel}</label>
            <select
              id="shelfKindIn"
              className="cap-select"
              value={kind}
              onChange={(e) => setKind(e.target.value as ShelfKind)}
            >
              <option value="read">{t.shelfRead}</option>
              <option value="shortcut">{t.shelfShortcut}</option>
            </select>
          </div>
          <p className="field-error" role="alert">{err}</p>
          <div className="rescue-scroll-actions" style={{ marginTop: 8 }}>
            <button
              type="button"
              className="arcana-btn arcana-btn-ghost"
              onClick={closeAdd}
            >
              {t.cancelBtn}
            </button>
            <button type="submit" className="arcana-btn arcana-btn-primary">
              {t.saveShelfBtn}
            </button>
          </div>
        </form>
      </SheetSubpage>
    </section>
  );
}
