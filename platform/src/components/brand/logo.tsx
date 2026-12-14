import { cn } from "cn";

/** The ParallelMinds mark: the dark strokes follow the text colour, the teal stroke is the brand accent. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 568 547" aria-hidden className={cn("size-6", className)}>
      <path fill="currentColor" d="M81 227L261 383.5L293.5 355.976L326 328.451L119 148H0V547H81V227Z" />
      <path fill="currentColor" d="M332.5 286.5C331 286.5 278.5 240 278.5 240C305.167 230.5 358.1 198.8 356.5 148C354.9 97.2 314.167 82.1667 294 81H0V0H310.5C373.5 0 408.5 43.5 425.5 88.5C445.228 140.72 430.167 193.5 417.5 214.5L375 250.5C375 250.5 334 286.5 332.5 286.5Z" />
      <path fill="var(--brand)" d="M568 546.5H495V272.5L310.5 428.5L285.75 405.75L261 383L293.5 355.476L326 327.951L568 123V546.5Z" />
    </svg>
  );
}

export function Logo({ className, caption = "Client platform" }: { className?: string; caption?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Mark className="size-7" />
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-tight">ParallelMinds</span>
        <span className="mt-1 block font-mono text-[9px] tracking-[0.18em] uppercase opacity-60">{caption}</span>
      </span>
    </span>
  );
}
