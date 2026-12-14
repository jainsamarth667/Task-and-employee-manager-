"use client";

import { useState, useEffect, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, Edit, Trash2, Calendar, Filter, ArrowUpDown, X } from "lucide-react";
import { format } from "date-fns";

interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  due_date: string;
  created_at: string;
  updated_at: string;
}

type FilterStatus = "all" | "pending" | "in_progress" | "completed";
type SortOption = "newest" | "oldest" | "priority-high" | "priority-low" | "due-date";

interface TasksTableProps {
  initialFilter?: FilterStatus;
  initialSearch?: string;
}

export function TasksTable({ initialFilter = "all", initialSearch = "" }: TasksTableProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    status: "pending" | "in_progress" | "completed";
    priority: "low" | "medium" | "high";
    due_date: string;
  }>({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    due_date: "",
  });
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>(initialFilter);
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const supabase = createClient();

  // Filter and sort tasks
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    // Filter by status
    if (filterStatus !== "all") {
      result = result.filter((task) => task.status === filterStatus);
    }

    // Sort tasks
    switch (sortBy) {
      case "newest":
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case "oldest":
        result.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
        break;
      case "priority-high":
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        result.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        break;
      case "priority-low":
        const priorityOrderLow = { high: 3, medium: 2, low: 1 };
        result.sort((a, b) => priorityOrderLow[a.priority] - priorityOrderLow[b.priority]);
        break;
      case "due-date":
        result.sort((a, b) => {
          if (!a.due_date) return 1;
          if (!b.due_date) return -1;
          return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
        });
        break;
    }

    return result;
  }, [tasks, searchQuery, filterStatus, sortBy]);

  // Get task counts for filter tabs
  const taskCounts = useMemo(() => {
    return {
      all: tasks.length,
      pending: tasks.filter((t) => t.status === "pending").length,
      in_progress: tasks.filter((t) => t.status === "in_progress").length,
      completed: tasks.filter((t) => t.status === "completed").length,
    };
  }, [tasks]);

  const logAuditEvent = async (action: string, entityId: string, oldValues?: any, newValues?: any) => {
    try {
      if (!currentUser) return;

      await supabase.from("audit_logs").insert([
        {
          user_id: currentUser.id,
          action,
          entity_type: "task",
          entity_id: entityId,
          old_values: oldValues,
          new_values: newValues,
        },
      ]);
    } catch (error) {
      console.error("Error logging audit event:", error);
      // Don't throw error to avoid breaking the main functionality
    }
  };

  const getCurrentUser = async () => {
    try {
      setLoadError(null);
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      setCurrentUser(user);
      if (user) {
        fetchTasks(user.id);
      } else {
        setLoading(false);
      }
    } catch (error) {
      console.error("Error getting current user:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Unable to reach Supabase. Check your internet/DNS/VPN and Supabase URL.";
      setLoadError(message);
      setLoading(false);
    }
  };

  const fetchTasks = async (userId?: string) => {
    try {
      let query = supabase.from("tasks").select("*").order("created_at", { ascending: false });

      if (userId) {
        query = query.eq("user_id", userId);
      }

      const { data, error } = await query;

      if (error) {
        console.error("Error fetching tasks:", error);
        // Check if table exists
        if (error.message.includes("relation") && error.message.includes("does not exist")) {
          console.error("Tasks table does not exist! Please run the database migration.");
          alert("Database table 'tasks' does not exist. Please run the migration: database/migrations/001_create_tasks_table.sql");
        }
        throw error;
      }
      setTasks(data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      if (error instanceof Error) {
        console.error("Error message:", error.message);
        console.error("Error stack:", error.stack);
      } else {
        console.error("Error type:", typeof error);
        console.error("Error value:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("Current user:", currentUser);
    console.log("Form data:", formData);

    try {
      if (editingTask) {
        // Update existing task
        const oldValues = {
          title: editingTask.title,
          description: editingTask.description,
          status: editingTask.status,
          priority: editingTask.priority,
          due_date: editingTask.due_date,
        };

        const { error } = await supabase
          .from("tasks")
          .update({
            title: formData.title,
            description: formData.description,
            status: formData.status,
            priority: formData.priority,
            due_date: formData.due_date || null,
          })
          .eq("id", editingTask.id);

        if (error) throw error;

        // Log audit event
        await logAuditEvent("update", editingTask.id, oldValues, {
          title: formData.title,
          description: formData.description,
          status: formData.status,
          priority: formData.priority,
          due_date: formData.due_date,
        });
      } else {
        // Create new task
        if (!currentUser) {
          console.error("No current user found!");
          throw new Error("User not authenticated");
        }

        console.log("Creating task with user_id:", currentUser.id);

        const insertPayload = {
          title: formData.title,
          description: formData.description,
          status: formData.status,
          priority: formData.priority,
          due_date: formData.due_date || null,
          user_id: currentUser.id,
        };

        const { data: insertData, error } = await supabase
          .from("tasks")
          .insert(insertPayload)
          .select()
          .single();

        if (error) {
          console.error("Insert error:", error);
          throw error;
        }

        console.log("Task created successfully:", insertData);

        // Log audit event
        if (insertData) {
          await logAuditEvent("create", insertData.id, null, {
            title: formData.title,
            description: formData.description,
            status: formData.status,
            priority: formData.priority,
            due_date: formData.due_date,
          });
        }
      }

      setIsDialogOpen(false);
      setEditingTask(null);
      resetForm();
      fetchTasks(currentUser?.id);
    } catch (error) {
      console.error("Error saving task:", error);
      if (error instanceof Error) {
        alert(`Error saving task: ${error.message}`);
      } else {
        alert("Error saving task: An unknown error occurred");
      }
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      due_date: task.due_date || "",
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      // Get task data before deletion for audit logging
      const { data: taskData, error: fetchError } = await supabase
        .from("tasks")
        .select("*")
        .eq("id", id)
        .single();

      if (fetchError) throw fetchError;

      const { error } = await supabase.from("tasks").delete().eq("id", id);
      if (error) throw error;

      // Log audit event
      if (taskData) {
        await logAuditEvent("delete", id, {
          title: taskData.title,
          description: taskData.description,
          status: taskData.status,
          priority: taskData.priority,
          due_date: taskData.due_date,
        }, null);
      }

      fetchTasks(currentUser?.id);
    } catch (error) {
      console.error("Error deleting task:", error);
      if (error instanceof Error) {
        alert(`Error deleting task: ${error.message}`);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      status: "pending",
      priority: "medium",
      due_date: "",
    });
  };

  const clearSearch = () => {
    setSearchQuery("");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "in_progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      case "low":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      default:
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  if (!loading && loadError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
        <div className="font-medium">Couldn&apos;t load tasks</div>
        <div className="mt-1 opacity-90">{loadError}</div>
        <div className="mt-2 opacity-80">
          Verify <code className="rounded bg-black/5 px-1 py-0.5 dark:bg-white/10">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
          and your key in <code className="rounded bg-black/5 px-1 py-0.5 dark:bg-white/10">.env.local</code>.
        </div>
      </div>
    );
  }

  if (loading || !currentUser) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600 dark:border-zinc-600 dark:border-t-white" />
          <p className="text-zinc-500 dark:text-zinc-400">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Tasks
        </h2>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => {
                setEditingTask(null);
                resetForm();
              }}
              className="bg-black hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-200 dark:text-black"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] max-w-[95vw]">
            <DialogHeader>
              <DialogTitle>
                {editingTask ? "Edit Task" : "Add New Task"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  required
                  placeholder="Enter task title"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={3}
                  placeholder="Enter task description"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={formData.status}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, status: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Priority</label>
                  <Select
                    value={formData.priority}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, priority: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Due Date</label>
                <Input
                  type="date"
                  value={formData.due_date}
                  onChange={(e) =>
                    setFormData({ ...formData, due_date: e.target.value })
                  }
                />
              </div>
              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                  className="w-full sm:w-auto"
                >
                  Cancel
                </Button>
                <Button type="submit" className="w-full sm:w-auto">
                  {editingTask ? "Update" : "Create"} Task
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl w-fit max-w-full">
        {[
          { key: "all", label: "All" },
          { key: "pending", label: "Pending" },
          { key: "in_progress", label: "In Progress" },
          { key: "completed", label: "Completed" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilterStatus(tab.key as FilterStatus)}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
              filterStatus === tab.key
                ? "bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm"
                : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            <span className="hidden sm:inline">{tab.label}</span>
            <span className="sm:hidden">{tab.key === "in_progress" ? "In Prog" : tab.key === "completed" ? "Done" : tab.key}</span>
            <span className="ml-1.5 sm:ml-2 px-1.5 py-0.5 text-xs rounded-full bg-zinc-200 dark:bg-zinc-600">
              {taskCounts[tab.key as keyof typeof taskCounts]}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Sort Bar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        {/* Search Input */}
        <div className="relative flex-1 max-w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <ArrowUpDown className="h-4 w-4 text-zinc-500 flex-shrink-0" />
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="priority-high">Priority (High to Low)</SelectItem>
              <SelectItem value="priority-low">Priority (Low to High)</SelectItem>
              <SelectItem value="due-date">Due Date</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filterStatus !== "all" || searchQuery) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-zinc-500 dark:text-zinc-400">Active filters:</span>
          {filterStatus !== "all" && (
            <Badge variant="secondary" className="gap-1">
              Status: {filterStatus.replace("_", " ")}
              <button onClick={() => setFilterStatus("all")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {searchQuery && (
            <Badge variant="secondary" className="gap-1">
              Search: "{searchQuery}"
              <button onClick={clearSearch}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          <button
            onClick={() => {
              setFilterStatus("all");
              setSearchQuery("");
            }}
            className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Tasks Table */}
      <div className="border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50 dark:bg-zinc-800">
                <TableHead className="text-zinc-900 dark:text-zinc-100 w-[200px]">
                  Title
                </TableHead>
                <TableHead className="text-zinc-900 dark:text-zinc-100 w-[100px] hidden sm:table-cell">
                  Status
                </TableHead>
                <TableHead className="text-zinc-900 dark:text-zinc-100 w-[90px] hidden md:table-cell">
                  Priority
                </TableHead>
                <TableHead className="text-zinc-900 dark:text-zinc-100 w-[130px] hidden lg:table-cell">
                  Due Date
                </TableHead>
                <TableHead className="text-zinc-900 dark:text-zinc-100 w-[100px]">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12">
                    <div className="flex flex-col items-center gap-3">
                      {tasks.length === 0 ? (
                        <>
                          <div className="h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                            <Filter className="h-6 w-6 text-zinc-400" />
                          </div>
                          <div className="text-zinc-500 dark:text-zinc-400">
                            No tasks found
                          </div>
                          <p className="text-sm text-zinc-400 dark:text-zinc-500">
                            Create your first task to get started!
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                            <Search className="h-6 w-6 text-zinc-400" />
                          </div>
                          <div className="text-zinc-500 dark:text-zinc-400">
                            No tasks match your filters
                          </div>
                          <button
                            onClick={() => {
                              setFilterStatus("all");
                              setSearchQuery("");
                            }}
                            className="text-sm text-zinc-600 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 underline"
                          >
                            Clear filters
                          </button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredTasks.map((task) => (
                  <TableRow key={task.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800">
                    <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">
                      <div>
                        <div className="font-semibold truncate max-w-[180px] sm:max-w-none">
                          {task.title}
                        </div>
                        {task.description && (
                          <div className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 truncate max-w-[180px] sm:max-w-[250px] md:max-w-[300px]">
                            {task.description.length > 50
                              ? `${task.description.substring(0, 50)}...`
                              : task.description}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge className={getStatusColor(task.status)}>
                        <span className="truncate max-w-[80px]">{task.status.replace("_", " ")}</span>
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-zinc-600 dark:text-zinc-400">
                      {task.due_date ? (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4 flex-shrink-0" />
                          <span className="truncate">{format(new Date(task.due_date), "MMM dd, yyyy")}</span>
                        </div>
                      ) : (
                        <span className="text-zinc-400">No due date</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1 sm:gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(task)}
                          className="h-8 w-8 p-0 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(task.id)}
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Results Count */}
      {filteredTasks.length > 0 && (
        <div className="text-sm text-zinc-500 dark:text-zinc-400 text-right">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </div>
      )}
    </div>
  );
}

