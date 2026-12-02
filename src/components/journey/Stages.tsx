import { useEffect, useRef, useState } from "react";
import { letter, photos, quiz, reasons, type Photo } from "@/content";
import type { JourneyState } from "@/lib/journey";
import { photosDone, reasonsDone } from "@/lib/journey";
import { ChapterHeader, GhostButton, Heart, PrimaryButton } from "./ui";

type P = { state: JourneyState; update: (f: (s: JourneyState) => JourneyState) => void; next: () => void };

export function Opening({ next }: { next: () => void }) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Heart className="heartbeat h-9 w-9 text-primary" />
      <h1 className="reveal mt-8 max-w-2xl font-serif text-4xl leading-[1.15] text-foreground sm:text-5xl lg:text-6xl">
        У меня есть кое-что особенное для тебя...
      </h1>
      <p className="reveal reveal-2 mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
        Но сначала тебе предстоит открыть несколько маленьких сюрпризов ♡
      </p>
      <PrimaryButton className="reveal reveal-3 mt-10" onClick={next}>
        Начать наше маленькое приключение
      </PrimaryButton>
    </section>
  );
}

function PhotoDialog({ photo, onClose }: { photo: Photo | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (photo && !d.open) d.showModal();
    if (!photo && d.open) d.close();
  }, [photo]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="photo-caption"
      className="photo-dialog m-auto w-[min(92vw,34rem)] rounded-lg bg-card p-0 text-card-foreground shadow-lifted backdrop:bg-foreground/40"
    >
      {photo && (
        <figure className="p-4 sm:p-6">
          <img src={photo.src} alt={photo.alt} className="aspect-[4/5] w-full rounded-sm object-cover" />
          <figcaption id="photo-caption" className="mt-5 text-center font-serif text-lg italic leading-relaxed">
            {photo.caption}
          </figcaption>
          <div className="mt-5 flex justify-center">
            <PrimaryButton onClick={onClose} autoFocus>Закрыть</PrimaryButton>
          </div>
        </figure>
      )}
    </dialog>
  );
}

export function Gallery({ state, update, next }: P) {
  const [open, setOpen] = useState<Photo | null>(null);
  const tilts = ["-rotate-2", "rotate-1 sm:translate-y-6", "-rotate-1"];
  return (
    <section>
      <ChapterHeader n={2} title="Наши воспоминания">Нажми на каждое фото — у каждого есть своя маленькая история.</ChapterHeader>
      <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-10 px-4 sm:grid-cols-3 sm:gap-6">
        {photos.map((p, i) => {
          const seen = state.viewedPhotos.includes(p.id);
          return (
            <li key={p.id} className={`reveal mx-auto w-full max-w-[17rem] ${tilts[i % 3] ?? ""}`} style={{ animationDelay: `${i * 120}ms` }}>
              <button
                onClick={() => {
                  setOpen(p);
                  update((s) => (s.viewedPhotos.includes(p.id) ? s : { ...s, viewedPhotos: [...s.viewedPhotos, p.id] }));
                }}
                className="group block w-full rounded-sm bg-card p-3 pb-12 text-left shadow-soft transition hover:-translate-y-1 hover:shadow-lifted"
                aria-label={`Открыть фото: ${p.alt}${seen ? " (просмотрено)" : ""}`}
              >
                <img src={p.src} alt={p.alt} className="aspect-[4/5] w-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
                <span className="mt-3 flex items-center justify-between font-serif text-sm italic text-muted-foreground">
                  <span>№ {i + 1}</span>
                  {seen ? <Heart className="h-4 w-4 text-primary" /> : <span className="text-xs not-italic tracking-wider">нажми</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-12 text-center text-sm text-muted-foreground" aria-live="polite">
        Открыто {state.viewedPhotos.filter((id) => photos.some((p) => p.id === id)).length} из {photos.length}
      </p>
      {photosDone(state) && (
        <div className="reveal mt-6 flex justify-center"><PrimaryButton onClick={next}>Идём дальше ♡</PrimaryButton></div>
      )}
      <PhotoDialog photo={open} onClose={() => setOpen(null)} />
    </section>
  );
}

export function Quiz({ state, update, next }: P) {
  const [picked, setPicked] = useState<string | null>(state.quizSolved ? quiz.correctId : null);
  const wrong = picked !== null && picked !== quiz.correctId;
  return (
    <section>
      <ChapterHeader n={3} title="Маленький вопрос">{quiz.question}</ChapterHeader>
      <div role="radiogroup" aria-label="Варианты ответа" className="mx-auto mt-10 grid max-w-md gap-3 px-2">
        {quiz.options.map((o) => {
          const sel = picked === o.id;
          return (
            <button
              key={o.id}
              role="radio"
              aria-checked={sel}
              onClick={() => {
                setPicked(o.id);
                if (o.id === quiz.correctId) update((s) => ({ ...s, quizSolved: true }));
              }}
              className={`min-h-14 rounded-md border px-5 py-3 text-left font-serif text-lg transition ${sel ? (o.id === quiz.correctId ? "border-primary bg-accent" : "border-border bg-muted") : "border-border bg-card hover:border-primary/60"}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <div className="mt-8 min-h-16 text-center" aria-live="polite">
        {state.quizSolved && picked === quiz.correctId && <p className="reveal font-serif text-xl italic text-primary">{quiz.correctMessage}</p>}
        {wrong && <p key={picked} className="reveal text-muted-foreground">{quiz.retryMessage}</p>}
      </div>
      {state.quizSolved && <div className="flex justify-center"><PrimaryButton onClick={next}>Дальше ♡</PrimaryButton></div>}
    </section>
  );
}

export function Reasons({ state, update, next }: P) {
  return (
    <section>
      <ChapterHeader n={4} title="Почему я тебя люблю">Открой каждую карточку.</ChapterHeader>
      <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {reasons.map((r, i) => {
          const open = state.openedReasons.includes(i);
          return (
            <li key={r.title}>
              <button
                aria-expanded={open}
                onClick={() => update((s) => (s.openedReasons.includes(i) ? s : { ...s, openedReasons: [...s.openedReasons, i] }))}
                className={`flex h-full min-h-44 w-full flex-col rounded-md border bg-card p-6 text-left shadow-soft transition ${open ? "border-primary/50" : "border-border hover:-translate-y-0.5"}`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-serif text-xl leading-snug">{r.title}</span>
                  <Heart className={`mt-1 h-4 w-4 shrink-0 transition ${open ? "text-primary" : "text-border"}`} />
                </span>
                <span className={`reason-body grid transition-all duration-500 ${open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden leading-relaxed text-muted-foreground">{r.message}</span>
                </span>
                {!open && <span className="mt-auto pt-6 text-xs uppercase tracking-[0.2em] text-primary">открыть</span>}
              </button>
            </li>
          );
        })}
      </ul>
      {reasonsDone(state) && <div className="reveal mt-10 flex justify-center"><PrimaryButton onClick={next}>Дальше ♡</PrimaryButton></div>}
    </section>
  );
}

export function Envelope({ state, update, next }: P) {
  const open = state.envelopeOpened;
  return (
    <section className="text-center">
      <ChapterHeader n={5} title="Кажется, самое главное впереди...">Я приготовил для тебя кое-что особенное.</ChapterHeader>
      <button
        onClick={() => update((s) => ({ ...s, envelopeOpened: true }))}
        aria-label={open ? "Конверт открыт" : "Открыть конверт"}
        aria-pressed={open}
        className={`envelope mx-auto mt-12 block ${open ? "is-open" : ""}`}
      >
        <span className="env-back" />
        <span className="env-paper"><span className="font-serif text-sm italic text-muted-foreground">для тебя</span></span>
        <span className="env-front" />
        <span className="env-flap" />
        <span className="env-seal"><Heart className="h-4 w-4" /></span>
      </button>
      {!open && <p className="mt-6 text-sm text-muted-foreground">Нажми на конверт</p>}
      {open && (
        <div className="reveal mt-8">
          <p className="font-serif text-xl italic text-foreground">Это письмо я написал специально для тебя ♡</p>
          <PrimaryButton className="mt-8" onClick={() => { update((s) => ({ ...s, finalUnlocked: true })); next(); }}>
            Открыть письмо
          </PrimaryButton>
        </div>
      )}
    </section>
  );
}

export function Final() {
  const [run, setRun] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const finalPhotos = letter.photoIds.map((id) => photos.find((p) => p.id === id)).filter((p): p is Photo => !!p);
  return (
    <article key={run} ref={top} className="mx-auto max-w-5xl scroll-mt-20">
      <div className="text-center">
        <Heart className="slow-reveal mx-auto h-6 w-6 text-primary" />
        <h1 className="slow-reveal mt-6 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: "300ms" }}>
          {letter.heading}
        </h1>
      </div>
      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:items-start">
        <div className="flex justify-center gap-4 lg:sticky lg:top-24 lg:flex-col lg:items-center">
          {finalPhotos.map((p, i) => (
            <figure key={p.id} className={`slow-reveal w-[44%] max-w-60 bg-card p-2 pb-6 shadow-soft lg:w-60 ${i % 2 ? "rotate-2" : "-rotate-2"}`} style={{ animationDelay: `${700 + i * 300}ms` }}>
              <img src={p.src} alt={p.alt} className="aspect-[4/5] w-full object-cover" />
            </figure>
          ))}
        </div>
        <div className="paper rounded-md border border-border bg-card px-6 py-10 shadow-soft sm:px-12">
          {letter.paragraphs.map((t, i) => (
            <p key={i} className="slow-reveal mb-6 font-serif text-[1.15rem] leading-[1.85] text-foreground first-letter:text-primary" style={{ animationDelay: `${1200 + i * 700}ms` }}>
              {t}
            </p>
          ))}
          <p className="slow-reveal mt-10 text-right font-serif text-xl italic text-primary" style={{ animationDelay: `${1200 + letter.paragraphs.length * 700}ms` }}>
            {letter.signature}
          </p>
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <GhostButton
          onClick={() => {
            setRun((r) => r + 1);
            requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
          }}
        >
          ↺ Прочитать ещё раз
        </GhostButton>
      </div>
    </article>
  );
}
