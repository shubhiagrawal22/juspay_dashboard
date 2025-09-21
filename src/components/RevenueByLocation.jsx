import React, { useState } from "react";
import worldMap from "../assets/WorldMap.png";

const locations = [
  { name: "New York", value: 72, selected: false },
  { name: "San Francisco", value: 39, selected: true },
  { name: "Sydney", value: 25, selected: false },
  { name: "Singapore", value: 61, selected: false }
];

const RevenueByLocation = () => {

    const [ selectedLocation, setSelectedLocation ] = useState("2");

  return (
    <div className="bg-[#F7F9FB] rounded-2xl p-6">
      <h3 className="text-sm font-semibold mb-2 font-inter">
        Revenue by Location
      </h3>
      <div className="relative w-full mb-6">
        <img
          src={worldMap}
          alt="World map"
          className="w-full h-[82px] object-cover rounded-lg"
        />
      </div>
      <div className="space-y-4">
        {locations.map((loc, index) => (
          <div
            key={loc.name}
            onClick={() => setSelectedLocation(index)}
            className={`
              p-2 rounded cursor-pointer transition
              ${selectedLocation === index ? "border border-[#A8C5DA]" : "border border-[#F7F9FB]"}
              hover:border hover:border-[#A8C5DA]
            `}
          >
            <div className="flex justify-between text-sm font-medium">
              <span className="text-xs font-regular font-inter">{loc.name}</span>
              <span className="text-xs font-regular font-inter">{loc.value}K</span>
            </div>
            <div className="w-full h-1 bg-gray-100 rounded mt-1">
              <div
                className="h-1 bg-[#A8C5DA] rounded"
                style={{ width: `${(loc.value / 80) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RevenueByLocation;
