import React from "react";
import RevenueCards from "../components/RevenueCards";
import RevenueChart from "../components/RevenueChart";
import RevenueLineChart from "../components/RevenueLineChart";
import RevenueByLocation from "../components/RevenueByLocation";
import TopProductTable from "../components/TopProductTable";
import ProductSales from "../components/ProductSales";
import Navbar from "../components/Navbar";
import { useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import Notifications from "../components/Notifications";

const Dashboard = () => {

  const { leftMenuToggle } = useSelector((state) => state.dashboard);

  return (
    // <div>
    //   <Navbar />
    //   <div className="flex flex-wrap w-full mb-8">
    //     <div className="lg:w-1/2 sm:w-full p-4">
    //       <RevenueCards />
    //     </div>
    //     <div className="lg:w-1/2 sm:w-full p-4">
    //       <RevenueChart />
    //     </div>
    //   </div>
    //   <div className="flex flex-wrap w-full mb-2">
    //     <div className="lg:w-3/4 sm:w-full p-4">
    //       <RevenueLineChart />
    //     </div>
    //     <div className="lg:w-1/4 sm:w-full p-4">
    //       <RevenueByLocation />
    //     </div>
    //   </div>
    //   <div className="flex flex-wrap w-full mb-2">
    //     <div className="lg:w-3/4 sm:w-full p-4">
    //       <TopProductTable />
    //     </div>
    //     <div className="lg:w-1/4 sm:w-full p-4">
    //       <ProductSales />
    //     </div>
    //   </div>
    // </div>
     <div className="flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          leftMenuToggle ? "ml-0" : "ml-0"
        }`}
      >
        <Navbar />

        <div className="flex flex-wrap w-full mb-8">
          <div className="lg:w-1/2 sm:w-full p-4">
            <RevenueCards />
          </div>
          <div className="lg:w-1/2 sm:w-full p-4">
            <RevenueChart />
          </div>
        </div>

        <div className="flex flex-wrap w-full mb-2">
          <div className="lg:w-3/4 sm:w-full p-4">
            <RevenueLineChart />
          </div>
          <div className="lg:w-1/4 sm:w-full p-4">
            <RevenueByLocation />
          </div>
        </div>

        <div className="flex flex-wrap w-full mb-2">
          <div className="lg:w-3/4 sm:w-full p-4">
            <TopProductTable />
          </div>
          <div className="lg:w-1/4 sm:w-full p-4">
            <ProductSales />
          </div>
        </div>
      </div>

      <Notifications />
    </div>
  );
};

export default Dashboard;
