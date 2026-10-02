/*
Version     Developer       Date          Remarks
1.0.0       Nureen          01 Oct 2026   Initial Supabase database connection test

System Name: TM Project Management System
*/

import { createClient } from "@/lib/supabase/server";

export default async function TestDatabase() {
  const supabase = await createClient();

  const { data, error } = await supabase
  .schema("public")
  .from("projects")
  .select("id, project_code, project_name");

  if (error) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">Database Connection Test</h1>

        <p className="mt-4 text-red-600">
          Connection failed.
        </p>

        <pre className="mt-4 rounded bg-gray-100 p-4">
          {error.message}
        </pre>
      </main>
    );
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">
        Database Connection Test
      </h1>

      <p className="mt-4 text-green-600">
        Successfully connected to Supabase!
      </p>

      <p className="mt-2">
        Projects found: {data?.length ?? 0}
      </p>
    </main>
  );
}