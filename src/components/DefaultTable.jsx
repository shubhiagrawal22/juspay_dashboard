import React from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"; // for calendar icon
import natali from "../assets/natali.png";
import kate from "../assets/kate.png";
import drew from "../assets/drew.png";
import orlando from "../assets/orland.png";
import andi from "../assets/andi.png";

// fake data
const orders = [
  {
    id: "#CM9801",
    user: { name: "Natali Craig", img: natali },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: { name: "Kate Morrison", img: kate },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: { name: "Drew Cano", img: drew },
    project: "Client Project",
    address: "Bogwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: { name: "Orlando Diggs", img: orlando },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
  },
  {
    id: "#CM9805",
    user: { name: "Andi Lane", img: andi },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2023",
    status: "Rejected",
  },
];

const statusColors = {
  "In Progress": "text-blue-500",
  Complete: "text-green-500",
  Pending: "text-cyan-500",
  Approved: "text-yellow-500",
  Rejected: "text-gray-400",
};

const DefaultTable = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden p-4">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-400 uppercase text-xs">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Address</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, idx) => (
              <tr
                key={order.id}
                className={`${
                  idx % 2 === 0
                    ? "bg-white "
                    : "bg-gray-50"
                } hover:bg-gray-100 transition`}
              >
                <td className="px-4 py-3 font-medium">{order.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={order.user.img}
                      alt={order.user.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span>{order.user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">{order.project}</td>
                <td className="px-4 py-3">{order.address}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-gray-500">
                    <Calendar size={14} /> {order.date}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1 ${statusColors[order.status]}`}
                  >
                    • {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* optional pagination */}
      <div className="p-4 flex justify-end gap-2 text-sm text-gray-500">
        <button className="px-2 py-1 rounded hover:bg-gray-100"><ChevronLeft size={14} /></button>
        <button className="px-2 py-1 rounded hover:bg-gray-100">1</button>
        <button className="px-2 py-1 rounded hover:bg-gray-100">2</button>
        <button className="px-2 py-1 rounded hover:bg-gray-100">3</button>
        <button className="px-2 py-1 rounded hover:bg-gray-100">4</button>
        <button className="px-2 py-1 rounded hover:bg-gray-100">5</button>
        <button className="px-2 py-1 rounded hover:bg-gray-100"><ChevronRight size={14} /></button>
      </div>
    </div>
  );
};

export default DefaultTable;
