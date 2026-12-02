import { useEffect, useRef, useState } from "react";

const tracks = [
  { title: "Этот момент", src: "/music/etot-moment.mp3" },
  { title: "Твои глаза", src: "/music/tvoi-glaza.mp3" },
  { title: "Рядом с тобой", src: "/music/ryadom-s-toboy.mp3" },
  { title: "24 на 7", src: "/music/24-na-7.mp3" },
];

export function MusicControl({ reading }: { reading: boolean }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(25);
  const [error, setError] = useState(false);

  const effectiveVolume = (volume / 100) * (reading ? 0.48 : 1);

  useEffect(() => {
    if (audio.current) audio.current.volume = effectiveVolume;
  }, [effectiveVolume]);

  useEffect(() => () => audio.current?.pause(), []);

  const ensureAudio = () => {
    if (!audio.current) {
      const a = new Audio(tracks[trackIndex].src);
      a.loop = true;
      a.volume = effectiveVolume;
      a.addEventListener("error", () => { setError(true); setPlaying(false); });
      audio.current = a;
    }
    return audio.current;
  };

  const toggle = async () => {
    setError(false);
    const a = ensureAudio();
    if (playing) { a.pause(); setPlaying(false); return; }
    try { await a.play(); setPlaying(true); } catch { setError(true); setPlaying(false); }
  };

  const changeTrack = async (nextIndex: number) => {
    setTrackIndex(nextIndex);
    setError(false);
    const a = audio.current;
    if (!a) return;
    const wasPlaying = playing;
    a.pause();
    a.src = tracks[nextIndex].src;
    a.load();
    if (wasPlaying) {
      try { await a.play(); } catch { setError(true); setPlaying(false); }
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex w-64 max-w-[calc(100vw-2rem)] flex-col items-end gap-2">
      {error && (
        <p role="status" className="rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground shadow-soft">
          Не удалось воспроизвести музыку. Попробуй нажать ещё раз ♡
        </p>
      )}
      <div className="w-full rounded-xl border border-border bg-card/95 p-3 shadow-soft backdrop-blur">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="min-w-0 truncate text-xs font-medium text-foreground">{tracks[trackIndex].title}</span>
          <div className="flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => void changeTrack((trackIndex + tracks.length - 1) % tracks.length)} aria-label="Предыдущий трек" className="rounded-md p-1.5 text-muted-foreground hover:bg-muted" disabled={trackIndex === 0}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
            </button>
            <button type="button" onClick={toggle} aria-pressed={playing} aria-label={playing ? "Пауза музыки" : "Включить музыку"} className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              {playing ? <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg> : <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>}
            </button>
            <button type="button" onClick={() => void changeTrack((trackIndex + 1) % tracks.length)} aria-label="Следующий трек" className="rounded-md p-1.5 text-muted-foreground hover:bg-muted">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
            </button>
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><path d="M4 10v4h4l5 4V6l-5 4H4z" /><path d="M17 9a5 5 0 0 1 0 6" /></svg>
          <input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Громкость музыки" className="w-full accent-primary" />
          <span className="w-8 text-right tabular-nums">{volume}%</span>
        </label>
      </div>
    </div>
  );
}
