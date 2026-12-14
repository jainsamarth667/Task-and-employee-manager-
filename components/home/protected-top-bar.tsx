"use client";

import { useState } from "react";
import { LogoutButton } from "@/components/logout-button";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Sidebar } from "@/components/sidebar";

export function ProtectedTopBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden h-8 w-8 p-0 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-white/5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>

          {/* Logo and branding */}
          <div className="flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-4 py-1.5 shadow-sm backdrop-blur">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg dark:bg-black">
              <span className="text-sm font-semibold text-black dark:text-white">Q</span>
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Quick Task
              </span>
              <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                You&apos;re signed in to your workspace
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <LogoutButton />
        </div>
      </header>

      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative">
            <div className="w-80 max-w-[90vw]">
              <Sidebar />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

