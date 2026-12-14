"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, FileText, Clock, User } from "lucide-react";
import { format } from "date-fns";

interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  old_values: any;
  new_values: any;
  created_at: string;
}

export function AuditLogs() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createClient();

  useEffect(() => {
    fetchAuditLogs();
  }, []);

  const fetchAuditLogs = async () => {
    try {
      const { data, error } = await supabase
        .from("audit_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) {
        console.error("Error fetching audit logs:", error);
        // If table doesn't exist, show empty state
        if (error.message.includes("does not exist")) {
          console.log("Audit logs table does not exist yet. Please run the migration.");
        }
      } else {
        setLogs(data || []);
      }
    } catch (error) {
      console.error("Error fetching audit logs:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter(log =>
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.entity_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.user_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getActionColor = (action: string) => {
    switch (action.toLowerCase()) {
      case "create":
      case "insert":
        return "bg-white text-black dark:bg-black dark:text-white";
      case "update":
      case "edit":
        return "bg-gray-200 text-black dark:bg-gray-700 dark:text-white";
      case "delete":
      case "remove":
        return "bg-gray-400 text-black dark:bg-gray-500 dark:text-white";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading audit logs...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Audit Logs
        </h2>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 h-4 w-4" />
          <Input
            placeholder="Search logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="rounded-md border border-zinc-200 dark:border-zinc-700">
        <Table>
          <TableHeader>
            <TableRow className="border-zinc-200 dark:border-zinc-700">
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Timestamp
                </div>
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  User
                </div>
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                Action
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                Entity Type
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                Details
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.map((log) => (
              <TableRow key={log.id} className="border-zinc-200 dark:border-zinc-700">
                <TableCell className="text-zinc-700 dark:text-zinc-300">
                  {format(new Date(log.created_at), "MMM dd, yyyy HH:mm")}
                </TableCell>
                <TableCell className="font-mono text-sm text-zinc-700 dark:text-zinc-300">
                  {log.user_id.slice(0, 8)}...
                </TableCell>
                <TableCell>
                  <Badge className={getActionColor(log.action)}>
                    {log.action}
                  </Badge>
                </TableCell>
                <TableCell className="text-zinc-700 dark:text-zinc-300">
                  {log.entity_type}
                </TableCell>
                <TableCell className="text-zinc-700 dark:text-zinc-300">
                  {log.entity_id ? `${log.entity_id.slice(0, 8)}...` : "N/A"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredLogs.length === 0 && (
        <div className="text-center py-8 text-zinc-500 dark:text-zinc-400">
          {logs.length === 0 ? "No audit logs found" : "No logs match your search"}
        </div>
      )}
    </div>
  );
}