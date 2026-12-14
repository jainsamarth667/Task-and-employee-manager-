"use client";

import { useSearchParams } from "next/navigation";
import { TasksTable } from "@/components/tasks-table";
import { Suspense } from "react";

function TaskListContent() {
  const searchParams = useSearchParams();
  const filter = (searchParams.get("filter") as "all" | "pending" | "in_progress" | "completed") || "all";
  const search = searchParams.get("search") || "";

  return (
    <div className="flex-1 w-full flex flex-col gap-12">
      <TasksTable initialFilter={filter} initialSearch={search} />
    </div>
  );
}

export default function TaskListPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 w-full flex flex-col gap-12">
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-600 dark:border-t-white" />
            <p className="text-zinc-500 dark:text-zinc-400">Loading tasks...</p>
          </div>
        </div>
      </div>
    }>
      <TaskListContent />
    </Suspense>
  );
}

