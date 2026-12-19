"use client";

import React, { useMemo, useState } from "react";

export type CalendarEvent = {
  id: string;
  title: string;
  timeRange: string;
  dayIso: string; // e.g., "2026-03-25"
  topPx: number;
  heightPx: number;
};

type DayItem = {
  dayName: string;
  dayNumber: number;
  iso: string;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const HOURS = ["8 AM", "9 AM", "10 AM", "11 AM", "12 PM"];

const DEFAULT_EVENTS: CalendarEvent[] = [
  {
    id: "1",
    title: "Task: Design Homepage",
    timeRange: "09:15 AM to 10:45 AM",
    dayIso: "2026-03-25",
    topPx: 14,
    heightPx: 82,
  },
  {
    id: "2",
    title: "Task: Client Meeting",
    timeRange: "11:45 AM to 12:35 AM",
    dayIso: "2026-03-25",
    topPx: 118,
    heightPx: 82,
  },
];

function getWeekDaysForMonth(monthIndex: number, year = 2026): DayItem[] {
  const startDay = 21;
  const weekLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  return weekLabels.map((label, idx) => {
    const date = new Date(year, monthIndex, startDay + idx);
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");

    return {
      dayName: label,
      dayNumber: date.getDate(),
      iso: `${yyyy}-${mm}-${dd}`,
    };
  });
}

export default function CalendarWidget({
  events = DEFAULT_EVENTS,
  onSelectEvent,
}: {
  events?: CalendarEvent[];
  onSelectEvent?: (event: CalendarEvent) => void;
}) {
  const [selectedMonth, setSelectedMonth] = useState<number>(2); // 2 = March
  const days = useMemo(() => getWeekDaysForMonth(selectedMonth), [selectedMonth]);
  const [selectedDayIso, setSelectedDayIso] = useState<string>("2026-03-25");

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextMonth = Number(e.target.value);
    setSelectedMonth(nextMonth);
    const nextDays = getWeekDaysForMonth(nextMonth);
    setSelectedDayIso(nextDays[4]?.iso ?? nextDays[0].iso);
  };

  const dayEvents = useMemo(
    () => events.filter((ev) => ev.dayIso === selectedDayIso),
    [events, selectedDayIso]
  );

  return (
    <section className="flex h-[384px]  w-[820px] flex-col overflow-hidden rounded-2xl border border-[#ECEEF2] bg-white px-4 pt-3.5 pb-3 shadow-sm relative">
      
      <div className="mb-2.5 flex shrink-0 items-center justify-between gap-4 ">
        <div className="flex items-center gap-2.5">
          <span className="h-4 w-1 rounded-r-full bg-[#3B66F5] absolute left-0" />
          <h2 className="text-base font-semibold text-[#1F242D]">Calendar</h2>
        </div>

        <div className="relative">
          <select
            aria-label="Select month"
            value={selectedMonth}
            onChange={handleMonthChange}
            className="cursor-pointer appearance-none rounded-lg border border-[#E2E5EC] bg-white py-1 pr-7 pl-3 text-xs font-medium text-[#1F242D] transition-colors hover:border-[#CBD2DF] focus:border-[#3B66F5] focus:outline-none"
          >
            {MONTHS.map((month, idx) => (
              <option key={month} value={idx}>
                {month}
              </option>
            ))}
          </select>

          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-[#4A5160]"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* بدنه اصلی بدون اسکرول عمودی و افقی در عرض 661px */}
      <div className="flex min-h-0 flex-1 flex-col overflow-x-auto overflow-y-hidden">
        <div className="flex h-full w-full min-w-[540px] flex-col">
          {/* نوار روزهای هفته */}
          <div className="grid shrink-0 grid-cols-8 items-center border-b border-[#EEF0F4] pb-2">
            {days.map((day, index) => {
              const isSelected = day.iso === selectedDayIso;

              return (
                <div
                  key={`${day.iso}-${index}`}
                  className={`flex items-center justify-center ${
                    index !== days.length - 1
                      ? "border-r border-[#EEF0F4]"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedDayIso(day.iso)}
                    className={`flex w-13 cursor-pointer flex-col items-center justify-center rounded-lg py-1 transition-all ${
                      isSelected
                        ? "border border-[#3B66F5] bg-[#F7F9FF] text-[#3B66F5]"
                        : "text-[#8A92A0] hover:bg-[#F8F9FB] hover:text-[#4A5160]"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-medium tracking-wide uppercase ${
                        isSelected ? "text-[#3B66F5]" : "text-[#9AA1AE]"
                      }`}
                    >
                      {day.dayName}
                    </span>
                    <span
                      className={`mt-0.5 text-xs font-semibold ${
                        isSelected ? "text-[#3B66F5]" : "text-[#5C6472]"
                      }`}
                    >
                      {day.dayNumber}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* تایم‌لاین ساعات و تسک‌ها */}
          <div className="relative flex-1 overflow-hidden pt-2">
            <div className="relative h-full">
              <div className="flex h-full flex-col justify-between">
                {HOURS.map((hour, idx) => (
                  <div
                    key={hour}
                    className={`grid grid-cols-[54px_1fr] items-start ${
                      idx === HOURS.length - 1 ? "h-4" : "flex-1"
                    }`}
                  >
                    <span className="-mt-1.5 text-[11px] font-medium text-[#7D8592]">
                      {hour}
                    </span>

                    <div
                      className={`h-full border-l border-[#EEF0F4] ${
                        idx === HOURS.length - 1 ? "" : "border-t"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-0 left-[54px]">
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    style={{
                      top: `${event.topPx}px`,
                      height: `${event.heightPx}px`,
                    }}
                    onClick={() => onSelectEvent?.(event)}
                    className="pointer-events-auto mx-3 flex cursor-pointer flex-col justify-center rounded-xl bg-[#E7EAF8] px-4 py-2 transition-colors hover:bg-[#DCE1F6]"
                  >
                    <p className="text-xs font-semibold text-[#23272F] sm:text-sm">
                      {event.title}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#5E6573] sm:text-xs">
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0 text-[#5E6573]"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      <span>{event.timeRange}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
