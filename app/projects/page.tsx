/*
Version     Developer       Date          Remarks
1.0.0       Nureen          01 Oct 2026   Initial Projects page release

System Name: TM Project Management System
*/

"use client";

import { useState } from "react";

type Project = {
  id: number;
  projectCode: string;
  projectName: string;
  description: string;
  startDate: string;
  endDate: string;
  status: "ACTIVE" | "COMPLETED" | "CANCELLED";
};

const sampleProjects: Project[] = [
  {
    id: 1,
    projectCode: "TM-001",
    projectName: "Network Upgrade",
    description: "Network infrastructure upgrade project.",
    startDate: "01/09/2026",
    endDate: "31/12/2026",
    status: "ACTIVE",
  },
  {
    id: 2,
    projectCode: "TM-002",
    projectName: "Fibre Expansion",
    description: "Expansion of fibre network coverage.",
    startDate: "15/08/2026",
    endDate: "30/11/2026",
    status: "ACTIVE",
  },
  {
    id: 3,
    projectCode: "TM-003",
    projectName: "System Enhancement",
    description: "Enhancement of existing internal system.",
    startDate: "01/03/2026",
    endDate: "30/06/2026",
    status: "COMPLETED",
  },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");

  const filteredProjects = sampleProjects.filter((project) => {
    const searchText = search.toLowerCase();

    return (
      project.projectCode.toLowerCase().includes(searchText) ||
      project.projectName.toLowerCase().includes(searchText) ||
      project.status.toLowerCase().includes(searchText)
    );
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Projects
        </h1>

        <p className="mt-2 text-gray-600">
          View and monitor TM projects.
        </p>
      </div>

      {/* Search and Action */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
        <div className="w-full md:w-96">
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <button
          type="button"
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          + Create Project
        </button>
      </div>

      {/* Project Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Project Code
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Project Name
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Start Date
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  End Date
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Status
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {project.projectCode}
                    </td>

                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {project.projectName}
                      </div>

                      <div className="mt-1 text-xs text-gray-500">
                        {project.description}
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {project.startDate}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {project.endDate}
                    </td>

                    <td className="px-6 py-4">
                      {project.status === "ACTIVE" && (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                          Active
                        </span>
                      )}

                      {project.status === "COMPLETED" && (
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                          Completed
                        </span>
                      )}

                      {project.status === "CANCELLED" && (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                          Cancelled
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <button
                        type="button"
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-10 text-center text-sm text-gray-500"
                  >
                    No projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Result Count */}
      <p className="mt-4 text-sm text-gray-500">
        Showing {filteredProjects.length} of {sampleProjects.length} projects
      </p>
    </main>
  );
}