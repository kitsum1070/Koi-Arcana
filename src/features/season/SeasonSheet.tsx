import { type FormEvent, useEffect, useRef, useState } from "react";
import { useArcanaStore, type SeasonTab } from "../../data/store";
import {
  PRESET_CITIES,
  daysUntilMmDd,
  fetchLiveWeather,
  isValidMmDd,
  resolveEffectiveWeather
} from "../../data/weather";
import { COPY, pickText } from "../../packs/i18n";
import { getCharacterNameColors } from "../../packs/themes";
import { FESTIVAL_DEFS, festivalStampKey, resolveTodayFestival, upcomingFestivals } from "../../data/festivals";
import type { LangCode, WeatherCondition, WeatherMode } from "../../packs/types";

const UPCOMING_FESTIVAL_ROWS = 6;

function formatTodayHeading(lang: LangCode, seasonLabel: string): string {
  const locale = lang === "hk" ? "zh-HK" : "ja-JP";
  const base = new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(new Date());
  return `${base} · ${seasonLabel}`;
}

function formatClockStamp(ms: number, lang: LangCode): string {
  return new Intl.DateTimeFormat(lang === "hk" ? "zh-HK" : "ja-JP", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(ms));
}

const WEATHER_CONDITIONS: WeatherCondition[] = ["clear", "cloudy", "rain", "storm", "snow", "night"];
const WEATHER_MODES: WeatherMode[] = ["auto", "manual", "live"];

export function SeasonSheet() {
  const lang = useArcanaStore((s) => s.lang);
  const activeSheet = useArcanaStore((s) => s.activeSheet);
  const seasonTab = useArcanaStore((s) => s.seasonTab);
  const moments = useArcanaStore((s) => s.moments);
  const customDates = useArcanaStore((s) => s.customDates);
  const dialogueHistory = useArcanaStore((s) => s.dialogueHistory);
  const weatherMode = useArcanaStore((s) => s.weatherMode);
  const weatherManual = useArcanaStore((s) => s.weatherManual);
  const weatherLive = useArcanaStore((s) => s.weatherLive);

  const closeSheets = useArcanaStore((s) => s.closeSheets);
  const setSeasonTab = useArcanaStore((s) => s.setSeasonTab);
  const setWeatherMode = useArcanaStore((s) => s.setWeatherMode);
  const setWeatherManual = useArcanaStore((s) => s.setWeatherManual);
  const setWeatherLive = useArcanaStore((s) => s.setWeatherLive);
  const addCustomDate = useArcanaStore((s) => s.addCustomDate);
  const removeCustomDate = useArcanaStore((s) => s.removeCustomDate);
  const replayLogEntry = useArcanaStore((s) => s.replayLogEntry);
  const showToast = useArcanaStore((s) => s.showToast);
  const festivalStamps = useArcanaStore((s) => s.festivalStamps);
  const collectFestivalStamp = useArcanaStore((s) => s.collectFestivalStamp);
  const prefillCapture = useArcanaStore((s) => s.prefillCapture);

  const [freshStamp, setFreshStamp] = useState<string | null>(null);
  const [dateLabel, setDateLabel] = useState("");
  const [dateMmDd, setDateMmDd] = useState("");
  const [dateErr, setDateErr] = useState("");
  const [fetchingCity, setFetchingCity] = useState<string | null>(null);
  const [weatherErr, setWeatherErr] = useState("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const t = COPY[lang];
  const isOpen = activeSheet === "season";
  const eff = resolveEffectiveWeather(weatherMode, weatherManual, weatherLive, new Date());
  const today = new Date();
  const todayFestival = resolveTodayFestival(customDates, today);
  const todayStampKey = todayFestival?.builtIn ? festivalStampKey(todayFestival.id, today) : null;
  const stampedToday = todayStampKey !== null && festivalStamps.includes(todayStampKey);
  const collectedCount = FESTIVAL_DEFS.filter((def) => festivalStamps.includes(festivalStampKey(def.id, today))).length;

  const pressStamp = () => {
    if (!todayFestival || !todayStampKey || stampedToday) return;
    if (!collectFestivalStamp()) return;
    setFreshStamp(todayStampKey);
    showToast(t.toastStampCollected(pickText(todayFestival.name, lang)));
  };

  const handleAddDate = (e: FormEvent) => {
    e.preventDefault();
    if (!dateLabel.trim() || !isValidMmDd(dateMmDd)) {
      setDateErr(t.errBadMmDd);
      return;
    }
    addCustomDate(dateLabel, dateMmDd);
    setDateLabel("");
    setDateMmDd("");
    setDateErr("");
  };

  const handleCityFetch = async (lat: number, lon: number, label: string, key: string) => {
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;
    setFetchingCity(key);
    setWeatherErr("");
    try {
      const snap = await fetchLiveWeather(lat, lon, label, ac.signal);
      if (!ac.signal.aborted) {
        setWeatherLive(snap);
      }
    } catch {
      if (!ac.signal.aborted) {
        setWeatherErr(t.weatherFetchErr);
        showToast(t.weatherFetchErr);
      }
    } finally {
      if (!ac.signal.aborted) {
        setFetchingCity(null);
      }
    }
  };

  const handleGeoFetch = () => {
    if (!("geolocation" in navigator)) {
      setWeatherErr(t.weatherFetchErr);
      return;
    }
    setFetchingCity("geo");
    setWeatherErr("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        void handleCityFetch(
          pos.coords.latitude,
          pos.coords.longitude,
          lang === "hk" ? "目前位置" : "現在地",
          "geo"
        );
      },
      () => {
        setFetchingCity(null);
        setWeatherErr(t.weatherFetchErr);
      },
      { timeout: 8000 }
    );
  };

  return (
    <section
      className={`sheet-panel is-modal-full${isOpen ? " is-open" : ""}`}
      id="sheetSeason"
      role="dialog"
      aria-modal="true"
      aria-labelledby="seasonHeading"
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <img className="sheet-top-ink" src="/assets/ui/top_frame.webp" width={960} height={160} alt="" aria-hidden="true" />
      <div className="sheet-bar">
        <div className="sheet-title-ornate">
          <h2 className="sheet-title" id="seasonHeading">{t.seasonHeading}</h2>
        </div>
        <button
          type="button"
          className="sheet-close-sprite"
          aria-label={lang === "hk" ? "關閉節令與足跡" : "閉じる"}
          onClick={closeSheets}
        />
      </div>

      <div className="sheet-body">
        <div className="book-tabs">
          {(["dates", "weather", "log"] as SeasonTab[]).map((key) => {
            const label =
              key === "dates" ? t.seasonTabDates : key === "weather" ? t.seasonTabWeather : t.seasonTabLog;
            return (
              <button
                key={key}
                type="button"
                className="book-tab-btn"
                data-season-tab={key}
                aria-pressed={seasonTab === key}
                onClick={() => setSeasonTab(key)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {seasonTab === "dates" && (
          <>
            <div className="clock-ribbon">
              <span className="clock-date-main">
                {formatTodayHeading(lang, t.seasonLabels[eff.season])}
              </span>
              <span className="clock-date-sub">
                {t.weatherConditions[eff.condition]}
                {eff.tempC !== null ? ` · ${eff.tempC}°C` : ""}
              </span>
            </div>
            <p className="clock-season-note">{t.seasonSub[eff.season]}</p>

            {todayFestival && (
              <section
                className="festival-today"
                id="festivalToday"
                data-motif={todayFestival.motif}
                aria-labelledby="festivalTodayName"
              >
                <div className="festival-today-head">
                  {todayFestival.seal && (
                    <span
                      className={`seal-stamp${stampedToday ? " is-inked" : ""}${
                        freshStamp === todayStampKey ? " is-fresh" : ""
                      }`}
                      aria-hidden="true"
                    >
                      {pickText(todayFestival.seal, lang)}
                    </span>
                  )}
                  <div className="festival-today-title">
                    <p className="festival-today-kicker">{t.festivalTodayHeading}</p>
                    <h3 className="festival-today-name" id="festivalTodayName">
                      {pickText(todayFestival.name, lang)}
                    </h3>
                  </div>
                </div>
                <p className="festival-today-greeting">{pickText(todayFestival.greeting, lang)}</p>
                {todayFestival.step && (
                  <div className="festival-today-step">
                    <span className="festival-step-label">{t.festivalStepLabel}</span>
                    <p className="festival-step-text">{pickText(todayFestival.step, lang)}</p>
                  </div>
                )}
                {todayFestival.builtIn && (
                  <div className="festival-today-actions">
                    {todayFestival.step && (
                      <button
                        type="button"
                        className="arcana-btn"
                        id="festivalStepBtn"
                        onClick={() => prefillCapture(pickText(todayFestival.step!, lang))}
                      >
                        {t.festivalStepBtn}
                      </button>
                    )}
                    <button
                      type="button"
                      className="arcana-btn arcana-btn-primary"
                      id="festivalStampBtn"
                      aria-disabled={stampedToday}
                      onClick={pressStamp}
                    >
                      {stampedToday ? t.festivalStampDone : t.festivalStampBtn}
                    </button>
                  </div>
                )}
              </section>
            )}

            <h3 className="section-kicker">{t.upcomingFestivals}</h3>
            {upcomingFestivals()
              .slice(0, UPCOMING_FESTIVAL_ROWS)
              .map((f) => (
                <div
                  key={f.def.id}
                  className={`ledger-row${f.daysUntil === 0 ? " is-today" : ""}`}
                  data-festival-row={f.def.id}
                >
                  <span className="ledger-festival">
                    <span className="ledger-festival-name">{pickText(f.def.name, lang)}</span>
                    <span className="ledger-festival-note">{pickText(f.def.note, lang)}</span>
                  </span>
                  <span className="ledger-date">
                    {f.mmdd} · {t.daysUntilLabel(f.daysUntil)}
                  </span>
                </div>
              ))}

            <div className="ornate-divider" aria-hidden="true" />
            <div className="stamp-album-head">
              <h3 className="section-kicker" id="stampAlbumHeading">
                {t.festivalAlbumHeading}
              </h3>
              <span className="stamp-album-count">{t.festivalAlbumCount(collectedCount, FESTIVAL_DEFS.length)}</span>
            </div>
            <ul className="stamp-album" id="stampAlbum" aria-labelledby="stampAlbumHeading">
              {FESTIVAL_DEFS.map((def) => {
                const key = festivalStampKey(def.id, today);
                const collected = festivalStamps.includes(key);
                return (
                  <li
                    key={def.id}
                    className={`stamp-cell${collected ? " is-collected" : ""}`}
                    data-stamp={def.id}
                  >
                    <span
                      className={`seal-stamp${collected ? " is-inked" : ""}${freshStamp === key ? " is-fresh" : ""}`}
                      aria-hidden="true"
                    >
                      {pickText(def.seal, lang)}
                    </span>
                    <span className="stamp-name">{pickText(def.name, lang)}</span>
                    <span className="sr-only">{t.festivalStampState(collected)}</span>
                  </li>
                );
              })}
            </ul>

            <div className="ornate-divider" aria-hidden="true" />
            <h3 className="section-kicker">{t.customDateHeading}</h3>
            {customDates.map((cd) => {
              const days = daysUntilMmDd(cd.date);
              return (
                <div key={cd.id} className="ledger-row">
                  <span>{pickText(cd.label, lang)}</span>
                  <div className="ledger-right-cluster">
                    <span className="ledger-date">
                      {cd.date}
                      {days !== null ? ` · ${t.daysUntilLabel(days)}` : ""}
                    </span>
                    <button
                      type="button"
                      className="star-mini-del"
                      aria-label={`${t.deleteBtn} ${pickText(cd.label, lang)}`}
                      onClick={() => removeCustomDate(cd.id)}
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}

            <form className="inline-step-form star-add-form" onSubmit={handleAddDate} noValidate style={{ marginTop: 12 }}>
              <label className="sr-only" htmlFor="customDateLabelInput">{t.customDateLabelPh}</label>
              <input
                type="text"
                id="customDateLabelInput"
                className="ink-input"
                value={dateLabel}
                onChange={(e) => setDateLabel(e.target.value)}
                placeholder={t.customDateLabelPh}
                autoComplete="off"
              />
              <div className="star-add-row">
                <label className="sr-only" htmlFor="customDateMmDdInput">{t.customDateMmDdPh}</label>
                <input
                  type="text"
                  id="customDateMmDdInput"
                  className="ink-input"
                  style={{ width: 110 }}
                  value={dateMmDd}
                  onChange={(e) => setDateMmDd(e.target.value)}
                  placeholder={t.customDateMmDdPh}
                  autoComplete="off"
                />
                <button type="submit" className="arcana-btn arcana-btn-primary star-add-submit">
                  {t.addDateBtn}
                </button>
              </div>
              <p className="field-error" role="alert">{dateErr}</p>
            </form>

            <div className="ornate-divider" aria-hidden="true" />
            <h3 className="section-kicker">{t.rescuedMoments} ({moments.length})</h3>
            {moments.length === 0 ? (
              <div className="empty-folio">
                <p className="empty-title">{t.noMomentsTitle}</p>
                <p className="empty-body">{t.noMomentsBody}</p>
              </div>
            ) : (
              moments.map((m) => (
                <div key={m.id} className="ledger-row">
                  <div>
                    <div style={{ color: "#fffaf7", fontFamily: "var(--font-hand)" }}>
                      {pickText(m.title, lang)}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--crimson-sin)", marginTop: 2 }}>
                      {pickText(m.tag, lang)}
                    </div>
                  </div>
                  <span className="ledger-time">{m.time}</span>
                </div>
              ))
            )}
          </>
        )}

        {seasonTab === "weather" && (
          <>
            <div className="opt-row">
              <span className="opt-label">{t.weatherModeLabel}</span>
              <div className="weather-chip-grid">
                {WEATHER_MODES.map((m) => (
                  <button
                    key={m}
                    type="button"
                    className="ink-tab"
                    data-wmode={m}
                    aria-pressed={weatherMode === m}
                    onClick={() => setWeatherMode(m)}
                  >
                    {t.weatherModes[m]}
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-row">
              <span className="opt-label">{t.weatherModes.manual}</span>
              <div className="weather-chip-grid">
                {WEATHER_CONDITIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="ink-tab"
                    data-wcond={c}
                    aria-pressed={weatherMode === "manual" && weatherManual === c}
                    onClick={() => setWeatherManual(c)}
                  >
                    {t.weatherConditions[c]}
                  </button>
                ))}
              </div>
            </div>

            <div className="opt-row">
              <span className="opt-label">{t.weatherModes.live}</span>
              <p className="empty-body" style={{ margin: "6px 0 10px" }}>{t.weatherLiveHint}</p>
              <div className="weather-fetch-grid">
                {PRESET_CITIES.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    className="arcana-btn arcana-btn-ghost"
                    disabled={fetchingCity !== null}
                    onClick={() => void handleCityFetch(city.lat, city.lon, pickText(city.name, lang), city.id)}
                  >
                    {fetchingCity === city.id ? "..." : `${pickText(city.name, lang)} · ${t.weatherFetchBtn}`}
                  </button>
                ))}
                <button
                  type="button"
                  className="arcana-btn arcana-btn-primary"
                  disabled={fetchingCity !== null}
                  onClick={handleGeoFetch}
                >
                  {fetchingCity === "geo" ? "..." : t.weatherGeoBtn}
                </button>
              </div>
              {weatherLive && (
                <p className="ledger-date" style={{ marginTop: 10 }}>
                  {weatherLive.city}: {t.weatherConditions[weatherLive.condition]} · {weatherLive.tempC}°C ·{" "}
                  {t.weatherUpdatedAt(formatClockStamp(weatherLive.fetchedAt, lang))}
                </p>
              )}
              {weatherErr && <p className="field-error" role="alert">{weatherErr}</p>}
            </div>
          </>
        )}

        {seasonTab === "log" && (
          <>
            {dialogueHistory.length === 0 ? (
              <div className="empty-folio">
                <p className="empty-body">{t.dialogueLogEmpty}</p>
              </div>
            ) : (
              dialogueHistory.map((entry) => (
                <article key={entry.id} className="log-entry">
                  <div className="log-entry-head">
                    <span
                      className="log-speaker"
                      style={{ color: getCharacterNameColors(entry.charId).onDark }}
                    >
                      {pickText(entry.speaker, lang)}
                    </span>
                    <span className="ledger-time">{entry.time}</span>
                  </div>
                  <p className="log-text">{pickText(entry.text, lang)}</p>
                  {entry.audio && (
                    <button
                      type="button"
                      className="ink-text-action ink-text-action-accent"
                      onClick={() => replayLogEntry(entry)}
                    >
                      {t.dialogueReplayLabel}
                    </button>
                  )}
                </article>
              ))
            )}
          </>
        )}
      </div>
    </section>
  );
}
