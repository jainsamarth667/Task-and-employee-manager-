"use client";

import { cn } from "@/lib/utils";
import {
  ListTodo,
  Calendar,
  Clock,
  CheckCircle,
  Inbox,
  Settings,
  LayoutDashboard,
  ClipboardList,
  ChevronDown,
  ChevronRight,
  Users,
  FileText
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

export function Sidebar() {
  const pathname = usePathname();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(288); // Default width in pixels
  const [taskListExpanded, setTaskListExpanded] = useState(true); // Default expanded

  // Load saved width from localStorage
  useEffect(() => {
    const savedWidth = localStorage.getItem('sidebar-width');
    if (savedWidth) {
      setSidebarWidth(parseInt(savedWidth, 10));
    }
  }, []);

  // Save width to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('sidebar-width', sidebarWidth.toString());
  }, [sidebarWidth]);

  const menuItems = [
    { href: "/protected", label: "Dashboard", icon: LayoutDashboard, section: "main" },
    {
      href: "/protected/task-list",
      label: "Task List",
      icon: ClipboardList,
      section: "tasks",
      expandable: true,
      subItems: [
        { href: "/protected/task-list?filter=all", label: "All Tasks", icon: ClipboardList },
        { href: "/protected/task-list?filter=pending", label: "Pending", icon: Calendar },
        { href: "/protected/task-list?filter=in_progress", label: "In Progress", icon: Clock },
        { href: "/protected/task-list?filter=completed", label: "Completed", icon: CheckCircle },
      ]
    },
    { href: "/protected/users", label: "User List", icon: Users, section: "management" },
    { href: "/protected/audit-logs", label: "Audit Logs", icon: FileText, section: "management" },
    { href: "/protected", label: "Settings", icon: Settings, section: "views" },
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing || !sidebarRef.current) return;

    const newWidth = e.clientX - sidebarRef.current.getBoundingClientRect().left;
    const clampedWidth = Math.max(80, Math.min(400, newWidth)); // Min 80px, Max 400px
    setSidebarWidth(clampedWidth);
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    } else {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing]);

  return (
    <aside
      ref={sidebarRef}
      className={cn(
        "relative flex flex-col rounded-2xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_18px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl",
        "overflow-hidden transition-[width] duration-300 ease-out",
        // Always visible - responsive behavior handled by parent
      )}
      style={{ width: `${sidebarWidth}px` }}
    >
      {/* Header with icon and branding */}
      <div className="flex h-16 items-center justify-center border-b border-zinc-200 px-3 dark:border-zinc-700">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/90 shadow-lg shadow-cyan-500/40">
            <ListTodo className="h-5 w-5 text-black" />
          </div>
          {sidebarWidth > 200 && (
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Quick Task
              </span>
              <span className="text-xs text-zinc-600 dark:text-zinc-400">Workspace</span>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 space-y-2 px-3 py-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          const prevItem = menuItems[index - 1];
          const isExpandable = item.expandable;
          const hasSubItems = item.subItems && item.subItems.length > 0;

          return (
            <div key={item.href + item.label}>
              {/* Section divider */}
              {(!prevItem || prevItem.section !== item.section) && (
                <div className="mb-3 mt-6 px-2">
                  {sidebarWidth > 200 && (
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                      {item.section === "main" ? "Main" : item.section === "tasks" ? "Tasks" : item.section === "views" ? "Views" : item.section}
                    </span>
                  )}
                </div>
              )}

              {/* Main item */}
              {isExpandable ? (
                <button
                  onClick={() => setTaskListExpanded(!taskListExpanded)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 group",
                    "text-zinc-700 dark:text-zinc-300 justify-start",
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {sidebarWidth > 200 && (
                    <span className="truncate flex-1 text-left">
                      {item.label}
                    </span>
                  )}
                  {sidebarWidth > 200 && hasSubItems && (
                    <div className="ml-auto">
                      {taskListExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </div>
                  )}
                  {/* Tooltip when text is hidden */}
                  {sidebarWidth <= 200 && (
                    <span className="absolute left-full ml-2 px-2 py-1 bg-zinc-800 text-zinc-200 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.label}
                    </span>
                  )}
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 group",
                    isActive
                      ? "bg-white/20 text-white shadow-md border border-white/30"
                      : "text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100",
                    "justify-start",
                  )}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {sidebarWidth > 200 && (
                    <span className="truncate">
                      {item.label}
                    </span>
                  )}
                  {/* Tooltip when text is hidden */}
                  {sidebarWidth <= 200 && (
                    <span className="absolute left-full ml-2 px-2 py-1 bg-zinc-800 text-zinc-200 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.label}
                    </span>
                  )}
                </Link>
              )}

              {/* Sub-items */}
              {isExpandable && hasSubItems && taskListExpanded && (
                <div className="ml-6 mt-2 space-y-1">
                  {item.subItems.map((subItem) => {
                    const SubIcon = subItem.icon;
                    const isSubActive = pathname === subItem.href;

                    return (
                      <Link
                        key={subItem.href + subItem.label}
                        href={subItem.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white group",
                          isSubActive
                            ? "bg-white/20 text-white border border-white/30"
                            : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-300",
                          "justify-start",
                        )}
                      >
                        <SubIcon className="h-4 w-4 flex-shrink-0" />
                        {sidebarWidth > 200 && (
                          <span className="truncate text-xs">
                            {subItem.label}
                          </span>
                        )}
                        {/* Tooltip when text is hidden */}
                        {sidebarWidth <= 200 && (
                          <span className="absolute left-full ml-2 px-2 py-1 bg-zinc-800 text-zinc-200 text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                            {subItem.label}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Resize handle */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize hover:bg-cyan-500/50 transition-colors duration-200 group"
        onMouseDown={handleMouseDown}
      >
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-8 bg-white/20 group-hover:bg-cyan-400/70 rounded-full transition-colors duration-200" />
      </div>
    </aside>
  );
}


