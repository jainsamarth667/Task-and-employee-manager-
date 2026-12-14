import Link from "next/link";

export function HeroLeft() {
  return (
    <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-white" />
        Super-fast way to manage your tasks
      </div>

      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
          Stay on top
          <br />
          of your <span className="text-white">quick tasks</span>
          <br />
          every day.
        </h1>
        <p className="mx-auto max-w-xl text-sm sm:text-base text-zinc-300 lg:mx-0">
          Quick Task helps you capture, organize, and complete your to-dos in
          seconds. No clutter, no friction—just a focused workspace that keeps
          you moving.
        </p>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4 lg:justify-start">
        <Link
          href="/auth/login"
          className="w-full sm:w-auto rounded-full bg-white px-7 py-3 text-sm sm:text-base font-semibold text-black shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:bg-gray-200 transition-colors"
        >
          Get started – Login
        </Link>
        <p className="max-w-xs text-center text-[11px] sm:text-xs text-zinc-400 sm:text-left">
          No long setup. Sign in and start creating tasks instantly.
        </p>
      </div>
    </div>
  );
}

