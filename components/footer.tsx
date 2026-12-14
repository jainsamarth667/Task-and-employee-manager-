"use client";

import { ThemeSwitcher } from "@/components/theme-switcher";

export function Footer() {
  return (
    <footer className="mt-auto flex flex-col items-center justify-between gap-4 border-t border-border py-6 sm:flex-row sm:py-8">
      <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:text-left">
        <p className="text-xs sm:text-sm text-muted-foreground">
          Powered by{" "}
          <a
            href="https://supabase.com/?utm_source=create-next-app&utm_medium=template&utm_term=nextjs"
            target="_blank"
            className="font-semibold text-foreground hover:text-cyan-500 transition-colors underline-offset-4 hover:underline"
            rel="noreferrer"
          >
            Supabase
          </a>
        </p>
        <span className="hidden text-muted-foreground/60 sm:inline">•</span>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Built with{" "}
          <a
            href="https://nextjs.org/"
            target="_blank"
            className="font-semibold text-foreground hover:text-cyan-500 transition-colors underline-offset-4 hover:underline"
            rel="noreferrer"
          >
            Next.js
          </a>
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground">Theme:</span>
        <div className="rounded-lg border border-border bg-card/60 p-1">
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
