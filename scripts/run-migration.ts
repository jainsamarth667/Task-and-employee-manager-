import { createClient } from "@/lib/supabase/server";
import fs from "fs";
import path from "path";

async function runMigration() {
  try {
    const supabase = await createClient();

    // Read the migration file
    const migrationPath = path.join(process.cwd(), "database", "migrations", "001_create_tasks_table.sql");
    const migrationSQL = fs.readFileSync(migrationPath, "utf-8");

    console.log("Running migration...");
    console.log("SQL:", migrationSQL);

    // Execute the migration
    const { error } = await supabase.rpc("exec_sql", { sql: migrationSQL });

    if (error) {
      console.error("Migration failed:", error);
      // Try alternative approach - run individual statements
      const statements = migrationSQL.split(";").filter(stmt => stmt.trim().length > 0);

      for (const statement of statements) {
        if (statement.trim()) {
          console.log("Executing:", statement.trim());
          const { error: stmtError } = await supabase.rpc("exec_sql", { sql: statement.trim() + ";" });
          if (stmtError) {
            console.error("Statement failed:", stmtError);
          }
        }
      }
    } else {
      console.log("Migration completed successfully!");
    }
  } catch (error) {
    console.error("Error running migration:", error);
  }
}

runMigration();
