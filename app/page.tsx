/*
Version     Developer       Date          Remarks
1.0.0       Nureen          01 Oct 2026   Initial Dashboard page release

System Name: TM Project Management System
*/

import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();

  const [
    totalProjectsResult,
    activeProjectsResult,
    completedProjectsResult,
  ] = await Promise.all([
    supabase
      .schema("public")
      .from("projects")
      .select("id", { count: "exact", head: true }),

    supabase
      .schema("public")
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "ACTIVE"),

    supabase
      .schema("public")
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "COMPLETED"),
  ]);

  const totalProjects = totalProjectsResult.count ?? 0;
  const activeProjects = activeProjectsResult.count ?? 0;
  const completedProjects = completedProjectsResult.count ?? 0;
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              TM Project System
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Project Management & Monitoring System
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">
              Welcome
            </p>

            <p className="text-xs text-gray-500">
              TM Staff
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-8 py-8">

        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Dashboard
          </h2>

          <p className="mt-2 text-gray-600">
            Monitor projects, progress and project documents.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          {/* Total Projects */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Total Projects
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {totalProjects}
            </p>

            <p className="mt-2 text-xs text-gray-500">
              All registered projects
            </p>
          </div>

          {/* Active Projects */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Active Projects
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {activeProjects}
            </p>

            <p className="mt-2 text-xs text-gray-500">
              Currently in progress
            </p>
          </div>

          {/* Completed */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Completed
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              {completedProjects}
            </p>

            <p className="mt-2 text-xs text-gray-500">
              Completed projects
            </p>
          </div>

          {/* Documents */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Documents
            </p>

            <p className="mt-3 text-3xl font-bold text-gray-900">
              0
            </p>

            <p className="mt-2 text-xs text-gray-500">
              Uploaded project documents
            </p>
          </div>

        </div>

        {/* Main Sections */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* Recent Projects */}
          <div className="rounded-xl bg-white p-6 shadow-sm lg:col-span-2">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Recent Projects
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Recently registered projects
                </p>
              </div>

              <Link
                href="/projects"
                className="text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                View All
              </Link>
            </div>

            <div className="divide-y">

              {/* Project 1 */}
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    TM-001
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Network Upgrade
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  Active
                </span>
              </div>

              {/* Project 2 */}
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    TM-002
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Fibre Expansion
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  Active
                </span>
              </div>

              {/* Project 3 */}
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    TM-003
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    System Enhancement
                  </p>
                </div>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                  Completed
                </span>
              </div>

            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl bg-white p-6 shadow-sm">

            <h3 className="text-lg font-semibold text-gray-900">
              Quick Actions
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Frequently used functions
            </p>

            <div className="mt-6 space-y-3">

              <Link
                href="/projects"
                className="block rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                View Projects
              </Link>

              <Link
                href="/projects/create"
                className="block w-full rounded-lg border border-gray-200 px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
               >
                Create Project
              </Link>

              <button
                type="button"
                className="block w-full rounded-lg border border-gray-200 px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Update Progress
              </button>

              <button
                type="button"
                className="block w-full rounded-lg border border-gray-200 px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Upload Document
              </button>

            </div>
          </div>

        </div>

        {/* System Information */}
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">

          <h3 className="text-lg font-semibold text-gray-900">
            System Information
          </h3>

          <div className="mt-4 grid gap-4 md:grid-cols-3">

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                System
              </p>

              <p className="mt-1 text-sm text-gray-700">
                TM Project Management System
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                Environment
              </p>

              <p className="mt-1 text-sm text-gray-700">
                Development
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase text-gray-400">
                Database
              </p>

              <p className="mt-1 text-sm text-gray-700">
                Supabase
              </p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}