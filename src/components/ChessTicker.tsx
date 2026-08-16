import { chessLine } from "@/lib/site";

export function ChessTicker() {
  const line = `${chessLine} ${chessLine}`;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.18]">
      <div className="chess-marquee font-serif text-[13vw] leading-[0.9] tracking-tight text-[var(--fg)]">
        {line}
      </div>
    </div>
  );
}
