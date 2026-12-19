"use client";

import React, { useMemo, useState } from "react";

export type ProjectSummaryItem = {
  id: "in-progress" | "pending" | "completed";
  label: string;
  percentage: number;
  colorFrom: [number, number, number];
  colorTo: [number, number, number];
  dotHex: string;
  calloutStartAngle: number;
  calloutElbowAngle: number;
  calloutEnd: [number, number];
  labelAlign: "left" | "right";
};

const DEFAULT_ITEMS: ProjectSummaryItem[] = [
  {
    id: "in-progress",
    label: "In Progress",
    percentage: 20,
    colorFrom: [59, 102, 245],
    colorTo: [215, 222, 248],
    dotHex: "#3B66F5",
    calloutStartAngle: -54,
    calloutElbowAngle: -32,
    calloutEnd: [252, 58],
    labelAlign: "left",
  },
  {
    id: "pending",
    label: "Pending",
    percentage: 40,
    colorFrom: [92, 186, 196],
    colorTo: [223, 243, 245],
    dotHex: "#5BBAC4",
    calloutStartAngle: 54,
    calloutElbowAngle: 76,
    calloutEnd: [242, 232],
    labelAlign: "left",
  },
  {
    id: "completed",
    label: "Competed",
    percentage: 40,
    colorFrom: [227, 174, 20],
    colorTo: [249, 238, 200],
    dotHex: "#E3AE14",
    calloutStartAngle: -162,
    calloutElbowAngle: -140,
    calloutEnd: [76, 86],
    labelAlign: "right",
  },
];

function mixRgb(
  from: [number, number, number],
  to: [number, number, number],
  t: number
): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(from[0] + (to[0] - from[0]) * clamped);
  const g = Math.round(from[1] + (to[1] - from[1]) * clamped);
  const b = Math.round(from[2] + (to[2] - from[2]) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = (angleInDegrees * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

export default function ProjectsSummary({
  items = DEFAULT_ITEMS,
  totalLabel = "Total Project",
  totalValue = "100%",
  className = "",
}: {
  items?: ProjectSummaryItem[];
  totalLabel?: string;
  totalValue?: string;
  className?: string;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const totalPercent = useMemo(
    () => items.reduce((acc, item) => acc + item.percentage, 0) || 100,
    [items]
  );

  const cx = 180;
  const cy = 148;
  const innerRadius = 56;
  const outerRadius = 92;

  const segmentsData = useMemo(() => {
    let currentAngle = -90; // شروع از بالای دایره
    const totalTicks = 72; // تعداد خطوط پله‌ای دور حلقه

    return items.map((item) => {
      const sweepAngle = (item.percentage / totalPercent) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + sweepAngle;
      currentAngle = endAngle;

      const tickCount = Math.max(
        4,
        Math.round((sweepAngle / 360) * totalTicks)
      );
      const stepAngle = sweepAngle / tickCount;
      const tickWidthAngle = stepAngle * 0.56;

      const ticks = Array.from({ length: tickCount }, (_, idx) => {
        const a1 = startAngle + idx * stepAngle;
        const a2 = a1 + tickWidthAngle;
        const t = tickCount > 1 ? idx / (tickCount - 1) : 0;

        const p1Outer = polarToCartesian(cx, cy, outerRadius, a1);
        const p2Outer = polarToCartesian(cx, cy, outerRadius, a2);
        const p2Inner = polarToCartesian(cx, cy, innerRadius, a2);
        const p1Inner = polarToCartesian(cx, cy, innerRadius, a1);

        const d = [
          `M ${p1Outer.x.toFixed(2)} ${p1Outer.y.toFixed(2)}`,
          `L ${p2Outer.x.toFixed(2)} ${p2Outer.y.toFixed(2)}`,
          `L ${p2Inner.x.toFixed(2)} ${p2Inner.y.toFixed(2)}`,
          `L ${p1Inner.x.toFixed(2)} ${p1Inner.y.toFixed(2)}`,
          "Z",
        ].join(" ");

        return {
          d,
          fill: mixRgb(item.colorFrom, item.colorTo, t),
        };
      });

      const dotRadius = (innerRadius + outerRadius) / 2;
      const dotPos = polarToCartesian(cx, cy, dotRadius, item.calloutStartAngle);
      const elbowPos = polarToCartesian(
        cx,
        cy,
        outerRadius + 16,
        item.calloutElbowAngle
      );
      const [endX, endY] = item.calloutEnd;

      return {
        ...item,
        ticks,
        dotPos,
        elbowPos,
        endX,
        endY,
      };
    });
  }, [items, totalPercent]);

  return (
    <section
      className={`relative flex h-[384px] w-full max-w-[384px] flex-col justify-between overflow-hidden rounded-2xl border border-[#ECEEF2] bg-white p-4 shadow-sm ${className}`}
    >
      
      <div className="relative flex h-10 shrink-0 items-center gap-3 rounded-xl bg-[#F4F5F7] py-2 pr-4 pl-0">
        <span className="block h-4 w-1 rounded-r-full bg-[#3B66F5]" />
        <h2 className="text-sm font-semibold text-[#23272F]">
          Projects Summary
        </h2>
      </div>

      
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <svg
          viewBox="0 0 360 280"
          className="h-full max-h-[268px] w-full overflow-visible"
          role="img"
          aria-label="Projects Summary Chart"
        >
          
          {segmentsData.map((seg) => {
            const isDimmed = hoveredId !== null && hoveredId !== seg.id;
            return (
              <g
                key={seg.id}
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer transition-opacity duration-200"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
              >
                {seg.ticks.map((tick, idx) => (
                  <path key={idx} d={tick.d} fill={tick.fill} />
                ))}
              </g>
            );
          })}

          
          <circle
            cx={cx}
            cy={cy}
            r={innerRadius - 3}
            fill="#FFFFFF"
            className="drop-shadow-[0_1px_6px_rgba(15,23,42,0.05)]"
          />
          <text
            x={cx}
            y={cy - 6}
            textAnchor="middle"
            className="fill-[#7A818E] text-[12px] font-medium"
          >
            {totalLabel}
          </text>
          <text
            x={cx}
            y={cy + 16}
            textAnchor="middle"
            className="fill-[#1E2229] text-[15px] font-bold"
          >
            {totalValue}
          </text>

          
          {segmentsData.map((seg) => {
            const isDimmed = hoveredId !== null && hoveredId !== seg.id;
            const elbowToEndX =
              seg.labelAlign === "left" ? seg.endX - 18 : seg.endX + 18;

            const polylinePoints = [
              `${seg.dotPos.x.toFixed(1)},${seg.dotPos.y.toFixed(1)}`,
              `${seg.elbowPos.x.toFixed(1)},${seg.elbowPos.y.toFixed(1)}`,
              `${elbowToEndX.toFixed(1)},${seg.endY.toFixed(1)}`,
              `${seg.endX.toFixed(1)},${seg.endY.toFixed(1)}`,
            ].join(" ");

            return (
              <g
                key={`${seg.id}-callout`}
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer transition-opacity duration-200"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
              >
                <polyline
                  points={polylinePoints}
                  fill="none"
                  stroke={seg.dotHex}
                  strokeWidth="1.6"
                  strokeDasharray="2 2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <circle
                  cx={seg.dotPos.x}
                  cy={seg.dotPos.y}
                  r="4.5"
                  fill={seg.dotHex}
                />

                <text
                  x={seg.labelAlign === "left" ? seg.endX + 6 : seg.endX - 6}
                  y={seg.endY + 4}
                  textAnchor={seg.labelAlign === "left" ? "start" : "end"}
                  fill={seg.dotHex}
                  className="text-[13px] font-bold"
                >
                  {seg.percentage}%
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-4 pt-1">
        {items.map((item) => {
          const isDimmed = hoveredId !== null && hoveredId !== item.id;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ opacity: isDimmed ? 0.45 : 1 }}
              className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#23272F] transition-opacity"
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: item.dotHex }}
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
