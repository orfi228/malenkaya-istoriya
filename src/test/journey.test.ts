import { describe, expect, it } from "vitest";
import { clampStage, initialState, maxStage, parseState } from "@/lib/journey";

const all = { ...initialState, started: true, viewedPhotos: ["p1", "p2", "p3"], quizSolved: true, openedReasons: [0, 1, 2] };

describe("journey gating", () => {
  it("new visitor starts at stage 1", () => expect(maxStage(initialState)).toBe(1));
  it("photos gate the quiz", () => expect(maxStage({ ...all, viewedPhotos: ["p1", "p2"] })).toBe(2));
  it("quiz gates reasons", () => expect(maxStage({ ...all, quizSolved: false })).toBe(3));
  it("reasons gate envelope", () => expect(maxStage({ ...all, openedReasons: [0, 2] })).toBe(4));
  it("opened envelope alone does not unlock final", () => expect(maxStage({ ...all, envelopeOpened: true })).toBe(5));
  it("final needs envelope and open-letter press", () => expect(maxStage({ ...all, envelopeOpened: true, finalUnlocked: true })).toBe(6));
  it("stored stage is clamped to earned milestones", () => {
    expect(clampStage({ ...initialState, started: true, stage: 6 }).stage).toBe(2);
    expect(parseState(JSON.stringify({ stage: 6, finalUnlocked: true })).stage).toBe(1);
    expect(parseState("garbage").stage).toBe(1);
  });
});
