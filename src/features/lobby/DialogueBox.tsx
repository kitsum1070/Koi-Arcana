import { type CSSProperties, type MouseEvent, useEffect, useMemo, useState } from "react";
import { useArcanaStore } from "../../data/store";
import { COPY, pickText } from "../../packs/i18n";
import { CHARACTERS } from "../../packs/manosaba";
import { getCharacterNameColors, splitManosabaName } from "../../packs/themes";

interface Props {
  onAdvance: (clientX: number, clientY: number) => void;
}

export function DialogueBox({ onAdvance }: Props) {
  const lang = useArcanaStore((s) => s.lang);
  const activeSpeakerId = useArcanaStore((s) => s.activeSpeakerId);
  const activeLine = useArcanaStore((s) => s.activeLine);
  const dialogueNonce = useArcanaStore((s) => s.dialogueNonce);
  const dialogueStyle = useArcanaStore((s) => s.dialogueStyle);

  const t = COPY[lang];
  const char = CHARACTERS[activeSpeakerId];
  const fullText = pickText(activeLine.text, lang);
  const chars = useMemo(() => Array.from(fullText), [fullText]);

  const [typedState, setTypedState] = useState<{ nonce: number; count: number }>(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { nonce: dialogueNonce, count: prefersReduced ? chars.length : 0 };
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setTypedState({ nonce: dialogueNonce, count: chars.length });
      return;
    }

    setTypedState({ nonce: dialogueNonce, count: 0 });
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setTypedState({ nonce: dialogueNonce, count: idx });
      if (idx >= chars.length) {
        window.clearInterval(timer);
      }
    }, 22);
    return () => window.clearInterval(timer);
  }, [chars, dialogueNonce]);

  const shownLen = typedState.nonce === dialogueNonce ? typedState.count : 0;
  const isTyping = shownLen < chars.length;
  const displayText = isTyping ? chars.slice(0, shownLen).join("") : fullText;
  const speakerName = pickText(char.name, lang);
  const shortName = pickText(char.shortName, lang);
  const { initial, rest } = splitManosabaName(speakerName, shortName);
  const nameColors = getCharacterNameColors(activeSpeakerId);

  const handleMainClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (isTyping) {
      setTypedState({ nonce: dialogueNonce, count: chars.length });
    } else if (e.detail === 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      onAdvance(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5);
    } else {
      onAdvance(e.clientX, e.clientY);
    }
  };

  return (
    <div
      className={`dlg-wrap dlg-style-${dialogueStyle}`}
      id="dialogueBoxContainer"
    >
      <div className="dlg-plate">
        {dialogueStyle === "grimoire" && (
          <>
            <span className="dlg-damask" aria-hidden="true" />
            <span className="dlg-inner-rule" aria-hidden="true">
              <span className="dlg-pin dlg-pin-tl" />
              <span className="dlg-pin dlg-pin-tr" />
              <span className="dlg-pin dlg-pin-bl" />
              <span className="dlg-pin dlg-pin-br" />
            </span>
            <span className="dlg-filigree dlg-filigree-tr" aria-hidden="true" />
            <span className="dlg-filigree dlg-filigree-bl" aria-hidden="true" />
          </>
        )}

        {dialogueStyle === "parchment" && (
          <>
            <span className="dlg-inner-rule" aria-hidden="true">
              <span className="dlg-pin dlg-pin-tl" />
              <span className="dlg-pin dlg-pin-tr" />
              <span className="dlg-pin dlg-pin-bl" />
              <span className="dlg-pin dlg-pin-br" />
            </span>
            <span className="dlg-filigree dlg-filigree-tr" aria-hidden="true" />
            <span className="dlg-filigree dlg-filigree-bl" aria-hidden="true" />
          </>
        )}

        {dialogueStyle === "inkstage" && (
          <span className="dlg-filigree dlg-filigree-tr" aria-hidden="true" />
        )}

        <div className="dlg-header">
          <div className="dlg-speaker-cluster">
            <span
              className="dlg-speaker-name"
              style={{ "--speaker-initial-color": nameColors.onDark } as CSSProperties}
            >
              <span className="dlg-name-crest">
                <span className="dlg-name-initial">{initial}</span>
              </span>
              <span className="dlg-name-rest">{rest}</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          className="dlg-text-btn"
          id="dialogueBoxBtn"
          aria-label={
            lang === "hk"
              ? `${speakerName}：${fullText}，${t.dialogueTapHint}`
              : lang === "ja"
                ? `${speakerName}：${fullText}、${t.dialogueTapHint}`
                : `${speakerName}: ${fullText}, ${t.dialogueTapHint}`
          }
          onClick={handleMainClick}
        >
          <span className="dlg-text">{displayText}</span>
        </button>

        {(dialogueStyle === "grimoire" || dialogueStyle === "inkstage") && (
          <span className="dlg-bottom-rule" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
