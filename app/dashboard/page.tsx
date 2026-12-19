"use client";

import DashbordHeader from "../component/dashbordHeader";
import RevenueChart from "../component/charts/reventChart";
import ManageProject from "../component/projectmanager";
import CalendarWidget from "../component/calendar";
import TaskOverview from "../component/taskOverview";
import ProjectsSummary from "../component/projectSummary";

export default function DashboardPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <DashbordHeader />

      <div className="flex w-full items-stretch justify-between gap-7">
        <div className="min-w-0 flex-1">
          <RevenueChart />
        </div>
        <div className="w-full max-w-[384px] shrink-0">
          <TaskOverview />
        </div>
      </div>

      <div className="flex w-full items-stretch justify-between gap-7 ">
       
        <div className="shrink-0 ">
          <CalendarWidget />
        </div>
        <ProjectsSummary/>
      </div>
       <div className="shrink-0">
          <ManageProject />
        </div>
    </div>
  );
}
