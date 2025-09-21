import React from 'react';
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const RevenueChart = () => {

  const data = [
  { name: "Jan", actual: 18, projection: 4 },
  { name: "Feb", actual: 20, projection: 5 },
  { name: "Mar", actual: 18, projection: 4 },
  { name: "Apr", actual: 22, projection: 6 },
  { name: "May", actual: 14, projection: 3 },
  { name: "Jun", actual: 20, projection: 5 },
];

  return (
    <div className="bg-[#F7F9FB] rounded-2xl p-6">
      <h3 className="text-sm font-semibold mb-4 font-inter">
        Projections vs Actual
      </h3>

      <ResponsiveContainer width="100%" height={180}>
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

          <Bar
            dataKey="actual"
            stackId="a"
            barSize={24}
            radius={[6, 6, 0, 0]}
            fill="#93C5FD"
          />
          <Bar
            dataKey="projection"
            stackId="a"
            barSize={24}
            radius={[6, 6, 0, 0]}
            fill="#DBEAFE"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export default RevenueChart