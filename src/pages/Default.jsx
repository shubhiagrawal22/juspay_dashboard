import React from "react";
import { useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Notifications from "../components/Notifications";
import DefaultTable from "../components/DefaultTable";

const Default = () => {
  const { leftMenuToggle } = useSelector((state) => state.dashboard);
  return (
    <div className="flex">
      <Sidebar />

      <div
        className={`flex-1 transition-all duration-300 ${
          leftMenuToggle ? "ml-0" : "ml-0"
        }`}
      >
        <Navbar />
        <div className="p-4">
            <h4 className="font-semibold text-sm font-inter my-3"> Order List</h4>
            <DefaultTable />
        </div>
      </div>

      <Notifications />
    </div>
  );
};

export default Default;
