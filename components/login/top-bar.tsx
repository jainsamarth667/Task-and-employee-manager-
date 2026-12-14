import Link from "next/link";

export function LoginTopBar() {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 shadow-sm backdrop-blur">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500 shadow-lg shadow-cyan-500/40">
          <span className="text-sm font-semibold text-black">Q</span>
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold">Quick Task</span>
          <span className="text-[11px] text-zinc-400">Sign in to continue</span>
        </div>
      </div>

      <Link
        href="/"
        className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-zinc-100 shadow-sm hover:border-cyan-400 hover:text-white hover:bg-white/10 transition-colors"
      >
        Back
      </Link>
    </header>
  );
}

