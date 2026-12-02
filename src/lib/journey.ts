import { photos, reasons } from "@/content";

export const STORAGE_KEY = "little-story-journey-v1";
export const TOTAL_STAGES = 6;

export type JourneyState = {
  stage: number;
  started: boolean;
  viewedPhotos: string[];
  quizSolved: boolean;
  openedReasons: number[];
  envelopeOpened: boolean;
  finalUnlocked: boolean;
};

export const initialState: JourneyState = {
  stage: 1,
  started: false,
  viewedPhotos: [],
  quizSolved: false,
  openedReasons: [],
  envelopeOpened: false,
  finalUnlocked: false,
};

export const photosDone = (s: JourneyState) => photos.every((p) => s.viewedPhotos.includes(p.id));
export const reasonsDone = (s: JourneyState) => reasons.every((_, i) => s.openedReasons.includes(i));

/** Highest stage the visitor has earned. */
export function maxStage(s: JourneyState): number {
  if (!s.started) return 1;
  if (!photosDone(s)) return 2;
  if (!s.quizSolved) return 3;
  if (!reasonsDone(s)) return 4;
  if (!(s.envelopeOpened && s.finalUnlocked)) return 5;
  return 6;
}

export function clampStage(s: JourneyState): JourneyState {
  const stage = Math.min(Math.max(1, Math.floor(s.stage) || 1), maxStage(s));
  return { ...s, stage };
}

export function parseState(raw: string | null): JourneyState {
  if (!raw) return initialState;
  try {
    const d = JSON.parse(raw) as Partial<JourneyState>;
    const s: JourneyState = {
      stage: typeof d.stage === "number" ? d.stage : 1,
      started: d.started === true,
      viewedPhotos: Array.isArray(d.viewedPhotos) ? d.viewedPhotos.filter((x) => typeof x === "string") : [],
      quizSolved: d.quizSolved === true,
      openedReasons: Array.isArray(d.openedReasons) ? d.openedReasons.filter((x) => typeof x === "number") : [],
      envelopeOpened: d.envelopeOpened === true,
      finalUnlocked: d.finalUnlocked === true && d.envelopeOpened === true,
    };
    return clampStage(s);
  } catch {
    return initialState;
  }
}
