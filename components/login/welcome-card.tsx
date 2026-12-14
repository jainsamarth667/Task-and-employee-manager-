export function LoginWelcomeCard() {
  return (
    <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-xl lg:w-1/2">
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1 text-xs font-medium text-emerald-300">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Secure authentication
      </div>

      <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
        Welcome back.
      </h1>
      <p className="mt-3 max-w-md text-sm sm:text-base text-zinc-300">
        Sign in to access your tasks, keep progress synced, and stay focused.
      </p>

      <ul className="mt-6 space-y-3 text-sm text-zinc-300">
        <li className="flex items-start gap-3">
          <span className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />
          Fast sign-in with GitHub.
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-2 h-2 w-2 rounded-full bg-cyan-400" />
          Protected routes via the AuthGuard.
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400" />
          Works great on mobile and desktop.
        </li>
      </ul>
    </div>
  );
}

