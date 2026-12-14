import { createClient } from "@/lib/supabase/client";

async function testDatabase() {
  try {
    const supabase = createClient();

    // Test if tasks table exists
    const { data, error } = await supabase.from("tasks").select("count").limit(1);

    if (error) {
      console.error("Tasks table does not exist:", error.message);
      console.log("Please run the migration SQL in your Supabase dashboard:");
      console.log("Go to https://app.supabase.com/project/[your-project]/sql");
      console.log("And run the SQL from: database/migrations/001_create_tasks_table.sql");
    } else {
      console.log("Tasks table exists!");
    }
  } catch (error) {
    console.error("Error testing database:", error);
  }
}

testDatabase();