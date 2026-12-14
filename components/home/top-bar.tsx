import Link from "next/link";

export function HomeTopBar() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 shadow-sm backdrop-blur">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/90 shadow-lg shadow-cyan-500/40">
          <span className="text-sm font-semibold text-black">Q</span>
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-foreground">
            Quick Task
          </span>
          <span className="text-[11px] text-muted-foreground">
            Capture. Prioritize. Ship.
          </span>
        </div>
      </div>

      <Link
        href="/auth/login"
        className="rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm font-medium text-foreground shadow-sm hover:bg-accent transition-colors"
      >
        Login
      </Link>
    </header>
  );
}

