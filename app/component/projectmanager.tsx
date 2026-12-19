"use client";

import { useContext } from "react";
import { ProjectsContext } from "./_context/projectContext";
import { Trash } from "./icons";
import { Edit } from "./icons";
import { Iconshow } from "./icons";

type ProjectStatus = "Pending" | "In Progress" | string;

function StatusBadge({ status }: { status: ProjectStatus }) {
  const normalized = status.toLowerCase();
  const isInProgress = normalized.includes("progress");

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${
        isInProgress
          ? "bg-[#FDF6DF] text-[#7A6A43]"
          : "bg-[#EFEFEF] text-[#4A4A4A]"
      }`}
    >
      {isInProgress ? (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#C79A2B]"
        >
          <path d="M12 2v4" />
          <path d="m16.2 7.8 2.9-2.9" />
          <path d="M18 12h4" />
          <path d="m16.2 16.2 2.9 2.9" />
          <path d="M12 18v4" />
          <path d="m4.9 19.1 2.9-2.9" />
          <path d="M2 12h4" />
          <path d="m4.9 4.9 2.9 2.9" />
        </svg>
      ) : (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#6B6B6B]"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      )}
      {status}
    </span>
  );
}

export default function ManageProject() {
  const context = useContext(ProjectsContext);
  const projects = context?.projects ?? [];

  return (
    <section className="border-black-10 shadow-drop-1 relative h-92.25 w-205 max-w-205 min-w-205 shrink-0 overflow-scroll rounded-2xl border bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-primary-05 absolute left-0 h-4 w-1 rounded-r-full" />
          <h2 className="text-black-05 text-base font-semibold">
            Manage Project
          </h2>
        </div>

        <button
          type="button"
          className="text-black-04 hover:text-primary-05 cursor-pointer text-sm font-medium transition-colors"
        >
          View All
        </button>
      </div>

      <div className="w-full overflow-hidden">
        <table className="w-full border-separate border-spacing-0 text-left text-xs">
          <thead>
            <tr className="text-black-04">
              <th className="bg-black-11 rounded-l-xl px-3 py-2.5 font-semibold">
                Client Name
              </th>
              <th className="bg-black-11 px-3 py-2.5 font-semibold">
                Project Name
              </th>
              <th className="bg-black-11 px-3 py-2.5 font-semibold">Due date</th>
              <th className="bg-black-11 px-3 py-2.5 font-semibold">Price</th>
              <th className="bg-black-11 px-3 py-2.5 font-semibold">Platform</th>
              <th className="bg-black-11 rounded-r-xl px-3 py-2.5 text-center font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project: any) => (
              <tr
                key={project.id}
                className="border-b border-[#EFEFEF] last:border-b-0"
              >
                <td className="px-3 py-2.5 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    {project.avatar || project.clientAvatar ? (
                      <img
                        src={project.avatar || project.clientAvatar}
                        alt={project.client}
                        className="h-7 w-7 rounded-full object-cover"
                      />
                    ) : (
                      <div className="bg-primary-12 text-primary-05 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold">
                        {project.client
                          ?.split(" ")
                          .map((name: string) => name[0])
                          .join("")}
                      </div>
                    )}
                    <span className="font-normal text-black-02">
                      {project.client}
                    </span>
                  </div>
                </td>

                <td className="px-3 py-2.5 whitespace-nowrap text-black-02">
                  {project.name}
                </td>

                <td className="px-3 py-2.5 whitespace-nowrap text-black-02">
                  <div className="inline-flex items-center gap-1.5">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-black-05"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <span>{project.dueDate}</span>
                  </div>
                </td>

                <td className="px-3 py-2.5 whitespace-nowrap text-black-02">
                  {project.price}
                </td>

                <td className="px-3 py-2.5 whitespace-nowrap">
                  <StatusBadge
                    status={project.status ?? project.platform ?? "Pending"}
                  />
                </td>

                <td className="px-3 py-2.5">
                  <div className="flex items-center justify-center gap-1.5">
                    <button
                      type="button"
                      aria-label="View project"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] bg-black-12 text-black-05 transition-colors hover:bg-[#EFEFEF] hover:text-[#171717]"
                    >
                      <Iconshow />
                    </button>

                    <button
                      type="button"
                      aria-label="Edit project"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] bg-black-12 text-black-05 transition-colors hover:bg-[#EFEFEF] hover:text-[#171717]"
                    >
                      <Edit />
                    </button>

                    <button
                      type="button"
                      aria-label="Delete project"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-[#E5E5E5] bg-black-12 text-black-05 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {projects.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="text-black-04 py-8 text-center text-sm"
                >
                  No Projects Added Yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
