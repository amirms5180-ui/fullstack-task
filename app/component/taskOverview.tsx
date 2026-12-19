"use client";

import React, { useState } from "react";

export type OverviewTask = {
  id: string;
  title: string;
  description: string;
  dateLabel: string;
  status?: "in-progress" | "pending" | "done";
};

const DEFAULT_TASKS: OverviewTask[] = [
  {
    id: "1",
    title: "Design Homepage",
    description: "Create Homepage wireframes...",
    dateLabel: "Mar 01",
    status: "in-progress",
  },
  {
    id: "2",
    title: "Follow Up with Leads",
    description: "Contact pending leads...",
    dateLabel: "Mar 03",
    status: "in-progress",
  },
  {
    id: "3",
    title: "Dashboard UI",
    description: "Finalize visual components for...",
    dateLabel: "Mar 05",
    status: "in-progress",
  },
  {
    id: "4",
    title: "Quality Check",
    description: "Test and Arrange accurately...",
    dateLabel: "Mar 08",
    status: "in-progress",
  },
];

function TaskSunburstIcon() {
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0"
      aria-hidden="true"
    >
      {rays.map((angle, idx) => (
        <line
          key={angle}
          x1="12"
          y1="2.5"
          x2="12"
          y2="6.2"
          stroke={idx % 2 === 0 ? "#E6B83A" : "#F3D36B"}
          strokeWidth="2.1"
          strokeLinecap="round"
          transform={`rotate(${angle} 12 12)`}
        />
      ))}
    </svg>
  );
}

function CalendarMiniIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[#5D6472]"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2.5" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="3" y1="9.5" x2="21" y2="9.5" />
      <circle cx="8.5" cy="14" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="14" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function TaskOverview({
  tasks = DEFAULT_TASKS,
  selectedTaskId: controlledSelectedId,
  onSelectTask,
}: {
  tasks?: OverviewTask[];
  selectedTaskId?: string;
  onSelectTask?: (task: OverviewTask) => void;
}) {
  const [internalSelectedId, setInternalSelectedId] = useState<string>("2");
  const activeId = controlledSelectedId ?? internalSelectedId;

  const handleSelect = (task: OverviewTask) => {
    setInternalSelectedId(task.id);
    onSelectTask?.(task);
  };

  return (
    <section className="w-full rounded-2xl border border-[#ECEEF2] bg-white p-4 text-left shadow-sm h-[384px]">
      
      <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#F4F5F7] py-2.5 pr-4 pl-0">
        <span className="block h-4 w-1 rounded-r-full bg-[#3B66F5]" />
        <h2 className="text-sm font-semibold text-[#23272F]">Task Overview</h2>
      </div>

      
      <div className="flex flex-col">
        {tasks.map((task, index) => {
          const isSelected = task.id === activeId;
          const nextTaskSelected = tasks[index + 1]?.id === activeId;
          const showDivider =
            index !== tasks.length - 1 && !isSelected && !nextTaskSelected;

          return (
            <div key={task.id}>
              <button
                type="button"
                onClick={() => handleSelect(task)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors ${
                  isSelected
                    ? "rounded-xl bg-[#EEF1F7]"
                    : "rounded-xl hover:bg-[#F9FAFB]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <TaskSunburstIcon />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#1E2229]">
                      {task.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#6A7180]">
                      {task.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#5D6472]">
                  <CalendarMiniIcon />
                  <span>{task.dateLabel}</span>
                </div>
              </button>

              {showDivider && (
                <div className="mx-2 border-b border-[#F0F1F5]" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
