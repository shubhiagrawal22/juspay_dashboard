import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "Direct", value: 300.56, color: "#000000" },     // black
  { name: "Affiliate", value: 135.18, color: "#A7F3D0" }, // green
  { name: "Sponsored", value: 154.02, color: "#A5B4FC" }, // purple
  { name: "E-mail", value: 48.96, color: "#93C5FD" },     // blue
];

const ProductSales = () => {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="bg-[#F7F9FB] rounded-2xl p-4 flex flex-col items-center">
      <h3 className="text-sm font-semibold mb-3 font-inter">Total Sales</h3>

      {/* Donut Chart */}
      <div className="w-[150px] h-[150px] mb-3">
        <ResponsiveContainer>
          <PieChart>
            <Tooltip
              formatter={(value) =>
                `${((value / total) * 100).toFixed(1)}% ($${value.toFixed(2)})`
              }
              contentStyle={{
                borderRadius: "6px",
                fontSize: "10px",
                padding: "4px 6px",
              }}
            />
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              stroke="none"
              paddingAngle={1}
              cornerRadius={10}   
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-2 w-full">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="flex justify-between text-xs font-inter"
          >
            <div className="flex items-center space-x-2">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              ></span>
              <span className="font-medium">{item.name}</span>
            </div>
            <span className="font-medium">${item.value.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductSales;
