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
import { Search, User, Mail, Calendar } from "lucide-react";
import { format } from "date-fns";

interface User {
  id: string;
  email: string;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed_at: string | null;
}

export function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = createClient();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // Note: In a real application, you might want to create a database function
      // or use Supabase Admin API to access auth.users safely
      // For now, we'll use a simple approach
      const { data, error } = await supabase.auth.admin.listUsers();

      if (error) {
        console.error("Error fetching users:", error);
        // Fallback: try to get current user info
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUsers([{
            id: user.id,
            email: user.email || '',
            created_at: user.created_at || '',
            last_sign_in_at: user.last_sign_in_at || null,
            email_confirmed_at: user.email_confirmed_at || null,
          }]);
        }
      } else {
        setUsers(data.users.map(user => ({
          id: user.id,
          email: user.email || '',
          created_at: user.created_at,
          last_sign_in_at: user.last_sign_in_at ?? null,
          email_confirmed_at: user.email_confirmed_at ?? null,
        })));
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="text-center py-8">Loading users...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          User Management
        </h2>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 h-4 w-4" />
          <Input
            placeholder="Search users..."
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
                  <User className="h-4 w-4" />
                  User
                </div>
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </div>
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Created
                </div>
              </TableHead>
              <TableHead className="text-zinc-900 dark:text-zinc-100">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id} className="border-zinc-200 dark:border-zinc-700">
                <TableCell className="font-medium text-zinc-900 dark:text-zinc-100">
                  {user.id.slice(0, 8)}...
                </TableCell>
                <TableCell className="text-zinc-700 dark:text-zinc-300">
                  {user.email}
                </TableCell>
                <TableCell className="text-zinc-700 dark:text-zinc-300">
                  {format(new Date(user.created_at), "MMM dd, yyyy")}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={user.email_confirmed_at ? "default" : "secondary"}
                    className={user.email_confirmed_at
                      ? "bg-white text-black dark:bg-white dark:text-black"
                      : "bg-gray-300 text-black dark:bg-gray-600 dark:text-white"
                    }
                  >
                    {user.email_confirmed_at ? "Verified" : "Pending"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {filteredUsers.length === 0 && (
        <div className="text-center py-8 text-zinc-500 dark:text-zinc-400">
          No users found
        </div>
      )}
    </div>
  );
}