type LogoMarkProps = {
  compact?: boolean;
};

export function LogoMark({ compact = false }: LogoMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 leading-none">
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-[color:var(--accent)]" aria-hidden>
        <path
          d="M12 3c3.8 0 7 3.13 7 7s-3.2 11-7 11-7-7.13-7-11 3.2-7 7-7Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <path
          d="M11 5.5c2.4 2.3 2.4 10.7 0 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <span className="font-display text-[1.35rem] tracking-[0.01em] text-[color:var(--text-strong)]">
        Veloura
      </span>

      {!compact ? (
        <span className="text-[0.58rem] uppercase tracking-[0.2em] text-[color:var(--text-soft)]">
          Coffee House
        </span>
      ) : null}
    </span>
  );
}
