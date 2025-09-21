import React from "react";
import icon from "../assets/ArrowRise.png";

const RevenueCards = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Card 1 */}
      <div className="rounded-2xl p-[24px] bg-[#E3F5FF] text-[#000]">
        <h5 className="text-[14px] font-semibold font-inter mb-2">Customers</h5>
        <div className="flex justify-between items-center">
          <h3 className="text-[24px] font-semibold font-inter mb-2">3,781</h3>
          <span className="font-inter font-normal text-xs flex items-center">
            -0.03% <img src={icon} alt="" className="ml-1 w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Card 2 */}
      <div className="rounded-2xl p-[24px] bg-[#F7F9FB] text-[#000]">
        <h5 className="text-[14px] font-semibold font-inter mb-2">Orders</h5>
        <div className="flex justify-between items-center">
          <h3 className="text-[24px] font-semibold font-inter mb-2">1,219</h3>
          <span className="font-inter font-normal text-xs flex items-center">
            -0.03% <img src={icon} alt="" className="ml-1 w-3 h-3 rotate-180" />
          </span>
        </div>
      </div>

      {/* Card 3 */}
      <div className="rounded-2xl p-[24px] bg-[#F7F9FB] text-[#000]">
        <h5 className="text-[14px] font-semibold font-inter mb-2">Revenue</h5>
        <div className="flex justify-between items-center">
          <h3 className="text-[24px] font-semibold font-inter mb-2">$695</h3>
          <span className="font-inter font-normal text-xs flex items-center">
            +15.03% <img src={icon} alt="" className="ml-1 w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Card 4 */}
      <div className="rounded-2xl p-[24px] bg-[#E5ECF6] text-[#000]">
        <h5 className="text-[14px] font-semibold font-inter mb-2">Growth</h5>
        <div className="flex justify-between items-center">
          <h3 className="text-[24px] font-semibold font-inter mb-2">30.1%</h3>
          <span className="font-inter font-normal text-xs flex items-center">
            +6.08% <img src={icon} alt="" className="ml-1 w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default RevenueCards;
