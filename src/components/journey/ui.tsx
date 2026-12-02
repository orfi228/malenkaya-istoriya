import type { ButtonHTMLAttributes, ReactNode } from "react";

export function PrimaryButton({ className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...p}
      className={`inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-[0.95rem] font-medium tracking-wide text-primary-foreground shadow-soft transition hover:bg-primary/90 active:scale-[0.98] disabled:opacity-50 ${className}`}
    />
  );
}

export function GhostButton({ className = "", ...p }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...p}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground transition hover:text-foreground ${className}`}
    />
  );
}

export function ChapterHeader({ n, title, children }: { n: number; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="reveal mx-auto max-w-xl text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-primary">Глава {n}</p>
      <h2 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">{title}</h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3 text-primary/70" aria-hidden>
        <span className="h-px w-10 bg-border" />✦<span className="h-px w-10 bg-border" />
      </div>
      {children && <p className="mt-5 text-[0.98rem] leading-relaxed text-muted-foreground">{children}</p>}
    </header>
  );
}

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 21s-7.5-4.6-9.6-9.2C1 8.6 3 5 6.4 5c2 0 3.4 1.1 4.1 2.4h3C14.2 6.1 15.6 5 17.6 5 21 5 23 8.6 21.6 11.8 19.5 16.4 12 21 12 21z" />
    </svg>
  );
}
