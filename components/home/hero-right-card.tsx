export function HeroRightCard() {
  return (
    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
      <div className="w-full max-w-md rounded-3xl border border-white/8 bg-gradient-to-br from-white/5 via-white/2 to-white/5 p-5 sm:p-6 shadow-[0_30px_120px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <header className="mb-4 flex items-center justify-between text-xs text-zinc-300">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-white" />
            Today&apos;s Focus
          </span>
          <span className="text-[11px] text-zinc-400">Quick Task</span>
        </header>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="flex items-start justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <div>
              <p className="font-medium text-zinc-100">Design landing page</p>
              <p className="mt-1 text-[11px] text-zinc-400">
                Due today · High priority
              </p>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-medium text-white">
              In progress
            </span>
          </div>

          <div className="flex items-start justify-between rounded-2xl border border-white/5 bg-black/40 px-4 py-3">
            <div>
              <p className="font-medium text-zinc-100">Reply to client emails</p>
              <p className="mt-1 text-[11px] text-zinc-400">
                3 conversations pending
              </p>
            </div>
            <span className="mt-1 h-2 w-2 rounded-full bg-white" />
          </div>

          <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-black/40 px-4 py-3 text-[11px] text-zinc-400">
            <p className="mb-1 text-zinc-300">Add your next quick task…</p>
            <div className="flex items-center justify-between text-[11px] text-zinc-500">
              <span>Press Enter</span>
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-[2px] text-[10px] text-zinc-300">
                <span className="rounded bg-black/60 px-1.5 py-[1px]">⌘</span>
                <span className="rounded bg-black/60 px-1.5 py-[1px]">K</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

