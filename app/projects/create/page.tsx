/*
Version     Developer       Date          Remarks
1.0.0       Nureen          02 Oct 2026   Initial Create Project form release
1.1.0       Nureen          02 Oct 2026   Added status field and client-side validation
1.2.0       Nureen          02 Oct 2026   Added field-level validation and end-date validation

System Name: TM Project Management System
*/

"use client";

import Link from "next/link";
import { useState } from "react";

type ProjectStatus =
  | "PLAN"
  | "SUBMIT TR"
  | "IN PROGRESS"
  | "PERMITTED"
  | "ACCEPTANCE";

type FormErrors = {
  projectCode?: string;
  projectName?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
};

export default function CreateProjectPage() {
  const [projectCode, setProjectCode] = useState("");
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [status, setStatus] = useState<ProjectStatus | "">("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSuccess("");

    const newErrors: FormErrors = {};

    const cleanProjectCode = projectCode.trim();
    const cleanProjectName = projectName.trim();

    // Project Code validation
    if (!cleanProjectCode) {
      newErrors.projectCode = "Project Code is required.";
    }

    // Project Name validation
    if (!cleanProjectName) {
      newErrors.projectName = "Project Name is required.";
    }

    // Status validation
    if (!status) {
      newErrors.status = "Please select a project status.";
    }

    // Start Date validation
    if (!startDate) {
      newErrors.startDate = "Start Date is required.";
    }

    // End Date validation
    if (!endDate) {
      newErrors.endDate = "End Date is required.";
    }

    // End Date must not be earlier than Start Date
    if (startDate && endDate && endDate < startDate) {
      newErrors.endDate = "End Date cannot be earlier than Start Date.";
    }

    setErrors(newErrors);

    // Stop submission if validation errors exist
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Temporary success message.
    // Supabase database insertion will be added later.
    setSuccess(
      "Project information is valid. Database connection will be added next."
    );

    console.log({
      projectCode: cleanProjectCode,
      projectName: cleanProjectName,
      description: description.trim(),
      startDate,
      endDate,
      status,
    });
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-4xl">

        {/* Page Header */}
        <div className="mb-8">
          <Link
            href="/projects"
            className="text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            ← Back to Projects
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Create Project
          </h1>

          <p className="mt-2 text-gray-600">
            Create a new project in the TM Project Management System.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl bg-white p-8 shadow-sm"
        >
          {/* Success Message */}
          {success && (
            <div className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </div>
          )}

          {/* Project Code */}
          <div className="mb-6">
            <label
              htmlFor="projectCode"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Project Code <span className="text-red-500">*</span>
            </label>

            <input
              id="projectCode"
              type="text"
              value={projectCode}
              onChange={(event) => {
                setProjectCode(event.target.value);

                if (errors.projectCode) {
                  setErrors((previous) => ({
                    ...previous,
                    projectCode: undefined,
                  }));
                }
              }}
              placeholder="e.g. TM-004"
              className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                errors.projectCode
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {errors.projectCode && (
              <p className="mt-1 text-sm text-red-600">
                {errors.projectCode}
              </p>
            )}

            <p className="mt-1 text-xs text-gray-500">
              Enter a unique project code.
            </p>
          </div>

          {/* Project Name */}
          <div className="mb-6">
            <label
              htmlFor="projectName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Project Name <span className="text-red-500">*</span>
            </label>

            <input
              id="projectName"
              type="text"
              value={projectName}
              onChange={(event) => {
                setProjectName(event.target.value);

                if (errors.projectName) {
                  setErrors((previous) => ({
                    ...previous,
                    projectName: undefined,
                  }));
                }
              }}
              placeholder="Enter project name"
              className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                errors.projectName
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
            />

            {errors.projectName && (
              <p className="mt-1 text-sm text-red-600">
                {errors.projectName}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Description
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Enter project description"
              rows={5}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Status */}
          <div className="mb-6">
            <label
              htmlFor="status"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Status <span className="text-red-500">*</span>
            </label>

            <select
              id="status"
              value={status}
              onChange={(event) => {
                setStatus(
                  event.target.value as ProjectStatus
                );

                if (errors.status) {
                  setErrors((previous) => ({
                    ...previous,
                    status: undefined,
                  }));
                }
              }}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                errors.status
                  ? "border-red-500 text-gray-700"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              <option value="" disabled>
                Select project status
              </option>

              <option value="PLAN">Plan</option>

              <option value="SUBMIT TR">
                Submit TR
              </option>

              <option value="IN PROGRESS">
                In Progress
              </option>

              <option value="PERMITTED">
                Permitted
              </option>

              <option value="ACCEPTANCE">
                Acceptance
              </option>
            </select>

            {errors.status && (
              <p className="mt-1 text-sm text-red-600">
                {errors.status}
              </p>
            )}
          </div>

          {/* Dates */}
          <div className="mb-8 grid gap-6 md:grid-cols-2">

            {/* Start Date */}
            <div>
              <label
                htmlFor="startDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Start Date <span className="text-red-500">*</span>
              </label>

              <input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(event) => {
                  setStartDate(event.target.value);

                  if (errors.startDate || errors.endDate) {
                    setErrors((previous) => ({
                      ...previous,
                      startDate: undefined,
                      endDate: undefined,
                    }));
                  }
                }}
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                  errors.startDate
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {errors.startDate && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.startDate}
                </p>
              )}
            </div>

            {/* End Date */}
            <div>
              <label
                htmlFor="endDate"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                End Date <span className="text-red-500">*</span>
              </label>

              <input
                id="endDate"
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(event) => {
                  setEndDate(event.target.value);

                  if (errors.endDate) {
                    setErrors((previous) => ({
                      ...previous,
                      endDate: undefined,
                    }));
                  }
                }}
                className={`w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                  errors.endDate
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />

              {errors.endDate && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.endDate}
                </p>
              )}

              <p className="mt-1 text-xs text-gray-500">
                End date cannot be earlier than the start date.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t pt-6">

            <Link
              href="/projects"
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Create Project
            </button>

          </div>
        </form>
      </div>
    </main>
  );
}