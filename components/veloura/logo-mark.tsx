import { Coffee } from "lucide-react";

type LogoMarkProps = {
  compact?: boolean;
};

export function LogoMark({ compact = false }: LogoMarkProps) {
  return (
    <div className="inline-flex items-center gap-2">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[color:var(--border)] bg-[color:var(--glass)] shadow-[var(--soft-shadow)] backdrop-blur-xl">
        <Coffee className="h-4 w-4 text-[color:var(--accent)]" aria-hidden />
      </span>
      <div className="leading-none">
        <p className="font-display text-[1.3rem] tracking-wide text-[color:var(--text-strong)]">
          Veloura
        </p>
        {!compact ? (
          <p className="mt-1 text-[0.6rem] uppercase tracking-[0.26em] text-[color:var(--text-soft)]">
            Coffee House
          </p>
        ) : null}
      </div>
    </div>
  );
}
