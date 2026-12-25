import { useEffect, useRef } from "react";
import { resolveTodayFestival } from "../../data/festivals";
import { useArcanaStore } from "../../data/store";

export const IDLE_SPEECH_MIN_MS = 26000;
export const IDLE_SPEECH_SPREAD_MS = 24000;
export const FESTIVAL_GREETING_MIN_MS = 7000;
export const FESTIVAL_GREETING_SPREAD_MS = 4000;

export function useIdleSpeech(): void {
  const enabled = useArcanaStore((s) => s.idleSpeech);
  const blocked = useArcanaStore((s) => s.activeSheet !== null || s.rescueOpen);
  const dialogueNonce = useArcanaStore((s) => s.dialogueNonce);
  const speakUnprompted = useArcanaStore((s) => s.speakUnprompted);
  const greetingPending = useRef(true);

  useEffect(() => {
    if (!enabled || blocked) return;

    let timer = 0;
    const arm = () => {
      window.clearTimeout(timer);
      const greets =
        greetingPending.current &&
        resolveTodayFestival(useArcanaStore.getState().customDates) !== null;
      const delay = greets
        ? FESTIVAL_GREETING_MIN_MS + Math.random() * FESTIVAL_GREETING_SPREAD_MS
        : IDLE_SPEECH_MIN_MS + Math.random() * IDLE_SPEECH_SPREAD_MS;
      timer = window.setTimeout(() => {
        if (!document.hidden) {
          greetingPending.current = false;
          speakUnprompted();
        }
        arm();
      }, delay);
    };

    arm();
    window.addEventListener("pointerdown", arm, { passive: true });
    window.addEventListener("keydown", arm);
    document.addEventListener("visibilitychange", arm);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      document.removeEventListener("visibilitychange", arm);
    };
  }, [enabled, blocked, dialogueNonce, speakUnprompted]);
}
