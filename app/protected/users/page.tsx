import { UsersList } from "@/components/users-list";

export default function UsersPage() {
  return (
    <div className="flex-1 w-full flex flex-col gap-12">
      <UsersList />
    </div>
  );
}