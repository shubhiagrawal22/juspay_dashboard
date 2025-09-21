import React from "react";
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const RevenueLineChart = () => {
  const data = [
    { name: "Jan", current: 12, previous: 8 },
    { name: "Feb", current: 10, previous: 20 },
    { name: "Mar", current: 9, previous: 18 },
    { name: "Apr", current: 15, previous: 16 },
    { name: "May", current: 18, previous: 12 },
    { name: "Jun", current: 22, previous: 24 }
  ];

  return (
    <div className="bg-[#F7F9FB] rounded-2xl p-6">
      <div className="flex items-center gap-4 mb-4">
        <h3 className="text-sm font-semibold font-inter">Revenue</h3>
        <span className="mx-2 text=[#1C1C1C33"> | </span>
        <div className="flex items-center gap-2 text-xs text-black font-normal">
          <span className="inline-block w-2 h-2 rounded-full bg-black" />
          Current Week <span className="font-semibold">$58,211</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-black font-normal">
          <span className="inline-block w-2 h-2 rounded-full bg-blue-300" />
          Previous Week <span className="font-semibold">$68,768</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={310}>
        <ComposedChart
          data={data}
          margin={{ top: 10, right: 10, bottom: 0, left: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#9CA3AF" }}
            axisLine={false}
            tickLine={false}
            domain={[0, 30]}
            ticks={[0, 10, 20, 30]}
            tickFormatter={(val) => `${val}M`}
          />
          <Tooltip cursor={{ fill: "transparent" }} />

          <Line
            type="monotone"
            dataKey="previous"
            stroke="#93C5FD"
            strokeWidth={3}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="current"
            stroke="#000000"
            strokeWidth={3}
            strokeDasharray="5 5" 
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueLineChart;
