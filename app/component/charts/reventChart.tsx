"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Point = { col: number; revenue: number; color: string };
type RGB = [number, number, number];

const columnHeights = [
  2, 3, 5, 2, 4, 6, 7, 3, 1, 2, 4, 3, 1, 5, 2, 8, 1, 3, 6, 4, 2, 6, 3, 2, 1, 1,
  1, 1, 3, 2, 3,
];

const HIGHLIGHT_COL = 16;

const TEAL: RGB = [98, 185, 193];
const LIGHT: RGB = [232, 245, 246];
const BLUE: RGB = [65, 102, 189];
const BLUE_LIGHT: RGB = [200, 205, 240];

function mix(from: RGB, to: RGB, t: number) {
  const c = from.map((f, i) => Math.round(f + (to[i] - f) * t));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}

function getColor(col: number, i: number, count: number) {
  const t = count > 1 ? i / (count - 1) : 0;

  return col === HIGHLIGHT_COL
    ? mix(BLUE, BLUE_LIGHT, t)
    : mix(TEAL, LIGHT, t);
}

const STEP = 30;

const data: Point[] = columnHeights.flatMap((count, index) =>
  Array.from({ length: count }, (_, i) => ({
    col: index + 1,
    revenue: 30 + i * STEP,
    color: getColor(index + 1, i, count),
  })),
);

const labels: Record<number, string> = {
  1: "Jan 1",
  7: "Jan 5",
  13: "Jan 10",
  19: "Jan 15",
  25: "Jan 20",
  31: "Jan 25",
};

export default function RevenueChart() {
  return (
    <div className="border-black-10 shadow-drop-1 box-border flex h-[384px] max-h-[384px] min-h-[384px] w-[820px] flex-col overflow-hidden rounded-2xl border bg-white p-4">
      <div className="bg-black-11 mb-3 flex h-10 shrink-0 items-center justify-between rounded-xl py-2 pr-3 pl-0">
        <div className="flex items-center gap-3">
          <span className="bg-primary-05 block h-4 w-1 rounded-r-full" />

          <h2 className="text-black-05 text-sm font-semibold">
            Revenue Analytics
          </h2>
        </div>

        <select className="border-black-10 rounded-lg border bg-white px-2 py-1 text-xs outline-none">
          <option>Last Month</option>
          <option>This Month</option>
          <option>Last Week</option>
        </select>
      </div>

      <div className="h-full min-h-0 w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="#eeeeee" />

            <XAxis
              type="number"
              dataKey="col"
              domain={[0, columnHeights.length + 1]}
              ticks={Object.keys(labels).map(Number)}
              tickFormatter={(v) => labels[v] ?? ""}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#525252" }}
            />

            <YAxis
              type="number"
              dataKey="revenue"
              domain={[0, 500]}
              ticks={[0, 100, 200, 300, 400, 500]}
              tickFormatter={(v) => (v === 0 ? "0" : `$${v}`)}
              width={50}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#525252" }}
            />

            <Tooltip
              cursor={{
                stroke: "#4166BD",
                strokeWidth: 1,
                strokeDasharray: "2 4",
              }}
              content={({ active, payload }) =>
                active && payload?.length ? (
                  <div className="shadow-drop-2 rounded-lg bg-white px-3 py-2 text-center text-xs">
                    <p className="text-black-01 font-semibold">
                      ${payload[0].payload.revenue}.50
                    </p>

                    <p className="text-black-06">Earned &amp; Project</p>
                  </div>
                ) : null
              }
            />

            <Scatter
              data={data}
              shape={(props: unknown) => {
                const { cx, cy, payload } = props as {
                  cx: number;
                  cy: number;
                  payload: Point;
                };

                return (
                  <circle cx={cx} cy={cy} r={8} fill={payload.color} />
                );
              }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
