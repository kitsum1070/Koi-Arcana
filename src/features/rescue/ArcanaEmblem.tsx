interface Props {
  kind: "teacup" | "book" | "quill" | "compass" | "lantern" | "hourglass";
}

export function ArcanaEmblem({ kind }: Props) {
  return (
    <svg
      className="arcana-emblem-svg"
      viewBox="0 0 96 96"
      width={68}
      height={68}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="41" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1" />
      <circle cx="48" cy="48" r="34" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.9" strokeDasharray="3 3" />
      {kind === "teacup" && (
        <g stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M26 44h36v10c0 10-8 18-18 18s-18-8-18-18V44z" />
          <path d="M62 47h5a6 6 0 0 1 0 12h-6" />
          <path d="M22 72h44" />
          <path d="M36 37c0-4 3-5 3-9" strokeOpacity="0.82" />
          <path d="M45 36c0-4 3-5 3-10" strokeOpacity="0.9" />
          <path d="M54 38c0-3 2-4 2-7" strokeOpacity="0.72" />
        </g>
      )}
      {kind === "book" && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M48 34c-7-5-16-6-24-3v32c8-3 17-2 24 3 7-5 16-6 24-3V31c-8-3-17-2-24 3z" />
          <path d="M48 34v32" />
          <path d="M31 41h10M31 48h10M55 41h10M55 48h10" strokeOpacity="0.7" />
        </g>
      )}
      {kind === "quill" && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M66 26C52 28 37 40 31 61l-4 11 11-4c21-6 33-21 28-42z" />
          <path d="M64 28L31 61" />
          <path d="M24 72h38" strokeOpacity="0.6" />
        </g>
      )}
      {kind === "compass" && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="48" cy="48" r="22" />
          <polygon points="48,31 54,48 48,65 42,48" fill="currentColor" fillOpacity="0.22" />
          <circle cx="48" cy="48" r="2.5" fill="currentColor" />
        </g>
      )}
      {kind === "lantern" && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42 26h12M38 33h20l4 24H34l4-24zM35 63h26" />
          <path d="M48 40c4 5 5 8 0 13-5-5-4-8 0-13z" fill="currentColor" fillOpacity="0.34" />
        </g>
      )}
      {kind === "hourglass" && (
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M34 26h28M34 70h28" />
          <path d="M36 26c0 12 12 16 12 22s-12 10-12 22" />
          <path d="M60 26c0 12-12 16-12 22s12 10 12 22" />
          <path d="M42 66h12l-6-7z" fill="currentColor" fillOpacity="0.45" />
        </g>
      )}
    </svg>
  );
}

export function pickArcanaEmblem(titleText: string, goalId: string | null, fromShelf?: boolean) {
  const s = titleText.toLowerCase();
  if (fromShelf || s.includes("讀") || s.includes("読") || s.includes("書") || s.includes("記")) return "book" as const;
  if (s.includes("早餐") || s.includes("茶") || s.includes("吃") || s.includes("休") || s.includes("飲")) return "teacup" as const;
  if (s.includes("履歷") || s.includes("cv") || s.includes("寫") || s.includes("整理")) return "quill" as const;
  if (goalId === "g_english" || s.includes("英文") || s.includes("英語")) return "compass" as const;
  return "lantern" as const;
}
