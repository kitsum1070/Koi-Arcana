import { useEffect, useState } from "react";
import type { TodayFestival } from "../../data/festivals";
import { pickText } from "../../packs/i18n";
import type { LangCode } from "../../packs/types";

const SEEN_KEY = "koi_arcana_festival_card";
const SHOW_MS = 3600;

function dayToken(festivalId: string): string {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}:${festivalId}`;
}

function alreadySeen(token: string): boolean {
  try {
    return window.localStorage.getItem(SEEN_KEY) === token;
  } catch {
    return false;
  }
}

function markSeen(token: string): void {
  try {
    window.localStorage.setItem(SEEN_KEY, token);
  } catch {
    return;
  }
}

export function FestivalTitleCard({ festival, lang }: { festival: TodayFestival; lang: LangCode }) {
  const [shown, setShown] = useState(() => !alreadySeen(dayToken(festival.id)));
  const [announced, setAnnounced] = useState(false);

  useEffect(() => {
    if (!shown) return;
    markSeen(dayToken(festival.id));
    setAnnounced(true);
    const id = window.setTimeout(() => {
      setShown(false);
      setAnnounced(false);
    }, SHOW_MS);
    return () => window.clearTimeout(id);
  }, [shown, festival.id]);

  const name = pickText(festival.name, lang);
  const greeting = pickText(festival.greeting, lang);
  const line = greeting === name ? "" : greeting;

  return (
    <>
      <p className="sr-only" role="status" id="festivalAnnounce">
        {announced ? `${name}${line ? `${lang === "en" ? ": " : "："}${line}` : ""}` : ""}
      </p>
      {shown && (
        <div className="festival-card" id="festivalTitleCard" data-motif={festival.motif} aria-hidden="true">
          {festival.seal && <span className="seal-stamp is-inked festival-card-seal">{pickText(festival.seal, lang)}</span>}
          <div className="festival-card-text">
            <p className="festival-card-name">{name}</p>
            <p className="festival-card-greeting">{line}</p>
          </div>
        </div>
      )}
    </>
  );
}
