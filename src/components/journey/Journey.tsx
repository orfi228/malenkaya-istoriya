import { useCallback, useEffect, useRef, useState } from "react";
import { STORAGE_KEY, TOTAL_STAGES, clampStage, initialState, maxStage, parseState, type JourneyState } from "@/lib/journey";
import { Envelope, Final, Gallery, Opening, Quiz, Reasons } from "./Stages";
import { MusicControl } from "./Music";
import { GhostButton } from "./ui";

export function Journey() {
  const [state, setState] = useState<JourneyState>(initialState);
  const [ready, setReady] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    setState(parseState(localStorage.getItem(STORAGE_KEY)));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, ready]);

  const update = useCallback((f: (s: JourneyState) => JourneyState) => setState((s) => f(s)), []);
  const go = (stage: number) => {
    setState((s) => clampStage({ ...s, stage }));
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
  };
  const next = () => setState((s) => {
    const n = s.stage === 1 ? { ...s, started: true } : s;
    window.scrollTo({ top: 0 });
    return clampStage({ ...n, stage: n.stage + 1 });
  });

  const stage = state.stage;
  const reached = maxStage(state);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 pt-5 sm:px-8">
        <div className="w-24">
          {stage > 1 && <GhostButton onClick={() => go(stage - 1)} className="-ml-3">← Назад</GhostButton>}
        </div>
        <ol aria-label={`Глава ${stage} из ${TOTAL_STAGES}`} className="flex items-center gap-2.5">
          {Array.from({ length: TOTAL_STAGES }, (_, i) => i + 1).map((n) => (
            <li key={n} aria-current={n === stage ? "step" : undefined}
              className={`h-1.5 rounded-full transition-all duration-500 ${n === stage ? "w-6 bg-primary" : n <= reached ? "w-1.5 bg-primary/45" : "w-1.5 bg-border"}`} />
          ))}
        </ol>
        <div className="flex w-24 justify-end">
          {stage > 1 && <GhostButton onClick={() => setConfirming(true)} className="-mr-3 text-xs">Сначала</GhostButton>}
        </div>
      </header>

      {confirming && (
        <div role="alertdialog" aria-labelledby="restart-q" className="reveal mx-auto mt-4 max-w-sm rounded-md border border-border bg-card p-4 text-center shadow-soft"
          onKeyDown={(e) => e.key === "Escape" && setConfirming(false)}>
          <p id="restart-q" className="text-sm">Начать всё с самого начала? Прогресс сбросится.</p>
          <div className="mt-3 flex justify-center gap-2">
            <GhostButton autoFocus onClick={() => setConfirming(false)}>Отмена</GhostButton>
            <button className="min-h-11 rounded-full border border-primary px-4 text-sm text-primary transition hover:bg-accent"
              onClick={() => { localStorage.removeItem(STORAGE_KEY); setState(initialState); setConfirming(false); window.scrollTo({ top: 0 }); }}>
              Да, сначала
            </button>
          </div>
        </div>
      )}

      <main ref={main} tabIndex={-1} key={stage} className="mx-auto max-w-5xl px-5 pb-28 pt-12 outline-hidden sm:px-8 sm:pt-16">
        {!ready ? null : stage === 1 ? <Opening next={next} />
          : stage === 2 ? <Gallery state={state} update={update} next={next} />
          : stage === 3 ? <Quiz state={state} update={update} next={next} />
          : stage === 4 ? <Reasons state={state} update={update} next={next} />
          : stage === 5 ? <Envelope state={state} update={update} next={next} />
          : stage === 6 && state.finalUnlocked ? <Final /> : null}
      </main>
      <MusicControl reading={stage === 6} />
    </div>
  );
}
