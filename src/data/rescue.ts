import type { FilterDuration, MomentTask, SharePayload, TaskContext } from "./types";

export function filterMatchingTasks(
  tasks: MomentTask[],
  maxDuration: FilterDuration,
  context: TaskContext
): MomentTask[] {
  return tasks.filter((task) => {
    if (task.done) return false;
    if (task.dur > maxDuration) return false;
    if (context === "anywhere" && task.ctx === "home") return false;
    return true;
  });
}

export function pickCurrentTask(matches: MomentTask[], offset: number): { task: MomentTask; index: number } | null {
  if (matches.length === 0) return null;
  const safeOffset = ((offset % matches.length) + matches.length) % matches.length;
  return { task: matches[safeOffset], index: safeOffset };
}

export function isValidHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^https?:\/\/\S+$/i.test(trimmed);
}

export function parseShareTargetParams(search: string): SharePayload | null {
  const params = new URLSearchParams(search);
  const rawTitle = (params.get("share_title") ?? "").trim();
  const rawText = (params.get("share_text") ?? "").trim();
  const rawUrl = (params.get("share_url") ?? "").trim();

  if (!rawTitle && !rawText && !rawUrl) return null;

  const urlMatch = rawUrl || rawText.match(/https?:\/\/\S+/i)?.[0] || "";
  const title = rawTitle || rawText.replace(urlMatch, "").trim() || urlMatch;
  return { title, url: urlMatch };
}
