# Database migrations

## Fix: "Tasks table does not exist"

Run the migration in Supabase so the `tasks` table exists:

1. Open [Supabase Dashboard](https://supabase.com/dashboard) → your project.
2. Go to **SQL Editor**.
3. Copy the contents of `migrations/001_create_tasks_table.sql` and paste into the editor.
4. Click **Run**.

After it runs successfully, refresh your app at `localhost:3000/protected`; the tasks table will be available.
